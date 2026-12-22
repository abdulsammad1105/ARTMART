# ARTMART

Handmade art and custom commissions for Pakistan. React and Vite on the frontend, Express with Prisma and PostgreSQL on the backend. Authored application source is JavaScript and JSX.

## Windows PowerShell quick start

Use Node.js 22.12+ or 24, npm and PostgreSQL. Start PostgreSQL first. Open PowerShell in the extracted folder containing this file. Choose an empty local database. If it already exists, skip the CREATE command.

```powershell
node --version
npm --version
psql -U postgres -c "CREATE DATABASE artmart"
Copy-Item .env.example .env
notepad .env
```

Set DATABASE_URL to your local connection, replacing the password and URL-encoding special characters. Keep LIVE=false and APP_URL=http://localhost:5173. Use a unique email and password of at least 14 characters for ADMIN_EMAIL and ADMIN_PASSWORD. Use a separate account from any customer registration. Save the file.

```powershell
npm ci
npm run db:generate
npm run db:migrate
npm run db:seed
npm run admin
npm run dev
```

Provision the admin only once. Remove ADMIN_PASSWORD and ADMIN_EMAIL from .env afterwards. Open [the storefront](http://localhost:5173) and [admin login](http://localhost:5173/admin/login). The API runs on port 4000. Close both servers with Ctrl+C. For a production-style local check use `npm run build` then `npm start` and open http://localhost:4000. Use the correct APP_URL for emailed links.

### Demonstration

1. Add Ribbon Tulips to the bag. At checkout enter fictional delivery details. The sample fallback delivery fee is PKR 250. The 30-minute hold starts when you reserve.
2. Pick the test wallet, enter an invented unique reference of at least four letters or digits, and accept the terms. Use an ordinary non-sensitive sample PNG under 5 MB. No real funds or receipts. Remove the image and check that Confirm Order disables again.
3. Submit the sample. In another browser profile sign in as administrator. Open Payment verification and view the receipt. For the isolated demo only, simulate matching the full amount, enter that amount, check the acknowledgement and apply Verify. In live use, first reconcile the actual credit in the receiving account.
4. Use Orders to progress through preparation, ready for dispatch, dispatch with courier details, and delivery. Open the tracking page again to see updates. Eligible closed orders can be soft-deleted with a reason and recovered in Recycle Bin. Purge is restricted to cancelled, uncredited cases. Financial records are retained.
5. Visit /custom with or without up to five images. Review the request under Custom requests. Send a quote, open the private link as the customer, accept it, and complete checkout. A quotation price covers the entire custom job excluding delivery.
6. View development email locally with `node backend/src/outbox.js`. These links grant private access. Never share console output, .env, private files or real receipts.

### Project guide

- [Original specification](docs/SPEC.md)
- [Architecture and workflows](docs/Architecture.md)
- [API and deployment](docs/Operations.md)
- [Requirements inventory](docs/REQUIREMENTS.md)
- [Progress, evidence and limitations](docs/PROGRESS.md)

Do not enable live sales until the release checklist and open items have been reviewed. The seeded catalogue uses original illustrated samples with fictional prices. The React app communicates with the same-origin /api path. Never place private keys in frontend variables.
