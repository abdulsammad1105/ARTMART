# ARTMART implementation record
Local development uses an isolated test database. No public release or live payments.

## Release assessment

Local demonstration build. Staging and live environments have not been verified. The checklist in REQUIREMENTS.md inventories the requested scope. Only the observations below count as release evidence.

| Phase | Local evidence | Remaining checks or limitations |
| --- | --- | --- |
| 01 Foundation | Production build and lint passed. Express served the React app during browser tests. | Prisma engine downloads needed a workaround in this environment. Repeat a clean install on the target host. Review large bundle warnings. |
| 02 Database and files | Migrated an empty PostgreSQL database and ran the seed twice. Tested private reference access. | Independently check seed counts, rollback, foreign keys and cloud bucket policies. |
| 03 Identity | Registered, refreshed, logged out and signed back in. Customer access to admin data was denied. | Exercise email verification, reset, revoked links and session expiry on staging. |
| 04 Layout | Checked sticky header and page width at ten widths from 320 to 1920 pixels. Opened the drawer and closed it with Escape through 1024 pixels. | Check focus restoration, touch and real devices. Desktop category menu and contact placement differ from the brief. |
| 05 Catalogue | Opened admin product list, shop and product detail. Started Buy now. | Run the full publish, edit and archive cycle. Variants share stock. |
| 06 Commissions | Tested with and without images, private access and rejection of stale quote acceptance. | Check exact image-count boundaries, expired offers and full quote checkout in a browser. |
| 07 Reservations | Two requests competed for the last piece. Only one succeeded. Expiration released the hold. | Exercise coupon and delivery restrictions, gift totals, cart merging and price changes. |
| 08 Checkout | Tested missing, removed, oversized, disguised and incorrectly owned proof, reference enforcement and duplicate submission. Browser submitted a sample after removal and reupload. | Inspect mobile field placement and network interruption. Image validation cannot establish receipt of funds. |
| 09 Operations | Verified single stock deduction on approval, refund history and order deletion with restoration. | Check all cancellation and refund retries, replacement proof and dispatch restrictions. Late payments require manual follow-up. |
| 10 Customer care | Guest checkout reached payment review. | Check private tracking link revocation, mail retries and moderation. Support and notifications have limited workflows. |
| 11 Management | Opened admin settings and products in Chromium. | Reconcile exported reports, verify audit coverage and test settings persistence. Image paths and category covers have limited controls. Mobile admin uses tabs. |
| 12 Delivery | 13 of 13 application tests and 4 of 4 Playwright tests passed. See tests/ and the two screenshots below. | No independent security audit, production recovery exercise or public launch. |

[Desktop screenshot](home-1440.png) · [Mobile screenshot](home-390.png)

## Before sales

Follow Operations.md. Replace sample illustrations, prices, policy text, receiving accounts and delivery rates. Configure the deployment domain, PostgreSQL, Supabase private storage, Resend sender and administrator credentials outside source control. Repeat the outstanding checks on staging, test backup restoration, then have the owner reconcile a controlled transfer and refund. Keep LIVE=false until these steps and the remaining scope have been reviewed.
