ARTMART | GRAND DEVELOPMENT PROMPT\
React • JavaScript • Express • PostgreSQL\
12 implementation phases | Submission target 15 January 2027

Build and test the complete application in the current repository. Treat this document as one continuous assignment. You may work across multiple sessions. Begin by inspecting the repository, any project instructions, existing changes and installed tools. Preserve unrelated work. If starting from an empty folder, scaffold the application. Write the code, migrations, assets, tests and documentation directly into the project.

DECISIONS THAT APPLY TO EVERY PHASE

1. Author application logic, configuration and tests in JavaScript or JSX. Preserve the entire scope.
2. Support both guests and registered customers. Only authorised administrators manage operations.
3. Custom product inspiration images are optional. A payment screenshot and transaction reference are mandatory for every paid checkout, including accepted custom quotations.
4. A reservation is a temporary hold. The customer’s Confirm Order action submits the order for review. Only the administrator can confirm receipt of funds after checking the receiving account. Keep these three events separate in the UI, API, database and reports.
5. Keep the site in test mode until the operator configures real services and verifies the live payment workflow. Use isolated test data and test substitutes for external services during development. Never send test messages to real customers, use real funds or publish publicly without authorisation.

HOW TO EXECUTE

• Create docs/PROGRESS.md and docs/REQUIREMENTS.md. Give each requirement an ID, phase, implementation location, verification method and status. Include every list item in this document. Update the files as work progresses.\
• At the start of each phase, identify prerequisites and affected modules. Implement each workflow through the interface, Express API and PostgreSQL where applicable. Include validation, failure recovery, keyboard access and meaningful pending, empty, success and error states.\
• Run relevant checks after every phase. Record the exact commands, actual results and any untested paths. Fix regressions before depending on the affected work. When one integration is blocked, continue independent tasks and document the precise missing input.\
• Continue automatically across phases. Do not stop at a plan or wait for routine approval between phases. At a session boundary, record the next concrete task and resume from the first unfinished requirement after inspecting the current files.\
• Keep production data separate from fixtures. Never substitute a visual mock for a working feature. No silent scope reductions, fake successes or hardcoded dashboard metrics.\
• Report progress in short, specific updates. A phase is verified only when its acceptance checks have passed. A blocked external service must remain explicitly unverified.

PHASE INDEX\
01  Architecture and project setup\
02  Database, storage and security foundations\
03  Authentication and permissions\
04  Visual design, responsive navigation and page layouts\
05  Catalogue, inventory and storefront\
06  Custom commissions, images and quotations\
07  Cart, delivery pricing and reservations\
08  Prepaid checkout and mandatory screenshot\
09  Payment review, fulfilment, refunds and deletion\
10  Customer accounts, support and notifications\
11  Admin analytics, content, reporting and site quality\
12  Regression testing, deployment and handover

Prerequisites — Start here.

Create a route map, permission matrix, entity diagram, API contract and diagrams for order, payment and quotation states. Scaffold npm workspaces, install compatible packages, add a lockfile and configure lint, test and build scripts. Document which phase owns each page.

## STRICT PROGRAMMING LANGUAGE REQUIREMENTS

USE JAVASCRIPT THROUGHOUT THE APPLICATION.

This is a mandatory technical requirement.

- Use React.js with JavaScript.
- Use JSX for React components.
- Use JavaScript ES6+ for application logic.
- Use Node.js and Express.js with JavaScript.
- Use JavaScript for backend controllers.
- Use JavaScript for backend services.
- Use JavaScript for middleware.
- Use JavaScript for database integration.
- Use JavaScript for testing.
- Use JavaScript-compatible configuration files.

DO NOT USE TYPESCRIPT FOR APPLICATION DEVELOPMENT.

Do not generate:

- .ts application files
- .tsx components
- TypeScript interfaces
- TypeScript type annotations
- TypeScript generics
- TypeScript-specific application architecture

Use .js and .jsx files.

Third-party dependencies may contain their own type definitions, but the project's authored application source must remain JavaScript.

Use JSDoc, Zod, ESLint, Prettier, runtime validation, database constraints and automated testing to maintain code quality.

The choice of JavaScript must not result in any reduction of functionality, security, architecture quality, maintainability or visual design.

## PROJECT INFORMATION

Project Name: ARTMART\
Application Type: Full-Stack E-Commerce Website\
Industry: Handmade Arts and Crafts Retail\
Target Market: Pakistan\
Currency: PKR\
Language: English\
Deadline: 15 January 2027

ARTMART is an online platform for discovering, purchasing and requesting personalised handmade products.

Product categories include:

- Crochet
- Paintings
- Calligraphy
- Sketches
- Drawings
- Pipe Cleaner Art
- Handmade Flowers

The system must support ready-made products, limited inventory, one-of-a-kind artwork, made-to-order products and fully customised products.

The application must address the difficulties associated with managing handmade product availability, customer requirements, custom quotations, advance payments and order fulfilment.

The website must be suitable for real commercial deployment.

Do not expose student information, university information, academic project descriptions or private personal background on the public website.

## MANDATORY TECHNOLOGY STACK

Frontend:

- React.js
- JavaScript ES6+
- Vite
- JSX
- Tailwind CSS
- Custom CSS
- React Router DOM
- React Context API
- useReducer
- TanStack Query
- Axios
- Framer Motion
- Lucide React
- React Hook Form
- Zod
- Recharts

Backend:

- Node.js
- Express.js
- JavaScript
- RESTful APIs
- Prisma ORM
- PostgreSQL
- Zod validation
- Argon2id
- Secure cookie-based sessions
- Multer
- Sharp

Infrastructure:

- Supabase PostgreSQL
- Supabase Storage
- Resend transactional emails
- Render-compatible deployment
- GitHub-compatible repository

Testing:

- Vitest
- React Testing Library
- Supertest
- Playwright

Use compatible maintained versions.

Use a package lock file.

Avoid unnecessary dependencies.

## SYSTEM ARCHITECTURE

Follow this architecture precisely.

REACT FRONTEND

Responsive pages will cover the catalogue, product details, shopping cart, custom quotations, payment uploads and order tracking.

A protected administrative dashboard will support store operations.

NODE.JS AND EXPRESS

REST endpoints will handle:

- Authentication
- Authorisation
- Products
- Categories
- Reservations
- Inventory
- Shopping carts
- Checkout
- Uploads
- Payment reviews
- Custom requests
- Quotations
- Refunds
- Order updates
- Notifications
- Administration

The server must calculate totals from stored prices and delivery rates.

Validate every request.

Restrict administrative actions by role.

POSTGRESQL

Products and categories must be linked to reservations and order items.

Every order must retain its original product prices, discounts, approved specifications and delivery fee.

Payment records must store:

- Private file key
- Transaction reference
- Payment method
- Payment status
- Review history
- Review timestamps
- Authorised reviewer

Separate relational tables must support custom quotations, refunds, administrator accounts and other relevant entities.

Use database transactions for critical operations.

## PROJECT STRUCTURE

Create a professionally organised repository.

artmart/\
frontend/\
public/\
src/\
assets/\
components/\
common/\
layout/\
products/\
checkout/\
forms/\
account/\
admin/\
pages/\
public/\
authentication/\
customer/\
admin/\
context/\
reducers/\
hooks/\
services/\
routes/\
utils/\
constants/\
styles/\
App.jsx\
main.jsx\
package.json\
vite.config.js\
.env.example

```
backend/
    src/
        config/
        controllers/
        services/
        repositories/
        routes/
        middleware/
        validators/
        jobs/
        utils/
        constants/
        app.js
        server.js
    prisma/
        schema.prisma
        migrations/
        seed.js
    tests/
    package.json
    .env.example

database/
docs/
tests/
package.json
README.md
.gitignore
```

Use a modular monolithic architecture.

Follow separation of concerns.

Keep business logic outside React components and Express route definitions.

Use reusable modules and meaningful naming conventions.

Avoid unnecessary complexity and duplicated code.

## COMPLETE WEBSITE PAGES

Implement all of the following pages:

- Homepage
- Shop
- Collections
- Category listing
- Product details
- Search results
- Wishlist
- Shopping cart
- Checkout
- Payment submission
- Order submission confirmation
- Order tracking
- Custom product request
- Custom quotation details
- Login
- Registration
- Forgot password
- Reset password
- Email verification
- Customer dashboard
- Customer profile
- Saved addresses
- Order history
- Custom request history
- Notifications
- About Us
- Contact Us
- FAQs
- Shipping Policy
- Privacy Policy
- Refund Policy
- Custom Order Policy
- Terms and Conditions
- 404 Page
- General Error Page
- Administrator login
- Administrator dashboard

Connect every navigation element to a real page or implemented action.

PHASE 01 ACCEPTANCE CHECK\
Run a clean install and production build. Start the React application and Express health endpoint. Verify that all listed pages have assigned implementation phases and that authored application code contains no TypeScript.

Prerequisites — 01

Implement migrations, non-destructive development seeds, session storage, public and private storage adapters, the upload processing pipeline and a durable email queue. Add unique constraints for checkout references and verified payment identifiers. Keep money calculations consistent in PKR.

## DATABASE REQUIREMENTS

Use PostgreSQL with JavaScript-compatible Prisma integration.

Create appropriately normalised models for:

- Users
- Roles
- Administrator accounts
- Sessions
- Verification tokens
- Password reset tokens
- Addresses
- Categories
- Products
- Product images
- Product variants
- Inventory
- Inventory movements
- Shopping carts
- Cart items
- Wishlists
- Reservations
- Reservation items
- Orders
- Order items
- Payments
- Payment submissions
- Payment reviews
- Custom requests
- Custom request images
- Custom request messages
- Quotations
- Quotation revisions
- Refunds
- Order status history
- Reviews
- Coupons
- Coupon usage
- Delivery zones
- Shipments
- Notifications
- Support requests
- Newsletter subscribers
- Website settings
- Payment accounts
- Admin activity logs

Define proper relationships, indexes, foreign keys, enums, unique constraints and deletion rules.

Use Decimal or integer minor units for monetary calculations.

Avoid floating-point errors.

Preserve order pricing history.

Implement transactions for checkout, payment verification, inventory updates, cancellations and refunds.

Provide migrations, seed scripts and database documentation.

## SECURITY AND PRIVACY

Implement:

- Secure password hashing
- HTTP-only session cookies
- Role-based access control
- Server-side authorisation
- Session revocation
- CSRF protection
- Input validation
- Output encoding
- SQL injection prevention
- XSS prevention
- Rate limiting
- Helmet security headers
- Restricted CORS
- Secure password reset
- Administrative audit logs
- Private image storage
- Short-lived signed URLs
- Protected environment variables
- Database backups
- Administrator two-factor authentication support

Uploaded files must be validated using actual content, size, format and safe dimensions.

Use Sharp to safely process supported images.

Remove unnecessary image metadata.

Generate random storage keys.

Keep payment receipts separate from public catalogue assets.

Never expose credentials, private storage keys or database secrets to frontend code.

Do not request banking PINs, banking passwords or OTPs.

PHASE 02 ACCEPTANCE CHECK\
Migrate an empty test database. Run seeds twice without duplicates. Demonstrate rollback and invalid foreign-key rejection. Test that a private image cannot be read through its public path.

Prerequisites — 01–02

Implement session restoration on reload, admin provisioning, administrator two-factor authentication support, single-use reset and verification links, sign-out across devices and the local email preview. Cover guest ownership through a secure session or scoped token.

## AUTHENTICATION AND AUTHORISATION

Implement:

1. Guest
2. Customer
3. Administrator

CUSTOMER AUTHENTICATION:

- Registration
- Login
- Logout
- Email verification
- Forgot password
- Reset password
- Remember me
- Change password
- Persistent login after refresh
- Logout from all devices
- Account deletion request

Registration fields:

- Full name
- Email
- Phone number
- Password
- Confirm password
- Terms acceptance

Validate all fields.

Use HTTP-only secure session cookies.

Implement session expiry, session revocation and session rotation.

Never store passwords or sensitive authentication tokens in localStorage.

Support guest checkout.

Registered customers can access:

- Personal profile
- Saved addresses
- Order history
- Wishlist
- Custom requests
- Quotations
- Payment history
- Notifications

Administrators must have separate protected access.

Public registration must not allow administrator role selection.

Protect all sensitive backend endpoints with authentication and authorisation middleware.

Prevent unauthorised access to other customers' records.

PHASE 03 ACCEPTANCE CHECK\
Register and verify a customer, refresh, log out and reset the password. Test expired links, revoked sessions and cross-account access. A customer cannot assign an admin role or use admin endpoints.

Prerequisites — 01–03

Build shared customer and admin layouts, reusable UI controls, form errors, loading states and route guards. Use a left drawer on mobile and tablet, and retain search and cart access. Reuse the same design tokens across pages.

## PROFESSIONAL UI/UX DESIGN

Create an original, premium, aesthetic handmade boutique website.

The design must combine:

- Pinterest-inspired creativity
- Premium boutique aesthetics
- Warm and welcoming colours
- Elegant editorial typography
- Handmade decorative elements
- Professional e-commerce usability
- Minimalistic visual structure

Colour palette:

Primary Cherry Red: #A6233A\
Deep Burgundy: #791528\
Warm Ivory: #FFFAF0\
Soft Blush Pink: #F9D6D8\
Muted Rose: #D98E9E\
Butter Yellow: #F6D98B\
Charcoal: #282323\
White: #FFFFFF

Typography:

- Playfair Display for elegant headings
- DM Sans for body content
- Consistent typography scale
- Accessible contrast ratios

Design elements:

- Artistic flower illustrations
- Hand-drawn ribbons
- Subtle paper textures
- Carefully composed photography
- Elegant product galleries
- Soft shadows
- Consistent border radius
- Balanced spacing
- Premium product cards
- Subtle hover interactions
- Smooth page transitions

Avoid:

- Generic AI website templates
- Excessive gradients
- Excessive glassmorphism
- Unnecessary animations
- Excessive rounded boxes
- Random floating elements
- Overcrowded layouts
- Inconsistent spacing
- Fake testimonials
- Fake sales statistics
- Broken image URLs

The website should appear professionally designed and visually distinctive.

## STICKY NAVIGATION AND RESPONSIVENESS

Implement a sticky navigation bar that remains visible at the top while scrolling.

Desktop navigation:

- ARTMART logo
- Home
- Shop
- Collections
- Custom Orders
- About Us
- Contact
- Search
- Wishlist
- Login/Register
- Profile dropdown
- Shopping cart with quantity badge

Include:

- Active navigation indicators
- Category dropdown
- Smooth hover effects
- Subtle background transition
- Shadow when scrolling
- Proper content spacing

MOBILE AND TABLET NAVIGATION IS MANDATORY.

Implement an aesthetically designed left-side navigation drawer.

Include:

- Hamburger menu
- Animated slide-in sidebar
- Background overlay
- Close button
- Profile section
- Login and registration
- Expandable categories
- Wishlist
- My orders
- Custom requests
- Customer support
- Logout

Support:

- Close on outside click
- Escape key
- Keyboard focus management
- Scroll locking
- Automatic closing after navigation
- Touch-friendly controls

Test responsiveness at:

320px\
375px\
390px\
430px\
768px\
1024px\
1280px\
1366px\
1440px\
1920px

Do not allow horizontal page overflow, overlapping elements, inaccessible controls or broken layouts.

PHASE 04 ACCEPTANCE CHECK\
Check the sticky navigation, scrolling, drawer focus, Escape, backdrop, route changes and focus restoration at the required screen widths. Save desktop and mobile screenshots for review.

Prerequisites — 02–04

Deliver the first admin-to-customer workflow. Connect product publication, variants, stock, search, editable descriptions, imagery and featured collections to live data. For new stores, use honest empty states until reviews and verified sales exist.

## ADMIN PRODUCT AND CATEGORY MANAGEMENT

Implement full CRUD functionality.

Administrators must be able to:

- Add products
- Edit products
- Delete eligible products
- Archive and restore products
- Upload multiple photographs
- Reorder photographs
- Select primary image
- Add short descriptions
- Add detailed descriptions
- Change prices
- Set discounted prices
- Manage product variants
- Set preparation time
- Update stock
- Define product types
- Enable customisation
- Mark featured products
- Publish and unpublish products

Category functionality:

- Create categories
- Edit categories
- Create subcategories
- Upload category covers
- Reorder categories
- Disable categories
- Delete eligible categories

Preserve historical order information after product modifications.

## INVENTORY

- Available stock
- Reserved stock
- Sold quantity
- Inventory movements
- Low-stock alerts
- Stock adjustment history
- Automatic release of expired reservations
- Concurrent purchase protection
- Non-negative stock constraints

## PRODUCT MANAGEMENT AND CATALOGUE

Implement:

- Product search
- Live search suggestions
- Debounced search
- Category filtering
- Subcategory filtering
- Price filtering
- Availability filtering
- Customisable product filtering
- Sorting
- Pagination
- Clear filters
- Quick view
- Recently viewed products
- Related products
- Wishlist
- Product sharing
- Empty results
- Loading skeletons
- Error recovery

PRODUCT DETAILS:

- Multiple product images
- Primary product image
- Image gallery
- Image zoom
- Mobile swipe gestures
- Product name
- Short description
- Detailed description
- Original price
- Discount price
- SKU
- Category
- Materials
- Dimensions
- Available colours
- Available sizes
- Care instructions
- Preparation time
- Estimated delivery
- Product variants
- Stock availability
- Quantity selector
- Add to Cart
- Buy Now
- Add to Wishlist
- Request Customisation
- Reviews and ratings

PRODUCT DESCRIPTIONS ARE MANDATORY.

Administrators must be able to add and modify short and detailed descriptions.

Support:

- Ready-made products
- One-of-a-kind products
- Made-to-order products
- Customisable products
- Fully customised products

Prevent overselling.

Disable purchasing of unavailable products.

Preserve sold artwork in the catalogue when configured.

## HOMEPAGE

Include:

- Administrator-controlled announcement bar
- Sticky navigation
- Premium hero section
- Shop by category
- Featured products
- New arrivals
- Best-selling products
- Custom artwork promotional section
- Collection highlights
- Genuine approved customer reviews
- Newsletter subscription
- Professional footer

Suggested hero heading:

"Little Things, Made with Love."

Suggested description:

"Discover handcrafted pieces, personalised artwork and thoughtful gifts made for your favourite people."

Buttons:

- Shop the Collection
- Create Something Custom

Use dynamically managed content.

All homepage products must come from PostgreSQL.

Allow administrators to manage banners, headings, descriptions, featured products and homepage collections.

PHASE 05 ACCEPTANCE CHECK\
Create a product in admin, publish it, find it on the storefront, edit both descriptions, refresh and archive it. Verify sold items cannot enter checkout and that a product change preserves previous order information.

Prerequisites — 02–05

Support free requests with zero to five private images. Store each quotation revision separately. Allow one accepted revision to enter the same reservation and payment flow as a standard purchase. Prevent reusing an accepted quote to create multiple orders.

## CUSTOMISED PRODUCT MODULE

Customers must be able to request completely new designs and customise existing products.

Form fields:

- Full name — required
- Email — required
- Phone number — required
- Category — required
- Related product — optional
- Description — required
- Preferred colours — optional
- Materials — optional
- Dimensions — optional
- Quantity — required
- Expected budget — optional
- Preferred delivery date — optional
- Reference pictures — OPTIONAL
- Additional instructions — optional

REFERENCE IMAGE UPLOAD:

Display:

"Upload Reference Images (Optional)"

"Have a design in mind? Upload a picture, sketch or inspiration image to help us understand your requirements."

Support:

- JPEG
- JPG
- PNG
- WebP
- Maximum five images
- Maximum 5 MB per image
- Drag and drop
- Image preview
- Remove image
- Replace image
- Mobile gallery
- Mobile camera access

REFERENCE IMAGE UPLOAD MUST REMAIN OPTIONAL.

Customers must successfully submit a custom request without reference pictures.

Store reference pictures privately.

Allow authorised administrators to view and enlarge images.

Custom order workflow:

1. Submit free custom request.
2. Admin reviews details.
3. Admin reviews optional pictures.
4. Admin requests clarification if required.
5. Admin accepts or declines.
6. Admin prepares quotation.
7. Customer receives private quotation link.
8. Customer accepts, declines or requests revisions.
9. Accepted quotation proceeds to checkout.
10. Payment proof is submitted.
11. Admin verifies payment.
12. Production begins.
13. Product is dispatched.
14. Product is delivered.

Implement private customer-admin communication threads.

Maintain quotation versions, prices, requirements, expiry dates and revision history.

Prevent acceptance of expired quotations.

Preserve approved specifications permanently within the relevant order record.

## ADMIN CUSTOM ORDER MANAGEMENT

Include:

- Review custom order details
- View optional reference images
- Enlarge images
- Request clarification
- Send messages
- Accept or decline requests
- Set product specifications
- Define materials
- Set preparation time
- Create quotations
- Update quotations
- Set quotation expiry
- Send quotation links
- Track customer decisions
- Manage production progress
- Maintain quotation revision history

PHASE 06 ACCEPTANCE CHECK\
Submit requests with zero and five images. Reject a sixth image. Confirm image privacy. Revise a quote and ensure old or expired versions cannot be accepted. Verify the accepted terms and amount reach checkout.

Prerequisites — 05–06

Implement coupon rules, delivery zones, gift options and server-priced checkout snapshots. Compute availability from physical stock less active holds. Avoid deducting held quantities twice. When quoting custom work, distinguish included delivery from separately calculated delivery.

## SHOPPING CART AND RESERVATIONS

Implement:

- Slide-out cart drawer
- Dedicated cart page
- Add products
- Remove products
- Update quantities
- Product variants
- Coupon application
- Discounts
- Subtotal
- Delivery charges
- Final total
- Guest cart persistence
- Registered user cart persistence
- Safe cart merging after login
- Stock validation
- Continue shopping
- Proceed to checkout

All critical calculations must occur on the backend.

Never trust client-supplied product prices.

Implement a 30-minute reservation system.

Reserve available inventory before displaying final payment instructions.

Show a countdown and unique checkout reference.

Temporary reservations must not create confirmed orders.

Release expired unpaid reservations automatically.

Protect inventory associated with submitted payments until administrative resolution.

## COUPONS

- Percentage discounts
- Fixed discounts
- Minimum purchase requirements
- Expiry dates
- Usage limits
- Category restrictions
- Enable and disable coupons

## DELIVERY

- City-wise charges
- Province-wise charges
- Nationwide delivery rates
- Free delivery thresholds
- Restricted areas
- Courier management
- Shipment tracking

## GIFT ORDERS

- Gift wrapping
- Personalised messages
- Recipient information
- Hide prices from gift recipients
- Preferred delivery date

PHASE 07 ACCEPTANCE CHECK\
Race two checkouts for the final item. Exactly one succeeds. Verify cart merging, coupon limits, blocked areas, gift pricing, reservation expiry and preservation of submitted holds. Test that client-side price edits cannot change the payable amount.

Prerequisites — 02–03 and 06–07

Bind private upload records to the checkout and its owner. Invalidate a removed or replaced upload on the server. Ignore stale upload responses. In one database transaction validate the hold, consume the current proof, create the order and queue its acknowledgement. Handle retries by returning the existing result. Recovery after expiry must use a separate reconciliation case until availability is resolved.

## CHECKOUT AND PAYMENT — HIGHEST PRIORITY

ARTMART OPERATES ON 100% ADVANCE PAYMENT.

CASH ON DELIVERY IS STRICTLY DISABLED.

CUSTOMERS MUST UPLOAD A VALID PAYMENT SCREENSHOT BEFORE THEY CAN CONFIRM OR SUBMIT AN ORDER.

THIS IS A NON-NEGOTIABLE REQUIREMENT.

Implement a multi-step checkout.

STEP 1: DELIVERY DETAILS

- Full name
- Email
- Phone number
- Province
- City
- Delivery address
- Postal code
- Delivery instructions
- Gift wrapping option
- Gift message
- Recipient information

Validate the address and delivery area.

STEP 2: ORDER REVIEW

Display:

- Products
- Quantities
- Selected variants
- Product prices
- Discounts
- Delivery charges
- Final total in PKR
- Reservation countdown
- Checkout reference

STEP 3: PAYMENT METHOD

Support online manual transfers through:

- Easypaisa
- JazzCash
- Bank Transfer

Display administrator-configured:

- Account title
- Account number
- IBAN where applicable
- Bank name
- Exact payable amount
- Copy account details button
- Payment instructions

Never invent real receiving account credentials.

STEP 4: MANDATORY PAYMENT SCREENSHOT

Immediately above the Confirm Order button, display a clear payment proof upload section.

Include:

- Payment method
- Transaction ID
- Payment screenshot

Display the following text:

"Upload Payment Screenshot \*"

"Please complete your payment and upload a clear screenshot showing the transaction ID, amount and date before confirming your order."

Provide:

- Drag-and-drop upload
- Browse files
- Mobile gallery access
- Screenshot preview
- Remove button
- Replace button
- Upload progress
- Validation messages
- JPG, JPEG and PNG support
- Maximum file size of 5 MB

MANDATORY CONFIRM ORDER BEHAVIOUR:

The Confirm Order button MUST be disabled initially.

Keep it disabled when:

- Delivery details are incomplete.
- Payment method is missing.
- Transaction ID is missing.
- Transaction ID is invalid.
- Payment screenshot is missing.
- Screenshot upload is in progress.
- Screenshot upload has failed.
- Screenshot file is invalid.
- Screenshot exceeds the allowed size.
- Screenshot has been removed.
- Checkout reservation has expired.
- Checkout terms have not been accepted.

If a previously uploaded screenshot is removed, immediately disable the Confirm Order button again.

Display:

"Please upload your payment screenshot to confirm your order."

Do not allow the customer to submit the form using Enter, alternate buttons or direct requests without valid payment proof.

Only enable Confirm Order when all required information is valid and the server has successfully accepted the uploaded screenshot.

BACKEND VALIDATION IS MANDATORY.

The backend must independently require:

- Valid checkout reference
- Valid reservation
- Payment method
- Transaction ID
- Successfully stored payment screenshot
- Valid screenshot ownership
- Valid file type and size
- Correct checkout-to-upload association

Reject requests without an accepted payment screenshot.

Never accept an arbitrary image URL as proof.

Prevent reuse of deleted screenshots, expired uploads, another customer's screenshots or previously consumed payment proof.

Store screenshots in private storage.

Use database transactions and idempotency controls.

Prevent duplicate orders when a customer clicks repeatedly.

After successful submission:

- Generate unique order number.
- Store the payment proof reference.
- Retain the inventory reservation.
- Set payment status to Pending Verification.
- Set order status to Payment Under Review.
- Send an order acknowledgement email.
- Generate a secure tracking link.

Display:

"Your order has been submitted successfully. Your payment is currently under review. You will receive confirmation once your payment has been verified."

A PAYMENT SCREENSHOT IS EVIDENCE OF A CLAIMED PAYMENT.

It must never automatically mark an order as paid.

The administrator must check the actual receiving account before verifying payment.

Only verified payments can proceed to production, processing or dispatch.

## PAYMENT RECOVERY AND EXCEPTION HANDLING

Handle:

- Customer loses internet after payment.
- Screenshot upload fails.
- Checkout page refreshes.
- Customer submits duplicate transaction ID.
- Customer uploads unclear screenshot.
- Customer transfers incorrect amount.
- Customer pays after reservation expiry.
- Customer needs to replace payment proof.
- Administrator rejects payment.
- Email service fails.

Allow payment recovery using the existing secure checkout reference.

Never unnecessarily instruct a customer to pay twice.

Flag duplicate payment references.

Maintain payment submission history.

Late payments require manual reconciliation.

If the item has become unavailable, provide a refund or alternative resolution workflow.

Do not expose private payment screenshots through public order tracking links.

PHASE 08 ACCEPTANCE CHECK\
Run Phase 12 tests 1–10 and 12–13 now. Run test 11 in Phase 09 and repeat all tests at release. Verify the screenshot field sits directly above Confirm Order on desktop and mobile. Confirm no invalid attempt creates an order, including keyboard submission, network retries and direct API calls.

Prerequisites — 07–08

Implement permitted state transitions on the server. Verify credits against the actual receiving account manually. Record reviewer decisions. Convert holds to sales exactly once. Separate cancellation, refund and deletion. Make tracking, invoice and private proof review accessible from the order record.

## ADMIN PAYMENT MANAGEMENT

Provide:

- Pending payment queue
- Payment screenshot viewer
- Screenshot zoom
- Transaction reference
- Expected amount
- Payment method
- Customer information
- Submission date
- Duplicate reference warnings
- Previous payment submissions

Administrator actions:

- Approve payment
- Reject payment
- Request another screenshot
- Place payment on hold
- Add notes
- Record refund

Require confirmation of actual funds received before approval.

Store verification history containing:

- Reviewer
- Review timestamp
- Decision
- Reason
- Previous status
- Updated status

Ensure repeated verification cannot deduct stock or recognise revenue twice.

## ADMIN ORDER MANAGEMENT AND DELETION

Create searchable, filterable and paginated order management.

Display:

- Order ID
- Customer name
- Order date
- Contact details
- Payment method
- Order amount
- Payment status
- Order status
- Actions

Actions:

- View details
- Update order status
- Review payment
- Request corrected proof
- Print invoice
- Download invoice
- Add courier details
- Add tracking number
- Dispatch order
- Cancel order
- Record refund
- DELETE ORDER

DELETE ORDER IS A MANDATORY FUNCTIONALITY.

Provide a clearly visible Delete Order action.

Require confirmation before deletion.

Implement:

- Soft deletion
- Deleted timestamp
- Administrator identifier
- Deletion reason
- Recycle Bin
- Restore order
- Permanent deletion of eligible records

Protect unresolved, active and disputed orders.

Preserve necessary financial records and audit history.

Keep order deletion, cancellation and refund operations separate.

Prevent duplicate stock restoration.

## REFUNDS

- Refund requests
- Review decisions
- Refund amount
- Transaction reference
- Refund history
- Eligible stock restoration

PHASE 09 ACCEPTANCE CHECK\
Attempt dispatch before verification and expect rejection. Request new proof, approve once and retry approval. Confirm stock and revenue change once. Restore a deleted eligible order and verify its history. Check repeated refunds and cancellation retries cannot duplicate financial or stock changes.

Prerequisites — 03 and 06–09

Complete customer and guest journeys, secure tracking links, customer support, review moderation and notifications. Provide an accessible way to request a new tracking link. Retry queued email without repeating the underlying transaction.

## CUSTOMER DASHBOARD

Implement:

- Dashboard overview
- Customer profile
- Edit information
- Saved addresses
- Order history
- Order details
- Order tracking
- Custom requests
- Private reference image access
- Quotations
- Quotation revisions
- Payment history
- Wishlist
- Notifications
- Support requests
- Cancellation requests
- Refund requests
- Password management
- Logout

Implement clear order timelines.

Order statuses:

- Payment Under Review
- Payment Issue
- Confirmed
- In Preparation
- In Production
- Ready for Dispatch
- Dispatched
- Delivered
- Cancelled
- Refunded

Display courier information and tracking number when available.

## CUSTOMERS

- Search customers
- View profiles
- View purchase history
- View custom requests
- Suspend and reactivate accounts
- Manage complaints

## REVIEWS

- Verified purchase reviews
- Star ratings
- Written reviews
- Optional photographs
- Moderation
- Administrator replies

## CUSTOMER SUPPORT

- Contact form
- WhatsApp integration
- Complaint management
- Damaged product reporting
- Optional complaint images
- Support history

## EMAIL AND NOTIFICATIONS

Implement responsive branded emails for:

- Email verification
- Password recovery
- Registration confirmation
- Order submission
- Payment approval
- Payment rejection
- Replacement screenshot requests
- Custom requests
- Quotations
- Quotation revisions
- Order confirmation
- Dispatch
- Delivery
- Cancellation
- Refunds

Include secure tracking links.

Implement retry mechanisms.

Email failure must not create duplicate orders or destroy saved order information.

Provide a local email preview mechanism for development.

PHASE 10 ACCEPTANCE CHECK\
Track a guest order, deny access to another customer, test a revoked link, simulate a failed email and retry delivery. Submit, moderate and publish a verified review. Check private complaint images remain restricted.

Prerequisites — 04–10

Finish all dashboard modules and storefront content controls. Use the same definitions for verified payments, refunds and date filters across charts and exports. Enable newsletter signup and unsubscribe. Review SEO, load times, responsive images and accessibility across the full site.

## COMPLETE ADMINISTRATOR DASHBOARD

Build a protected administrator dashboard under /admin.

Use a professional neutral interface with:

- Cherry-red accent colours
- White content cards
- Soft neutral background
- Collapsible sidebar
- Mobile sidebar
- Sticky top navigation
- Global search
- Notifications
- Profile dropdown
- Date filters
- Breadcrumbs
- Responsive tables
- Pagination
- Confirmation dialogs
- Loading indicators
- Empty states

Administrator modules:

1. Overview
2. Products
3. Categories
4. Inventory
5. Orders
6. Payment Verification
7. Custom Requests
8. Quotations
9. Customers
10. Reviews
11. Coupons
12. Delivery Management
13. Refunds
14. Reports
15. Website Content
16. Notifications
17. Activity Logs
18. Settings

All modules must connect to actual backend functionality.

ADMIN ANALYTICS:

- Verified revenue
- Total orders
- Pending orders
- Completed orders
- Cancelled orders
- Pending payment verification
- Custom requests
- Customers
- Active products
- Low-stock products
- Refund totals
- Daily sales
- Weekly sales
- Monthly sales
- Revenue trends
- Best sellers
- Category performance
- Recent orders
- Customer growth

Use Recharts.

Calculate financial statistics using verified payment records and applicable refunds.

Do not hardcode statistics.

## REPORTS

- Sales
- Revenue
- Payments
- Refunds
- Inventory
- Customers
- Custom requests
- Orders
- Date filters
- CSV exports
- Excel exports
- PDF exports

## WEBSITE CONTENT MANAGEMENT

Allow the administrator to update:

- Logo
- Hero banners
- Headings
- Descriptions
- Announcement bar
- Promotional messages
- Featured products
- Featured categories
- About Us
- Contact details
- WhatsApp number
- Social media links
- FAQs
- Shipping policy
- Refund policy
- Privacy policy
- Terms and conditions
- Payment account information
- Custom order availability
- Maintenance mode

Protect payment setting changes through administrator reauthentication and audit logging.

## PERFORMANCE, SEO AND ACCESSIBILITY

Implement:

- Image optimisation
- Responsive images
- Lazy loading
- Route-based code splitting
- Query caching
- Database indexes
- Pagination
- Debounced search
- Efficient API requests
- Semantic HTML
- Accessible forms
- Keyboard navigation
- Focus management
- Reduced-motion support
- Meaningful alternative text
- Product-specific metadata
- SEO-friendly URLs
- Open Graph metadata
- Product structured data
- Sitemap
- Robots.txt
- Favicon
- Optimised production builds

Exclude private pages from public indexing.

PHASE 11 ACCEPTANCE CHECK\
Compare exported totals with known test orders and refunds. Change a banner and confirm it persists. Check empty analytics, navigation, missing images and policy pages. Verify sensitive account changes require reauthentication and record an audit entry.

Prerequisites — 01–11

Run the full suite in an isolated environment. Verify the documented Windows PowerShell setup from a clean checkout. Prepare staging, migrations, backups, restore testing, rollback instructions and operator configuration. Verify production builds separately from live-service readiness.

## MANDATORY SOFTWARE TESTING

Implement unit, integration and end-to-end tests.

MANDATORY PAYMENT TESTS:

1. Missing screenshot:\
   Confirm Order remains disabled.

2. Transaction ID without screenshot:\
   Order submission blocked.

3. Screenshot without transaction ID:\
   Order submission blocked.

4. Screenshot removed after uploading:\
   Confirm Order becomes disabled again.

5. Invalid file type:\
   Upload rejected.

6. File larger than 5 MB:\
   Upload rejected.

7. API request without valid payment screenshot:\
   Backend rejects request and creates no submitted order.

8. Valid screenshot and complete checkout information:\
   Order created with Payment Under Review status.

9. Repeated submission:\
   No duplicate order.

10. Another customer's screenshot:\
    Request rejected.

11. Payment verification:\
    Inventory and revenue updated exactly once.

12. Custom request without reference pictures:\
    Request accepted successfully.

13. Custom request with optional reference pictures:\
    Images securely stored and visible to authorised administrator.

ADDITIONAL TESTING:

- Registration
- Login
- Logout
- Session persistence
- Forgot password
- Authorisation
- Guest checkout
- Cart persistence
- Wishlist persistence
- Product CRUD
- Category CRUD
- Order deletion
- Order restoration
- Custom quotations
- Expired quotations
- Duplicate payment references
- Inventory concurrency
- Reservation expiry
- Incorrect payment amounts
- Refund calculations
- Administrative permissions
- Responsive sidebar
- Sticky navbar
- Product descriptions
- Browser refresh
- Loading states
- Empty states
- Error handling
- Production builds

Inspect the actual rendered application at desktop, tablet and mobile sizes.

Fix discovered issues.

Do not claim successful test execution unless the tests have actually been executed.

## DELIVERY AND DOCUMENTATION

Provide:

- Complete frontend source code
- Complete backend source code
- PostgreSQL schema
- Prisma migrations
- JavaScript seed scripts
- Package lock files
- Environment variable examples
- Complete README.md
- Windows PowerShell setup commands
- Database setup instructions
- Supabase setup instructions
- Storage bucket configuration
- Administrator creation instructions
- Email configuration
- API documentation
- Database relationship documentation
- Testing documentation
- Deployment instructions
- Backup and restoration guide
- Production readiness checklist

Configure root-level commands for:

npm install\
npm run dev\
npm run build\
npm run start\
npm run lint\
npm run test\
npm run test:e2e\
npm run db:generate\
npm run db:migrate\
npm run db:seed

Ensure all documented commands actually work.

Do not include real credentials in the repository.

Do not hardcode production administrator passwords.

If external credentials are unavailable, complete the integration code and provide exact configuration instructions.

Clearly identify external integrations that still require credentials or live verification.

## FINAL ACCEPTANCE CRITERIA

The application must satisfy all of the following:

- JavaScript throughout frontend and backend.
- React.js frontend.
- Node.js and Express.js backend.
- PostgreSQL relational database.
- Functional REST APIs.
- Secure login and registration.
- Persistent authenticated sessions.
- Sticky navigation.
- Responsive mobile and tablet sidebar.
- Editable product descriptions.
- Functional shopping cart.
- Working checkout.
- Mandatory payment screenshot.
- Backend payment proof enforcement.
- Optional custom product reference pictures.
- Secure private storage.
- Administrator payment verification.
- Administrator order deletion.
- Order recovery and Recycle Bin.
- Inventory reservation.
- Prevention of overselling.
- Custom quotation management.
- Customer order tracking.
- Complete admin dashboard.
- Complete customer dashboard.
- Working website content management.
- Working notifications.
- Functional reports.
- Responsive layouts.
- Successful production build.
- Tested application workflows.
- Complete deployment documentation.

FINAL INSTRUCTION:

Develop ARTMART as a professional, complete and commercially usable full-stack e-commerce application.

Use JavaScript exclusively for authored application logic.

Maintain all requested functionalities regardless of programming language preference.

Prioritise dependable engineering, attractive design, maintainability, data integrity, security and customer experience.

Begin with architecture and implementation planning, then proceed through actual development until every requested feature is implemented or a genuine external dependency is documented.

REMEMBER THE TWO CRITICAL IMAGE UPLOAD RULES:

CUSTOMISED PRODUCT REFERENCE IMAGES ARE OPTIONAL.

PAYMENT SCREENSHOTS ARE MANDATORY.

A CUSTOMER MUST NEVER BE ABLE TO CONFIRM OR SUBMIT AN ORDER WITHOUT A SUCCESSFULLY UPLOADED AND SERVER-VALIDATED PAYMENT SCREENSHOT.

PHASE 12 ACCEPTANCE CHECK\
Deliver a working repository and a concise release report with requirement coverage, actual test results, screenshots, outstanding defects, necessary credentials and next actions. Distinguish locally verified, staging verified and live verified. Do not label incomplete work as ready.

START NOW\
Inspect the repository and execute Phase 01. Continue through Phase 12 using the progress record. Finish with exact run commands, evidence of completed workflows and a candid list of anything still unverified.