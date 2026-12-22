# Architecture
Vite serves the React storefront, account and admin routes. The browser calls same-origin /api routes through the development proxy or the Express production server. Session cookies bind anonymous checkouts and authenticated users. Express owns pricing and permissions. Prisma persists records in PostgreSQL. Receipts and references use private storage. The mail queue is independent of HTTP responses.

```mermaid
flowchart TD
 Category --> Product --> Line
 Commission --> Quote --> Hold
 Hold --> Line
 Hold --> Upload --> Payment
 Hold --> Order --> Payment
 Order --> Refund
 User --> Order
 User --> Commission
```

A held checkout expires after 30 minutes. Submission retains stock until review. Verified credits convert the hold into sold units once. Refunds and restoration are separate decisions. Money is stored in whole PKR.

## Permissions

| Surface | Guest | Customer | Administrator |
|---|---|---|---|
| Catalogue | Browse | Browse | Edit and publish |
| Checkout | Session-bound | Account-bound | Reconcile |
| Custom enquiries | Own browser or expiring link | Own requests | Manage and quote |
| Receipts | Submit | Submit | View privately and review |
| Tracking | Private link | Own orders | Update status |
| Admin controls | Denied | Denied | Granted |

## Route map

| Area | Paths | Implementation |
|---|---|---|
| Navigation and policies | /, /about, /shipping, /returns, /privacy, /terms, /faq, /policy | Phase 04, main.jsx |
| Authentication | /login, /register, /forgot, /verify, /reset, /admin/login | Phase 03, pages.jsx |
| Discover | /shop, /search, /collections, /products/:id, /wishlist | Phase 05, main.jsx |
| Custom | /custom, /request/:id | Phase 06, pages.jsx |
| Purchase | /cart, /checkout, /pay/:id | Phases 07–08, pages.jsx |
| Customer | /account, /track, /track/:id, /contact | Phase 10, pages.jsx |
| Management | /admin, containing all management tabs | Phases 05–11, Admin.jsx |

Server endpoints and validation live in feature modules under backend/src. Shared entries persist audit, review, message and support events with a type, subject, actor, timestamp and JSON payload. The relational schema stores products, prices, holds, inventory, payments and refunds. Settings groups payment destinations and delivery rules. Inventory is shared across product variants. The current release serialises critical mutations with a PostgreSQL advisory lock. Review this approach before scaling to high throughput.

```mermaid
flowchart TD
 A[Free enquiry] --> B[Quotation issued]
 B --> C[Revision requested]
 C --> B
 B --> D[Accepted quote]
 D --> E[Temporary hold]
 F[Stocked product] --> E
 E --> G[Payment under review]
 E --> H[Expired]
 G --> I[Proof correction]
 I --> G
 G --> J[Funds verified]
 J --> K[Preparation]
 K --> L[Dispatch]
 L --> M[Delivery]
 J --> N[Refund recorded]
```
