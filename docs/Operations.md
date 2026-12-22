# API and operations

## Route contract

Requests use same-origin cookies. Mutations send X-Artmart set to 1. Use JSON except for image uploads, which use multipart field image. Errors return a non-success response with an error message. IDs of private objects alone never confer access. Link tokens travel in a URL fragment and are sent as X-Access by the client.

| Method | Path under /api | Access and function |
|---|---|---|
| GET | /health, /me, /store | Database readiness, session, catalogue and public settings |
| POST | /auth/register, /auth/login, /auth/logout | Start or end a session |
| POST | /auth/forgot, /auth/reset, /auth/verify, /auth/resend | One-hour account tokens |
| GET / POST | /account, /profile | Customer dashboard GET and profile or cart changes POST |
| POST | /requests | Free custom request, optional files |
| GET / POST | /request/:id | Owner, private link or admin. Read details, add message, revise or accept quote |
| POST | /holds | Cart lines or accepted quote, delivery and coupon. Returns priced stock reservation |
| GET | /holds/:id | Owner checkout and expiry |
| POST | /upload/:purpose | proof with holdId, reference, support, review or admin product |
| DELETE / GET | /upload/:id, /files/:id | Remove unused proof or read an authorised file |
| POST | /holds/:id/submit | method, reference, fileId and terms=true. Returns order ID and number |
| GET / POST | /track/:id | Owner, private link or admin. Read timeline or open dispute |
| POST | /recover, /feedback | Request tracking link or send support, newsletter preferences and reviews |
| GET | /admin/data | Orders, requests, accounts and event data |
| POST | /admin/catalog/product, /admin/catalog/category | Create or edit. Use id and remove=true for eligible deletions |
| POST | /admin/orders/:id | Verify, correct, hold, reject, fulfil, refund, resolve, delete, restore or purge |
| POST | /admin/customer/:id, /admin/review/:id | Access control and review moderation |
| POST | /admin/site, /admin/report | Update settings or generate a PDF from report rows |

## Local tests

Use a disposable test database. The tests create persistent sample profiles, orders and attachments. Never point these commands at a shared store. From the project root in PowerShell, store a second connection in TEST_DATABASE_URL for the local session.

```powershell
psql -U postgres -c "CREATE DATABASE artmart_test"
$env:DATABASE_URL = "postgresql://postgres:YOUR_ENCODED_PASSWORD@localhost:5432/artmart_test"
$env:ALLOW_TEST_DATA = "yes"
$env:LIVE = "false"
npm run db:migrate
npm run db:seed
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
Remove-Item Env:DATABASE_URL, Env:ALLOW_TEST_DATA, Env:LIVE
```

Use a fresh database for repeated full browser runs. The browser tests deliberately place orders and consume test stock.

## Staging and release

1. Configure a separate managed PostgreSQL instance. For Supabase, prefer the supplied session pooler or direct PostgreSQL URL with TLS and migration permissions. Never expose the database password or service role to browser code.
2. Create Storage buckets named catalogue, receipts and references. Keep receipts and references private. Published images can use the catalogue bucket. Do not allow anonymous writes. Server code checks ownership and creates short-lived signed links. Configure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY together. Local file fallback is for development only.
3. Configure a verified Resend sending domain, MAIL_FROM and RESEND_API_KEY. In test mode messages stay in the database. A single worker checks pending mail every 30 seconds, with eight attempts. Monitor unsent mail and investigate failures. Restrict database and log access.
4. Create a Render web service using the repository root. Build using npm ci --include=dev, npm run db:generate and npm run build. Run npm run db:migrate before a release. Start using npm start. Configure APP_URL as the exact HTTPS origin without a trailing slash. Health path is /api/health. Use one web instance for this pilot. Configure the custom domain and verify TLS and cookie behaviour.
5. Provision the admin via a one-time shell command npm run admin. Remove bootstrap credentials. ADMIN_TOTP_SECRET optionally supplies a base32 authenticator secret for the initial admin. Provision securely before enabling it. Do not share one secret across multiple production admins.
6. Configure real transfer destinations through Settings with reauthentication. Configure zones, exclusions, fees, gift wrapping, product data, support contacts, policy text and retention. Replace all sample artwork and prices. Do not run the seed in production.
7. Keep public access off during acceptance. Verify staging account recovery, upload privacy, ordering, receipts, rate limits, refunds, inventory and email. Test authorised transfers only with the operator's permission. Set LIVE=true only in the controlled environment with complete configuration. Enable public sales only once approved.
8. Back up before migrations. Use pg_dump -Fc on the intended PostgreSQL database and pg_restore --no-owner into a new empty database. Back up object storage separately with the same keys. Restrict and encrypt backup access. Reconcile order totals, reservation counts and image retrieval on the restored copy. Roll back by pausing writes and pointing the last compatible release at the verified restored database and bucket copies. Preserve intervening payments for reconciliation.

Review docs/PROGRESS.md before deployment. No service credentials are included.
