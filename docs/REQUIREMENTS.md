# ARTMART requirements inventory

Every checklist row is linked to its phase and primary inspection area. The working files are under backend/src or frontend/src unless indicated. Reviewed scope does not imply a passing test. See PROGRESS.md for execution evidence.

## Phase 01
Inspect package.json, docs/Architecture.md, docs/Operations.md. Method — Inspect workspaces and build.

| ID | Scope | Verification status |
|---|---|---|
| P01-001 | 1. Author application logic, configuration and tests in JavaScript or JSX. Preserve the entire scope. | Review against phase evidence |
| P01-002 | 2. Support both guests and registered customers. Only authorised administrators manage operations. | Review against phase evidence |
| P01-003 | 3. Custom product inspiration images are optional. A payment screenshot and transaction reference are mandatory for every paid checkout, including accepted custom quotations. | Review against phase evidence |
| P01-004 | 4. A reservation is a temporary hold. The customer’s Confirm Order action submits the order for review. Only the administrator can confirm receipt of funds after checking the receiving account. Keep these three events separate in the UI, API, database and reports. | Review against phase evidence |
| P01-005 | 5. Keep the site in test mode until the operator configures real services and verifies the live payment workflow. Use isolated test data and test substitutes for external services during development. Never send test messages to real customers, use real funds or publish publicly without authorisation. | Review against phase evidence |
| P01-006 | Create docs/PROGRESS.md and docs/REQUIREMENTS.md. Give each requirement an ID, phase, implementation location, verification method and status. Include every list item in this document. Update the files as work progresses. | Review against phase evidence |
| P01-007 | At the start of each phase, identify prerequisites and affected modules. Implement each workflow through the interface, Express API and PostgreSQL where applicable. Include validation, failure recovery, keyboard access and meaningful pending, empty, success and error states. | Review against phase evidence |
| P01-008 | Run relevant checks after every phase. Record the exact commands, actual results and any untested paths. Fix regressions before depending on the affected work. When one integration is blocked, continue independent tasks and document the precise missing input. | Review against phase evidence |
| P01-009 | Continue automatically across phases. Do not stop at a plan or wait for routine approval between phases. At a session boundary, record the next concrete task and resume from the first unfinished requirement after inspecting the current files. | Review against phase evidence |
| P01-010 | Keep production data separate from fixtures. Never substitute a visual mock for a working feature. No silent scope reductions, fake successes or hardcoded dashboard metrics. | Review against phase evidence |
| P01-011 | Report progress in short, specific updates. A phase is verified only when its acceptance checks have passed. A blocked external service must remain explicitly unverified. | Review against phase evidence |
| P01-012 | STRICT PROGRAMMING LANGUAGE REQUIREMENTS | Review against phase evidence |
| P01-013 | Use React.js with JavaScript. | Review against phase evidence |
| P01-014 | Use JSX for React components. | Review against phase evidence |
| P01-015 | Use JavaScript ES6+ for application logic. | Review against phase evidence |
| P01-016 | Use Node.js and Express.js with JavaScript. | Review against phase evidence |
| P01-017 | Use JavaScript for backend controllers. | Review against phase evidence |
| P01-018 | Use JavaScript for backend services. | Review against phase evidence |
| P01-019 | Use JavaScript for middleware. | Review against phase evidence |
| P01-020 | Use JavaScript for database integration. | Review against phase evidence |
| P01-021 | Use JavaScript for testing. | Review against phase evidence |
| P01-022 | Use JavaScript-compatible configuration files. | Review against phase evidence |
| P01-023 | .ts application files | Review against phase evidence |
| P01-024 | .tsx components | Review against phase evidence |
| P01-025 | TypeScript interfaces | Review against phase evidence |
| P01-026 | TypeScript type annotations | Review against phase evidence |
| P01-027 | TypeScript generics | Review against phase evidence |
| P01-028 | TypeScript-specific application architecture | Review against phase evidence |
| P01-029 | PROJECT INFORMATION | Review against phase evidence |
| P01-030 | Crochet | Review against phase evidence |
| P01-031 | Paintings | Review against phase evidence |
| P01-032 | Calligraphy | Review against phase evidence |
| P01-033 | Sketches | Review against phase evidence |
| P01-034 | Drawings | Review against phase evidence |
| P01-035 | Pipe Cleaner Art | Review against phase evidence |
| P01-036 | Handmade Flowers | Review against phase evidence |
| P01-037 | MANDATORY TECHNOLOGY STACK | Review against phase evidence |
| P01-038 | React.js | Review against phase evidence |
| P01-039 | JavaScript ES6+ | Review against phase evidence |
| P01-040 | Vite | Review against phase evidence |
| P01-041 | JSX | Review against phase evidence |
| P01-042 | Tailwind CSS | Review against phase evidence |
| P01-043 | Custom CSS | Review against phase evidence |
| P01-044 | React Router DOM | Review against phase evidence |
| P01-045 | React Context API | Review against phase evidence |
| P01-046 | useReducer | Review against phase evidence |
| P01-047 | TanStack Query | Review against phase evidence |
| P01-048 | Axios | Review against phase evidence |
| P01-049 | Framer Motion | Review against phase evidence |
| P01-050 | Lucide React | Review against phase evidence |
| P01-051 | React Hook Form | Review against phase evidence |
| P01-052 | Zod | Review against phase evidence |
| P01-053 | Recharts | Review against phase evidence |
| P01-054 | Node.js | Review against phase evidence |
| P01-055 | Express.js | Review against phase evidence |
| P01-056 | JavaScript | Review against phase evidence |
| P01-057 | RESTful APIs | Review against phase evidence |
| P01-058 | Prisma ORM | Review against phase evidence |
| P01-059 | PostgreSQL | Review against phase evidence |
| P01-060 | Zod validation | Review against phase evidence |
| P01-061 | Argon2id | Review against phase evidence |
| P01-062 | Secure cookie-based sessions | Review against phase evidence |
| P01-063 | Multer | Review against phase evidence |
| P01-064 | Sharp | Review against phase evidence |
| P01-065 | Supabase PostgreSQL | Review against phase evidence |
| P01-066 | Supabase Storage | Review against phase evidence |
| P01-067 | Resend transactional emails | Review against phase evidence |
| P01-068 | Render-compatible deployment | Review against phase evidence |
| P01-069 | GitHub-compatible repository | Review against phase evidence |
| P01-070 | Vitest | Review against phase evidence |
| P01-071 | React Testing Library | Review against phase evidence |
| P01-072 | Supertest | Review against phase evidence |
| P01-073 | Playwright | Review against phase evidence |
| P01-074 | SYSTEM ARCHITECTURE | Review against phase evidence |
| P01-075 | Authentication | Review against phase evidence |
| P01-076 | Authorisation | Review against phase evidence |
| P01-077 | Products | Review against phase evidence |
| P01-078 | Categories | Review against phase evidence |
| P01-079 | Reservations | Review against phase evidence |
| P01-080 | Inventory | Review against phase evidence |
| P01-081 | Shopping carts | Review against phase evidence |
| P01-082 | Checkout | Review against phase evidence |
| P01-083 | Uploads | Review against phase evidence |
| P01-084 | Payment reviews | Review against phase evidence |
| P01-085 | Custom requests | Review against phase evidence |
| P01-086 | Quotations | Review against phase evidence |
| P01-087 | Refunds | Review against phase evidence |
| P01-088 | Order updates | Review against phase evidence |
| P01-089 | Notifications | Review against phase evidence |
| P01-090 | Administration | Review against phase evidence |
| P01-091 | Private file key | Review against phase evidence |
| P01-092 | Transaction reference | Review against phase evidence |
| P01-093 | Payment method | Review against phase evidence |
| P01-094 | Payment status | Review against phase evidence |
| P01-095 | Review history | Review against phase evidence |
| P01-096 | Review timestamps | Review against phase evidence |
| P01-097 | Authorised reviewer | Review against phase evidence |
| P01-098 | PROJECT STRUCTURE | Review against phase evidence |
| P01-099 | COMPLETE WEBSITE PAGES | Review against phase evidence |
| P01-100 | Homepage | Review against phase evidence |
| P01-101 | Shop | Review against phase evidence |
| P01-102 | Collections | Review against phase evidence |
| P01-103 | Category listing | Review against phase evidence |
| P01-104 | Product details | Review against phase evidence |
| P01-105 | Search results | Review against phase evidence |
| P01-106 | Wishlist | Review against phase evidence |
| P01-107 | Shopping cart | Review against phase evidence |
| P01-108 | Checkout | Review against phase evidence |
| P01-109 | Payment submission | Review against phase evidence |
| P01-110 | Order submission confirmation | Review against phase evidence |
| P01-111 | Order tracking | Review against phase evidence |
| P01-112 | Custom product request | Review against phase evidence |
| P01-113 | Custom quotation details | Review against phase evidence |
| P01-114 | Login | Review against phase evidence |
| P01-115 | Registration | Review against phase evidence |
| P01-116 | Forgot password | Review against phase evidence |
| P01-117 | Reset password | Review against phase evidence |
| P01-118 | Email verification | Review against phase evidence |
| P01-119 | Customer dashboard | Review against phase evidence |
| P01-120 | Customer profile | Review against phase evidence |
| P01-121 | Saved addresses | Review against phase evidence |
| P01-122 | Order history | Review against phase evidence |
| P01-123 | Custom request history | Review against phase evidence |
| P01-124 | Notifications | Review against phase evidence |
| P01-125 | About Us | Review against phase evidence |
| P01-126 | Contact Us | Review against phase evidence |
| P01-127 | FAQs | Review against phase evidence |
| P01-128 | Shipping Policy | Review against phase evidence |
| P01-129 | Privacy Policy | Review against phase evidence |
| P01-130 | Refund Policy | Review against phase evidence |
| P01-131 | Custom Order Policy | Review against phase evidence |
| P01-132 | Terms and Conditions | Review against phase evidence |
| P01-133 | 404 Page | Review against phase evidence |
| P01-134 | General Error Page | Review against phase evidence |
| P01-135 | Administrator login | Review against phase evidence |
| P01-136 | Administrator dashboard | Review against phase evidence |

## Phase 02
Inspect backend/prisma, core.js, files.js. Method — Migrate empty DB and check file access.

| ID | Scope | Verification status |
|---|---|---|
| P02-001 | DATABASE REQUIREMENTS | Review against phase evidence |
| P02-002 | Users | Review against phase evidence |
| P02-003 | Roles | Review against phase evidence |
| P02-004 | Administrator accounts | Review against phase evidence |
| P02-005 | Sessions | Review against phase evidence |
| P02-006 | Verification tokens | Review against phase evidence |
| P02-007 | Password reset tokens | Review against phase evidence |
| P02-008 | Addresses | Review against phase evidence |
| P02-009 | Categories | Review against phase evidence |
| P02-010 | Products | Review against phase evidence |
| P02-011 | Product images | Review against phase evidence |
| P02-012 | Product variants | Review against phase evidence |
| P02-013 | Inventory | Review against phase evidence |
| P02-014 | Inventory movements | Review against phase evidence |
| P02-015 | Shopping carts | Review against phase evidence |
| P02-016 | Cart items | Review against phase evidence |
| P02-017 | Wishlists | Review against phase evidence |
| P02-018 | Reservations | Review against phase evidence |
| P02-019 | Reservation items | Review against phase evidence |
| P02-020 | Orders | Review against phase evidence |
| P02-021 | Order items | Review against phase evidence |
| P02-022 | Payments | Review against phase evidence |
| P02-023 | Payment submissions | Review against phase evidence |
| P02-024 | Payment reviews | Review against phase evidence |
| P02-025 | Custom requests | Review against phase evidence |
| P02-026 | Custom request images | Review against phase evidence |
| P02-027 | Custom request messages | Review against phase evidence |
| P02-028 | Quotations | Review against phase evidence |
| P02-029 | Quotation revisions | Review against phase evidence |
| P02-030 | Refunds | Review against phase evidence |
| P02-031 | Order status history | Review against phase evidence |
| P02-032 | Reviews | Review against phase evidence |
| P02-033 | Coupons | Review against phase evidence |
| P02-034 | Coupon usage | Review against phase evidence |
| P02-035 | Delivery zones | Review against phase evidence |
| P02-036 | Shipments | Review against phase evidence |
| P02-037 | Notifications | Review against phase evidence |
| P02-038 | Support requests | Review against phase evidence |
| P02-039 | Newsletter subscribers | Review against phase evidence |
| P02-040 | Website settings | Review against phase evidence |
| P02-041 | Payment accounts | Review against phase evidence |
| P02-042 | Admin activity logs | Review against phase evidence |
| P02-043 | SECURITY AND PRIVACY | Review against phase evidence |
| P02-044 | Secure password hashing | Review against phase evidence |
| P02-045 | HTTP-only session cookies | Review against phase evidence |
| P02-046 | Role-based access control | Review against phase evidence |
| P02-047 | Server-side authorisation | Review against phase evidence |
| P02-048 | Session revocation | Review against phase evidence |
| P02-049 | CSRF protection | Review against phase evidence |
| P02-050 | Input validation | Review against phase evidence |
| P02-051 | Output encoding | Review against phase evidence |
| P02-052 | SQL injection prevention | Review against phase evidence |
| P02-053 | XSS prevention | Review against phase evidence |
| P02-054 | Rate limiting | Review against phase evidence |
| P02-055 | Helmet security headers | Review against phase evidence |
| P02-056 | Restricted CORS | Review against phase evidence |
| P02-057 | Secure password reset | Review against phase evidence |
| P02-058 | Administrative audit logs | Review against phase evidence |
| P02-059 | Private image storage | Review against phase evidence |
| P02-060 | Short-lived signed URLs | Review against phase evidence |
| P02-061 | Protected environment variables | Review against phase evidence |
| P02-062 | Database backups | Review against phase evidence |
| P02-063 | Administrator two-factor authentication support | Review against phase evidence |

## Phase 03
Inspect auth.js, pages.jsx. Method — Auth API + browser session.

| ID | Scope | Verification status |
|---|---|---|
| P03-001 | AUTHENTICATION AND AUTHORISATION | Review against phase evidence |
| P03-002 | 1. Guest | Review against phase evidence |
| P03-003 | 2. Customer | Review against phase evidence |
| P03-004 | 3. Administrator | Review against phase evidence |
| P03-005 | Registration | Review against phase evidence |
| P03-006 | Login | Review against phase evidence |
| P03-007 | Logout | Review against phase evidence |
| P03-008 | Email verification | Review against phase evidence |
| P03-009 | Forgot password | Review against phase evidence |
| P03-010 | Reset password | Review against phase evidence |
| P03-011 | Remember me | Review against phase evidence |
| P03-012 | Change password | Review against phase evidence |
| P03-013 | Persistent login after refresh | Review against phase evidence |
| P03-014 | Logout from all devices | Review against phase evidence |
| P03-015 | Account deletion request | Review against phase evidence |
| P03-016 | Full name | Review against phase evidence |
| P03-017 | Email | Review against phase evidence |
| P03-018 | Phone number | Review against phase evidence |
| P03-019 | Password | Review against phase evidence |
| P03-020 | Confirm password | Review against phase evidence |
| P03-021 | Terms acceptance | Review against phase evidence |
| P03-022 | Personal profile | Review against phase evidence |
| P03-023 | Saved addresses | Review against phase evidence |
| P03-024 | Order history | Review against phase evidence |
| P03-025 | Wishlist | Review against phase evidence |
| P03-026 | Custom requests | Review against phase evidence |
| P03-027 | Quotations | Review against phase evidence |
| P03-028 | Payment history | Review against phase evidence |
| P03-029 | Notifications | Review against phase evidence |

## Phase 04
Inspect main.jsx, style.css. Method — Viewport sweep and keyboard inspection.

| ID | Scope | Verification status |
|---|---|---|
| P04-001 | PROFESSIONAL UI/UX DESIGN | Review against phase evidence |
| P04-002 | Pinterest-inspired creativity | Review against phase evidence |
| P04-003 | Premium boutique aesthetics | Review against phase evidence |
| P04-004 | Warm and welcoming colours | Review against phase evidence |
| P04-005 | Elegant editorial typography | Review against phase evidence |
| P04-006 | Handmade decorative elements | Review against phase evidence |
| P04-007 | Professional e-commerce usability | Review against phase evidence |
| P04-008 | Minimalistic visual structure | Review against phase evidence |
| P04-009 | Playfair Display for elegant headings | Review against phase evidence |
| P04-010 | DM Sans for body content | Review against phase evidence |
| P04-011 | Consistent typography scale | Review against phase evidence |
| P04-012 | Accessible contrast ratios | Review against phase evidence |
| P04-013 | Artistic flower illustrations | Review against phase evidence |
| P04-014 | Hand-drawn ribbons | Review against phase evidence |
| P04-015 | Subtle paper textures | Review against phase evidence |
| P04-016 | Carefully composed photography | Review against phase evidence |
| P04-017 | Elegant product galleries | Review against phase evidence |
| P04-018 | Soft shadows | Review against phase evidence |
| P04-019 | Consistent border radius | Review against phase evidence |
| P04-020 | Balanced spacing | Review against phase evidence |
| P04-021 | Premium product cards | Review against phase evidence |
| P04-022 | Subtle hover interactions | Review against phase evidence |
| P04-023 | Smooth page transitions | Review against phase evidence |
| P04-024 | Generic AI website templates | Review against phase evidence |
| P04-025 | Excessive gradients | Review against phase evidence |
| P04-026 | Excessive glassmorphism | Review against phase evidence |
| P04-027 | Unnecessary animations | Review against phase evidence |
| P04-028 | Excessive rounded boxes | Review against phase evidence |
| P04-029 | Random floating elements | Review against phase evidence |
| P04-030 | Overcrowded layouts | Review against phase evidence |
| P04-031 | Inconsistent spacing | Review against phase evidence |
| P04-032 | Fake testimonials | Review against phase evidence |
| P04-033 | Fake sales statistics | Review against phase evidence |
| P04-034 | Broken image URLs | Review against phase evidence |
| P04-035 | STICKY NAVIGATION AND RESPONSIVENESS | Review against phase evidence |
| P04-036 | ARTMART logo | Review against phase evidence |
| P04-037 | Home | Review against phase evidence |
| P04-038 | Shop | Review against phase evidence |
| P04-039 | Collections | Review against phase evidence |
| P04-040 | Custom Orders | Review against phase evidence |
| P04-041 | About Us | Review against phase evidence |
| P04-042 | Contact | Review against phase evidence |
| P04-043 | Search | Review against phase evidence |
| P04-044 | Wishlist | Review against phase evidence |
| P04-045 | Login/Register | Review against phase evidence |
| P04-046 | Profile dropdown | Review against phase evidence |
| P04-047 | Shopping cart with quantity badge | Review against phase evidence |
| P04-048 | Active navigation indicators | Review against phase evidence |
| P04-049 | Category dropdown | Review against phase evidence |
| P04-050 | Smooth hover effects | Review against phase evidence |
| P04-051 | Subtle background transition | Review against phase evidence |
| P04-052 | Shadow when scrolling | Review against phase evidence |
| P04-053 | Proper content spacing | Review against phase evidence |
| P04-054 | Hamburger menu | Review against phase evidence |
| P04-055 | Animated slide-in sidebar | Review against phase evidence |
| P04-056 | Background overlay | Review against phase evidence |
| P04-057 | Close button | Review against phase evidence |
| P04-058 | Profile section | Review against phase evidence |
| P04-059 | Login and registration | Review against phase evidence |
| P04-060 | Expandable categories | Review against phase evidence |
| P04-061 | Wishlist | Review against phase evidence |
| P04-062 | My orders | Review against phase evidence |
| P04-063 | Custom requests | Review against phase evidence |
| P04-064 | Customer support | Review against phase evidence |
| P04-065 | Logout | Review against phase evidence |
| P04-066 | Close on outside click | Review against phase evidence |
| P04-067 | Escape key | Review against phase evidence |
| P04-068 | Keyboard focus management | Review against phase evidence |
| P04-069 | Scroll locking | Review against phase evidence |
| P04-070 | Automatic closing after navigation | Review against phase evidence |
| P04-071 | Touch-friendly controls | Review against phase evidence |
| P04-072 | 320px | Review against phase evidence |
| P04-073 | 375px | Review against phase evidence |
| P04-074 | 390px | Review against phase evidence |
| P04-075 | 430px | Review against phase evidence |
| P04-076 | 768px | Review against phase evidence |
| P04-077 | 1024px | Review against phase evidence |
| P04-078 | 1280px | Review against phase evidence |
| P04-079 | 1366px | Review against phase evidence |
| P04-080 | 1440px | Review against phase evidence |
| P04-081 | 1920px | Review against phase evidence |

## Phase 05
Inspect store.js, main.jsx, Admin.jsx. Method — Edit and publish via admin, confirm in store.

| ID | Scope | Verification status |
|---|---|---|
| P05-001 | ADMIN PRODUCT AND CATEGORY MANAGEMENT | Review against phase evidence |
| P05-002 | Add products | Review against phase evidence |
| P05-003 | Edit products | Review against phase evidence |
| P05-004 | Delete eligible products | Review against phase evidence |
| P05-005 | Archive and restore products | Review against phase evidence |
| P05-006 | Upload multiple photographs | Review against phase evidence |
| P05-007 | Reorder photographs | Review against phase evidence |
| P05-008 | Select primary image | Review against phase evidence |
| P05-009 | Add short descriptions | Review against phase evidence |
| P05-010 | Add detailed descriptions | Review against phase evidence |
| P05-011 | Change prices | Review against phase evidence |
| P05-012 | Set discounted prices | Review against phase evidence |
| P05-013 | Manage product variants | Review against phase evidence |
| P05-014 | Set preparation time | Review against phase evidence |
| P05-015 | Update stock | Review against phase evidence |
| P05-016 | Define product types | Review against phase evidence |
| P05-017 | Enable customisation | Review against phase evidence |
| P05-018 | Mark featured products | Review against phase evidence |
| P05-019 | Publish and unpublish products | Review against phase evidence |
| P05-020 | Create categories | Review against phase evidence |
| P05-021 | Edit categories | Review against phase evidence |
| P05-022 | Create subcategories | Review against phase evidence |
| P05-023 | Upload category covers | Review against phase evidence |
| P05-024 | Reorder categories | Review against phase evidence |
| P05-025 | Disable categories | Review against phase evidence |
| P05-026 | Delete eligible categories | Review against phase evidence |
| P05-027 | INVENTORY | Review against phase evidence |
| P05-028 | Available stock | Review against phase evidence |
| P05-029 | Reserved stock | Review against phase evidence |
| P05-030 | Sold quantity | Review against phase evidence |
| P05-031 | Inventory movements | Review against phase evidence |
| P05-032 | Low-stock alerts | Review against phase evidence |
| P05-033 | Stock adjustment history | Review against phase evidence |
| P05-034 | Automatic release of expired reservations | Review against phase evidence |
| P05-035 | Concurrent purchase protection | Review against phase evidence |
| P05-036 | Non-negative stock constraints | Review against phase evidence |
| P05-037 | PRODUCT MANAGEMENT AND CATALOGUE | Review against phase evidence |
| P05-038 | Product search | Review against phase evidence |
| P05-039 | Live search suggestions | Review against phase evidence |
| P05-040 | Debounced search | Review against phase evidence |
| P05-041 | Category filtering | Review against phase evidence |
| P05-042 | Subcategory filtering | Review against phase evidence |
| P05-043 | Price filtering | Review against phase evidence |
| P05-044 | Availability filtering | Review against phase evidence |
| P05-045 | Customisable product filtering | Review against phase evidence |
| P05-046 | Sorting | Review against phase evidence |
| P05-047 | Pagination | Review against phase evidence |
| P05-048 | Clear filters | Review against phase evidence |
| P05-049 | Quick view | Review against phase evidence |
| P05-050 | Recently viewed products | Review against phase evidence |
| P05-051 | Related products | Review against phase evidence |
| P05-052 | Wishlist | Review against phase evidence |
| P05-053 | Product sharing | Review against phase evidence |
| P05-054 | Empty results | Review against phase evidence |
| P05-055 | Loading skeletons | Review against phase evidence |
| P05-056 | Error recovery | Review against phase evidence |
| P05-057 | Multiple product images | Review against phase evidence |
| P05-058 | Primary product image | Review against phase evidence |
| P05-059 | Image gallery | Review against phase evidence |
| P05-060 | Image zoom | Review against phase evidence |
| P05-061 | Mobile swipe gestures | Review against phase evidence |
| P05-062 | Product name | Review against phase evidence |
| P05-063 | Short description | Review against phase evidence |
| P05-064 | Detailed description | Review against phase evidence |
| P05-065 | Original price | Review against phase evidence |
| P05-066 | Discount price | Review against phase evidence |
| P05-067 | SKU | Review against phase evidence |
| P05-068 | Category | Review against phase evidence |
| P05-069 | Materials | Review against phase evidence |
| P05-070 | Dimensions | Review against phase evidence |
| P05-071 | Available colours | Review against phase evidence |
| P05-072 | Available sizes | Review against phase evidence |
| P05-073 | Care instructions | Review against phase evidence |
| P05-074 | Preparation time | Review against phase evidence |
| P05-075 | Estimated delivery | Review against phase evidence |
| P05-076 | Product variants | Review against phase evidence |
| P05-077 | Stock availability | Review against phase evidence |
| P05-078 | Quantity selector | Review against phase evidence |
| P05-079 | Add to Cart | Review against phase evidence |
| P05-080 | Buy Now | Review against phase evidence |
| P05-081 | Add to Wishlist | Review against phase evidence |
| P05-082 | Request Customisation | Review against phase evidence |
| P05-083 | Reviews and ratings | Review against phase evidence |
| P05-084 | Ready-made products | Review against phase evidence |
| P05-085 | One-of-a-kind products | Review against phase evidence |
| P05-086 | Made-to-order products | Review against phase evidence |
| P05-087 | Customisable products | Review against phase evidence |
| P05-088 | Fully customised products | Review against phase evidence |
| P05-089 | HOMEPAGE | Review against phase evidence |
| P05-090 | Administrator-controlled announcement bar | Review against phase evidence |
| P05-091 | Sticky navigation | Review against phase evidence |
| P05-092 | Premium hero section | Review against phase evidence |
| P05-093 | Shop by category | Review against phase evidence |
| P05-094 | Featured products | Review against phase evidence |
| P05-095 | New arrivals | Review against phase evidence |
| P05-096 | Best-selling products | Review against phase evidence |
| P05-097 | Custom artwork promotional section | Review against phase evidence |
| P05-098 | Collection highlights | Review against phase evidence |
| P05-099 | Genuine approved customer reviews | Review against phase evidence |
| P05-100 | Newsletter subscription | Review against phase evidence |
| P05-101 | Professional footer | Review against phase evidence |
| P05-102 | Shop the Collection | Review against phase evidence |
| P05-103 | Create Something Custom | Review against phase evidence |

## Phase 06
Inspect store.js, pages.jsx. Method — Guest and customer quote round trip.

| ID | Scope | Verification status |
|---|---|---|
| P06-001 | CUSTOMISED PRODUCT MODULE | Review against phase evidence |
| P06-002 | Full name — required | Review against phase evidence |
| P06-003 | Email — required | Review against phase evidence |
| P06-004 | Phone number — required | Review against phase evidence |
| P06-005 | Category — required | Review against phase evidence |
| P06-006 | Related product — optional | Review against phase evidence |
| P06-007 | Description — required | Review against phase evidence |
| P06-008 | Preferred colours — optional | Review against phase evidence |
| P06-009 | Materials — optional | Review against phase evidence |
| P06-010 | Dimensions — optional | Review against phase evidence |
| P06-011 | Quantity — required | Review against phase evidence |
| P06-012 | Expected budget — optional | Review against phase evidence |
| P06-013 | Preferred delivery date — optional | Review against phase evidence |
| P06-014 | Reference pictures — OPTIONAL | Review against phase evidence |
| P06-015 | Additional instructions — optional | Review against phase evidence |
| P06-016 | JPEG | Review against phase evidence |
| P06-017 | JPG | Review against phase evidence |
| P06-018 | PNG | Review against phase evidence |
| P06-019 | WebP | Review against phase evidence |
| P06-020 | Maximum five images | Review against phase evidence |
| P06-021 | Maximum 5 MB per image | Review against phase evidence |
| P06-022 | Drag and drop | Review against phase evidence |
| P06-023 | Image preview | Review against phase evidence |
| P06-024 | Remove image | Review against phase evidence |
| P06-025 | Replace image | Review against phase evidence |
| P06-026 | Mobile gallery | Review against phase evidence |
| P06-027 | Mobile camera access | Review against phase evidence |
| P06-028 | 1. Submit free custom request. | Review against phase evidence |
| P06-029 | 2. Admin reviews details. | Review against phase evidence |
| P06-030 | 3. Admin reviews optional pictures. | Review against phase evidence |
| P06-031 | 4. Admin requests clarification if required. | Review against phase evidence |
| P06-032 | 5. Admin accepts or declines. | Review against phase evidence |
| P06-033 | 6. Admin prepares quotation. | Review against phase evidence |
| P06-034 | 7. Customer receives private quotation link. | Review against phase evidence |
| P06-035 | 8. Customer accepts, declines or requests revisions. | Review against phase evidence |
| P06-036 | 9. Accepted quotation proceeds to checkout. | Review against phase evidence |
| P06-037 | 10. Payment proof is submitted. | Review against phase evidence |
| P06-038 | 11. Admin verifies payment. | Review against phase evidence |
| P06-039 | 12. Production begins. | Review against phase evidence |
| P06-040 | 13. Product is dispatched. | Review against phase evidence |
| P06-041 | 14. Product is delivered. | Review against phase evidence |
| P06-042 | ADMIN CUSTOM ORDER MANAGEMENT | Review against phase evidence |
| P06-043 | Review custom order details | Review against phase evidence |
| P06-044 | View optional reference images | Review against phase evidence |
| P06-045 | Enlarge images | Review against phase evidence |
| P06-046 | Request clarification | Review against phase evidence |
| P06-047 | Send messages | Review against phase evidence |
| P06-048 | Accept or decline requests | Review against phase evidence |
| P06-049 | Set product specifications | Review against phase evidence |
| P06-050 | Define materials | Review against phase evidence |
| P06-051 | Set preparation time | Review against phase evidence |
| P06-052 | Create quotations | Review against phase evidence |
| P06-053 | Update quotations | Review against phase evidence |
| P06-054 | Set quotation expiry | Review against phase evidence |
| P06-055 | Send quotation links | Review against phase evidence |
| P06-056 | Track customer decisions | Review against phase evidence |
| P06-057 | Manage production progress | Review against phase evidence |
| P06-058 | Maintain quotation revision history | Review against phase evidence |

## Phase 07
Inspect orders.js, pages.jsx. Method — Cart, price and concurrency scenarios.

| ID | Scope | Verification status |
|---|---|---|
| P07-001 | SHOPPING CART AND RESERVATIONS | Review against phase evidence |
| P07-002 | Slide-out cart drawer | Review against phase evidence |
| P07-003 | Dedicated cart page | Review against phase evidence |
| P07-004 | Add products | Review against phase evidence |
| P07-005 | Remove products | Review against phase evidence |
| P07-006 | Update quantities | Review against phase evidence |
| P07-007 | Product variants | Review against phase evidence |
| P07-008 | Coupon application | Review against phase evidence |
| P07-009 | Discounts | Review against phase evidence |
| P07-010 | Subtotal | Review against phase evidence |
| P07-011 | Delivery charges | Review against phase evidence |
| P07-012 | Final total | Review against phase evidence |
| P07-013 | Guest cart persistence | Review against phase evidence |
| P07-014 | Registered user cart persistence | Review against phase evidence |
| P07-015 | Safe cart merging after login | Review against phase evidence |
| P07-016 | Stock validation | Review against phase evidence |
| P07-017 | Continue shopping | Review against phase evidence |
| P07-018 | Proceed to checkout | Review against phase evidence |
| P07-019 | COUPONS | Review against phase evidence |
| P07-020 | Percentage discounts | Review against phase evidence |
| P07-021 | Fixed discounts | Review against phase evidence |
| P07-022 | Minimum purchase requirements | Review against phase evidence |
| P07-023 | Expiry dates | Review against phase evidence |
| P07-024 | Usage limits | Review against phase evidence |
| P07-025 | Category restrictions | Review against phase evidence |
| P07-026 | Enable and disable coupons | Review against phase evidence |
| P07-027 | DELIVERY | Review against phase evidence |
| P07-028 | City-wise charges | Review against phase evidence |
| P07-029 | Province-wise charges | Review against phase evidence |
| P07-030 | Nationwide delivery rates | Review against phase evidence |
| P07-031 | Free delivery thresholds | Review against phase evidence |
| P07-032 | Restricted areas | Review against phase evidence |
| P07-033 | Courier management | Review against phase evidence |
| P07-034 | Shipment tracking | Review against phase evidence |
| P07-035 | GIFT ORDERS | Review against phase evidence |
| P07-036 | Gift wrapping | Review against phase evidence |
| P07-037 | Personalised messages | Review against phase evidence |
| P07-038 | Recipient information | Review against phase evidence |
| P07-039 | Hide prices from gift recipients | Review against phase evidence |
| P07-040 | Preferred delivery date | Review against phase evidence |

## Phase 08
Inspect orders.js, files.js, pages.jsx. Method — Receipt validation tests.

| ID | Scope | Verification status |
|---|---|---|
| P08-001 | CHECKOUT AND PAYMENT — HIGHEST PRIORITY | Review against phase evidence |
| P08-002 | Full name | Review against phase evidence |
| P08-003 | Email | Review against phase evidence |
| P08-004 | Phone number | Review against phase evidence |
| P08-005 | Province | Review against phase evidence |
| P08-006 | City | Review against phase evidence |
| P08-007 | Delivery address | Review against phase evidence |
| P08-008 | Postal code | Review against phase evidence |
| P08-009 | Delivery instructions | Review against phase evidence |
| P08-010 | Gift wrapping option | Review against phase evidence |
| P08-011 | Gift message | Review against phase evidence |
| P08-012 | Recipient information | Review against phase evidence |
| P08-013 | Products | Review against phase evidence |
| P08-014 | Quantities | Review against phase evidence |
| P08-015 | Selected variants | Review against phase evidence |
| P08-016 | Product prices | Review against phase evidence |
| P08-017 | Discounts | Review against phase evidence |
| P08-018 | Delivery charges | Review against phase evidence |
| P08-019 | Final total in PKR | Review against phase evidence |
| P08-020 | Reservation countdown | Review against phase evidence |
| P08-021 | Checkout reference | Review against phase evidence |
| P08-022 | Easypaisa | Review against phase evidence |
| P08-023 | JazzCash | Review against phase evidence |
| P08-024 | Bank Transfer | Review against phase evidence |
| P08-025 | Account title | Review against phase evidence |
| P08-026 | Account number | Review against phase evidence |
| P08-027 | IBAN where applicable | Review against phase evidence |
| P08-028 | Bank name | Review against phase evidence |
| P08-029 | Exact payable amount | Review against phase evidence |
| P08-030 | Copy account details button | Review against phase evidence |
| P08-031 | Payment instructions | Review against phase evidence |
| P08-032 | Payment method | Review against phase evidence |
| P08-033 | Transaction ID | Review against phase evidence |
| P08-034 | Payment screenshot | Review against phase evidence |
| P08-035 | Drag-and-drop upload | Review against phase evidence |
| P08-036 | Browse files | Review against phase evidence |
| P08-037 | Mobile gallery access | Review against phase evidence |
| P08-038 | Screenshot preview | Review against phase evidence |
| P08-039 | Remove button | Review against phase evidence |
| P08-040 | Replace button | Review against phase evidence |
| P08-041 | Upload progress | Review against phase evidence |
| P08-042 | Validation messages | Review against phase evidence |
| P08-043 | JPG, JPEG and PNG support | Review against phase evidence |
| P08-044 | Maximum file size of 5 MB | Review against phase evidence |
| P08-045 | Delivery details are incomplete. | Review against phase evidence |
| P08-046 | Payment method is missing. | Review against phase evidence |
| P08-047 | Transaction ID is missing. | Review against phase evidence |
| P08-048 | Transaction ID is invalid. | Review against phase evidence |
| P08-049 | Payment screenshot is missing. | Review against phase evidence |
| P08-050 | Screenshot upload is in progress. | Review against phase evidence |
| P08-051 | Screenshot upload has failed. | Review against phase evidence |
| P08-052 | Screenshot file is invalid. | Review against phase evidence |
| P08-053 | Screenshot exceeds the allowed size. | Review against phase evidence |
| P08-054 | Screenshot has been removed. | Review against phase evidence |
| P08-055 | Checkout reservation has expired. | Review against phase evidence |
| P08-056 | Checkout terms have not been accepted. | Review against phase evidence |
| P08-057 | Valid checkout reference | Review against phase evidence |
| P08-058 | Valid reservation | Review against phase evidence |
| P08-059 | Payment method | Review against phase evidence |
| P08-060 | Transaction ID | Review against phase evidence |
| P08-061 | Successfully stored payment screenshot | Review against phase evidence |
| P08-062 | Valid screenshot ownership | Review against phase evidence |
| P08-063 | Valid file type and size | Review against phase evidence |
| P08-064 | Correct checkout-to-upload association | Review against phase evidence |
| P08-065 | Generate unique order number. | Review against phase evidence |
| P08-066 | Store the payment proof reference. | Review against phase evidence |
| P08-067 | Retain the inventory reservation. | Review against phase evidence |
| P08-068 | Set payment status to Pending Verification. | Review against phase evidence |
| P08-069 | Set order status to Payment Under Review. | Review against phase evidence |
| P08-070 | Send an order acknowledgement email. | Review against phase evidence |
| P08-071 | Generate a secure tracking link. | Review against phase evidence |
| P08-072 | PAYMENT RECOVERY AND EXCEPTION HANDLING | Review against phase evidence |
| P08-073 | Customer loses internet after payment. | Review against phase evidence |
| P08-074 | Screenshot upload fails. | Review against phase evidence |
| P08-075 | Checkout page refreshes. | Review against phase evidence |
| P08-076 | Customer submits duplicate transaction ID. | Review against phase evidence |
| P08-077 | Customer uploads unclear screenshot. | Review against phase evidence |
| P08-078 | Customer transfers incorrect amount. | Review against phase evidence |
| P08-079 | Customer pays after reservation expiry. | Review against phase evidence |
| P08-080 | Customer needs to replace payment proof. | Review against phase evidence |
| P08-081 | Administrator rejects payment. | Review against phase evidence |
| P08-082 | Email service fails. | Review against phase evidence |

## Phase 09
Inspect orders.js, Admin.jsx. Method — Verify, refund, delete and restore tests.

| ID | Scope | Verification status |
|---|---|---|
| P09-001 | ADMIN PAYMENT MANAGEMENT | Review against phase evidence |
| P09-002 | Pending payment queue | Review against phase evidence |
| P09-003 | Payment screenshot viewer | Review against phase evidence |
| P09-004 | Screenshot zoom | Review against phase evidence |
| P09-005 | Transaction reference | Review against phase evidence |
| P09-006 | Expected amount | Review against phase evidence |
| P09-007 | Payment method | Review against phase evidence |
| P09-008 | Customer information | Review against phase evidence |
| P09-009 | Submission date | Review against phase evidence |
| P09-010 | Duplicate reference warnings | Review against phase evidence |
| P09-011 | Previous payment submissions | Review against phase evidence |
| P09-012 | Approve payment | Review against phase evidence |
| P09-013 | Reject payment | Review against phase evidence |
| P09-014 | Request another screenshot | Review against phase evidence |
| P09-015 | Place payment on hold | Review against phase evidence |
| P09-016 | Add notes | Review against phase evidence |
| P09-017 | Record refund | Review against phase evidence |
| P09-018 | Reviewer | Review against phase evidence |
| P09-019 | Review timestamp | Review against phase evidence |
| P09-020 | Decision | Review against phase evidence |
| P09-021 | Reason | Review against phase evidence |
| P09-022 | Previous status | Review against phase evidence |
| P09-023 | Updated status | Review against phase evidence |
| P09-024 | ADMIN ORDER MANAGEMENT AND DELETION | Review against phase evidence |
| P09-025 | Order ID | Review against phase evidence |
| P09-026 | Customer name | Review against phase evidence |
| P09-027 | Order date | Review against phase evidence |
| P09-028 | Contact details | Review against phase evidence |
| P09-029 | Payment method | Review against phase evidence |
| P09-030 | Order amount | Review against phase evidence |
| P09-031 | Payment status | Review against phase evidence |
| P09-032 | Order status | Review against phase evidence |
| P09-033 | Actions | Review against phase evidence |
| P09-034 | View details | Review against phase evidence |
| P09-035 | Update order status | Review against phase evidence |
| P09-036 | Review payment | Review against phase evidence |
| P09-037 | Request corrected proof | Review against phase evidence |
| P09-038 | Print invoice | Review against phase evidence |
| P09-039 | Download invoice | Review against phase evidence |
| P09-040 | Add courier details | Review against phase evidence |
| P09-041 | Add tracking number | Review against phase evidence |
| P09-042 | Dispatch order | Review against phase evidence |
| P09-043 | Cancel order | Review against phase evidence |
| P09-044 | Record refund | Review against phase evidence |
| P09-045 | DELETE ORDER | Review against phase evidence |
| P09-046 | Soft deletion | Review against phase evidence |
| P09-047 | Deleted timestamp | Review against phase evidence |
| P09-048 | Administrator identifier | Review against phase evidence |
| P09-049 | Deletion reason | Review against phase evidence |
| P09-050 | Recycle Bin | Review against phase evidence |
| P09-051 | Restore order | Review against phase evidence |
| P09-052 | Permanent deletion of eligible records | Review against phase evidence |
| P09-053 | REFUNDS | Review against phase evidence |
| P09-054 | Refund requests | Review against phase evidence |
| P09-055 | Review decisions | Review against phase evidence |
| P09-056 | Refund amount | Review against phase evidence |
| P09-057 | Transaction reference | Review against phase evidence |
| P09-058 | Refund history | Review against phase evidence |
| P09-059 | Eligible stock restoration | Review against phase evidence |

## Phase 10
Inspect pages.jsx, auth.js, core.js. Method — Browser account and private link review.

| ID | Scope | Verification status |
|---|---|---|
| P10-001 | CUSTOMER DASHBOARD | Review against phase evidence |
| P10-002 | Dashboard overview | Review against phase evidence |
| P10-003 | Customer profile | Review against phase evidence |
| P10-004 | Edit information | Review against phase evidence |
| P10-005 | Saved addresses | Review against phase evidence |
| P10-006 | Order history | Review against phase evidence |
| P10-007 | Order details | Review against phase evidence |
| P10-008 | Order tracking | Review against phase evidence |
| P10-009 | Custom requests | Review against phase evidence |
| P10-010 | Private reference image access | Review against phase evidence |
| P10-011 | Quotations | Review against phase evidence |
| P10-012 | Quotation revisions | Review against phase evidence |
| P10-013 | Payment history | Review against phase evidence |
| P10-014 | Wishlist | Review against phase evidence |
| P10-015 | Notifications | Review against phase evidence |
| P10-016 | Support requests | Review against phase evidence |
| P10-017 | Cancellation requests | Review against phase evidence |
| P10-018 | Refund requests | Review against phase evidence |
| P10-019 | Password management | Review against phase evidence |
| P10-020 | Logout | Review against phase evidence |
| P10-021 | Payment Under Review | Review against phase evidence |
| P10-022 | Payment Issue | Review against phase evidence |
| P10-023 | Confirmed | Review against phase evidence |
| P10-024 | In Preparation | Review against phase evidence |
| P10-025 | In Production | Review against phase evidence |
| P10-026 | Ready for Dispatch | Review against phase evidence |
| P10-027 | Dispatched | Review against phase evidence |
| P10-028 | Delivered | Review against phase evidence |
| P10-029 | Cancelled | Review against phase evidence |
| P10-030 | Refunded | Review against phase evidence |
| P10-031 | CUSTOMERS | Review against phase evidence |
| P10-032 | Search customers | Review against phase evidence |
| P10-033 | View profiles | Review against phase evidence |
| P10-034 | View purchase history | Review against phase evidence |
| P10-035 | View custom requests | Review against phase evidence |
| P10-036 | Suspend and reactivate accounts | Review against phase evidence |
| P10-037 | Manage complaints | Review against phase evidence |
| P10-038 | REVIEWS | Review against phase evidence |
| P10-039 | Verified purchase reviews | Review against phase evidence |
| P10-040 | Star ratings | Review against phase evidence |
| P10-041 | Written reviews | Review against phase evidence |
| P10-042 | Optional photographs | Review against phase evidence |
| P10-043 | Moderation | Review against phase evidence |
| P10-044 | Administrator replies | Review against phase evidence |
| P10-045 | CUSTOMER SUPPORT | Review against phase evidence |
| P10-046 | Contact form | Review against phase evidence |
| P10-047 | WhatsApp integration | Review against phase evidence |
| P10-048 | Complaint management | Review against phase evidence |
| P10-049 | Damaged product reporting | Review against phase evidence |
| P10-050 | Optional complaint images | Review against phase evidence |
| P10-051 | Support history | Review against phase evidence |
| P10-052 | EMAIL AND NOTIFICATIONS | Review against phase evidence |
| P10-053 | Email verification | Review against phase evidence |
| P10-054 | Password recovery | Review against phase evidence |
| P10-055 | Registration confirmation | Review against phase evidence |
| P10-056 | Order submission | Review against phase evidence |
| P10-057 | Payment approval | Review against phase evidence |
| P10-058 | Payment rejection | Review against phase evidence |
| P10-059 | Replacement screenshot requests | Review against phase evidence |
| P10-060 | Custom requests | Review against phase evidence |
| P10-061 | Quotations | Review against phase evidence |
| P10-062 | Quotation revisions | Review against phase evidence |
| P10-063 | Order confirmation | Review against phase evidence |
| P10-064 | Dispatch | Review against phase evidence |
| P10-065 | Delivery | Review against phase evidence |
| P10-066 | Cancellation | Review against phase evidence |
| P10-067 | Refunds | Review against phase evidence |

## Phase 11
Inspect Admin.jsx, reports.js, store.js. Method — Compare admin records and exports.

| ID | Scope | Verification status |
|---|---|---|
| P11-001 | COMPLETE ADMINISTRATOR DASHBOARD | Review against phase evidence |
| P11-002 | Cherry-red accent colours | Review against phase evidence |
| P11-003 | White content cards | Review against phase evidence |
| P11-004 | Soft neutral background | Review against phase evidence |
| P11-005 | Collapsible sidebar | Review against phase evidence |
| P11-006 | Mobile sidebar | Review against phase evidence |
| P11-007 | Sticky top navigation | Review against phase evidence |
| P11-008 | Global search | Review against phase evidence |
| P11-009 | Notifications | Review against phase evidence |
| P11-010 | Profile dropdown | Review against phase evidence |
| P11-011 | Date filters | Review against phase evidence |
| P11-012 | Breadcrumbs | Review against phase evidence |
| P11-013 | Responsive tables | Review against phase evidence |
| P11-014 | Pagination | Review against phase evidence |
| P11-015 | Confirmation dialogs | Review against phase evidence |
| P11-016 | Loading indicators | Review against phase evidence |
| P11-017 | Empty states | Review against phase evidence |
| P11-018 | 1. Overview | Review against phase evidence |
| P11-019 | 2. Products | Review against phase evidence |
| P11-020 | 3. Categories | Review against phase evidence |
| P11-021 | 4. Inventory | Review against phase evidence |
| P11-022 | 5. Orders | Review against phase evidence |
| P11-023 | 6. Payment Verification | Review against phase evidence |
| P11-024 | 7. Custom Requests | Review against phase evidence |
| P11-025 | 8. Quotations | Review against phase evidence |
| P11-026 | 9. Customers | Review against phase evidence |
| P11-027 | 10. Reviews | Review against phase evidence |
| P11-028 | 11. Coupons | Review against phase evidence |
| P11-029 | 12. Delivery Management | Review against phase evidence |
| P11-030 | 13. Refunds | Review against phase evidence |
| P11-031 | 14. Reports | Review against phase evidence |
| P11-032 | 15. Website Content | Review against phase evidence |
| P11-033 | 16. Notifications | Review against phase evidence |
| P11-034 | 17. Activity Logs | Review against phase evidence |
| P11-035 | 18. Settings | Review against phase evidence |
| P11-036 | Verified revenue | Review against phase evidence |
| P11-037 | Total orders | Review against phase evidence |
| P11-038 | Pending orders | Review against phase evidence |
| P11-039 | Completed orders | Review against phase evidence |
| P11-040 | Cancelled orders | Review against phase evidence |
| P11-041 | Pending payment verification | Review against phase evidence |
| P11-042 | Custom requests | Review against phase evidence |
| P11-043 | Customers | Review against phase evidence |
| P11-044 | Active products | Review against phase evidence |
| P11-045 | Low-stock products | Review against phase evidence |
| P11-046 | Refund totals | Review against phase evidence |
| P11-047 | Daily sales | Review against phase evidence |
| P11-048 | Weekly sales | Review against phase evidence |
| P11-049 | Monthly sales | Review against phase evidence |
| P11-050 | Revenue trends | Review against phase evidence |
| P11-051 | Best sellers | Review against phase evidence |
| P11-052 | Category performance | Review against phase evidence |
| P11-053 | Recent orders | Review against phase evidence |
| P11-054 | Customer growth | Review against phase evidence |
| P11-055 | REPORTS | Review against phase evidence |
| P11-056 | Sales | Review against phase evidence |
| P11-057 | Revenue | Review against phase evidence |
| P11-058 | Payments | Review against phase evidence |
| P11-059 | Refunds | Review against phase evidence |
| P11-060 | Inventory | Review against phase evidence |
| P11-061 | Customers | Review against phase evidence |
| P11-062 | Custom requests | Review against phase evidence |
| P11-063 | Orders | Review against phase evidence |
| P11-064 | Date filters | Review against phase evidence |
| P11-065 | CSV exports | Review against phase evidence |
| P11-066 | Excel exports | Review against phase evidence |
| P11-067 | PDF exports | Review against phase evidence |
| P11-068 | WEBSITE CONTENT MANAGEMENT | Review against phase evidence |
| P11-069 | Logo | Review against phase evidence |
| P11-070 | Hero banners | Review against phase evidence |
| P11-071 | Headings | Review against phase evidence |
| P11-072 | Descriptions | Review against phase evidence |
| P11-073 | Announcement bar | Review against phase evidence |
| P11-074 | Promotional messages | Review against phase evidence |
| P11-075 | Featured products | Review against phase evidence |
| P11-076 | Featured categories | Review against phase evidence |
| P11-077 | About Us | Review against phase evidence |
| P11-078 | Contact details | Review against phase evidence |
| P11-079 | WhatsApp number | Review against phase evidence |
| P11-080 | Social media links | Review against phase evidence |
| P11-081 | FAQs | Review against phase evidence |
| P11-082 | Shipping policy | Review against phase evidence |
| P11-083 | Refund policy | Review against phase evidence |
| P11-084 | Privacy policy | Review against phase evidence |
| P11-085 | Terms and conditions | Review against phase evidence |
| P11-086 | Payment account information | Review against phase evidence |
| P11-087 | Custom order availability | Review against phase evidence |
| P11-088 | Maintenance mode | Review against phase evidence |
| P11-089 | PERFORMANCE, SEO AND ACCESSIBILITY | Review against phase evidence |
| P11-090 | Image optimisation | Review against phase evidence |
| P11-091 | Responsive images | Review against phase evidence |
| P11-092 | Lazy loading | Review against phase evidence |
| P11-093 | Route-based code splitting | Review against phase evidence |
| P11-094 | Query caching | Review against phase evidence |
| P11-095 | Database indexes | Review against phase evidence |
| P11-096 | Pagination | Review against phase evidence |
| P11-097 | Debounced search | Review against phase evidence |
| P11-098 | Efficient API requests | Review against phase evidence |
| P11-099 | Semantic HTML | Review against phase evidence |
| P11-100 | Accessible forms | Review against phase evidence |
| P11-101 | Keyboard navigation | Review against phase evidence |
| P11-102 | Focus management | Review against phase evidence |
| P11-103 | Reduced-motion support | Review against phase evidence |
| P11-104 | Meaningful alternative text | Review against phase evidence |
| P11-105 | Product-specific metadata | Review against phase evidence |
| P11-106 | SEO-friendly URLs | Review against phase evidence |
| P11-107 | Open Graph metadata | Review against phase evidence |
| P11-108 | Product structured data | Review against phase evidence |
| P11-109 | Sitemap | Review against phase evidence |
| P11-110 | Robots.txt | Review against phase evidence |
| P11-111 | Favicon | Review against phase evidence |
| P11-112 | Optimised production builds | Review against phase evidence |

## Phase 12
Inspect tests/, README.md, docs/PROGRESS.md. Method — Reproduce setup, tests and release checks.

| ID | Scope | Verification status |
|---|---|---|
| P12-001 | MANDATORY SOFTWARE TESTING | Review against phase evidence |
| P12-002 | 1. Missing screenshot: | Review against phase evidence |
| P12-003 | 2. Transaction ID without screenshot: | Review against phase evidence |
| P12-004 | 3. Screenshot without transaction ID: | Review against phase evidence |
| P12-005 | 4. Screenshot removed after uploading: | Review against phase evidence |
| P12-006 | 5. Invalid file type: | Review against phase evidence |
| P12-007 | 6. File larger than 5 MB: | Review against phase evidence |
| P12-008 | 7. API request without valid payment screenshot: | Review against phase evidence |
| P12-009 | 8. Valid screenshot and complete checkout information: | Review against phase evidence |
| P12-010 | 9. Repeated submission: | Review against phase evidence |
| P12-011 | 10. Another customer's screenshot: | Review against phase evidence |
| P12-012 | 11. Payment verification: | Review against phase evidence |
| P12-013 | 12. Custom request without reference pictures: | Review against phase evidence |
| P12-014 | 13. Custom request with optional reference pictures: | Review against phase evidence |
| P12-015 | Registration | Review against phase evidence |
| P12-016 | Login | Review against phase evidence |
| P12-017 | Logout | Review against phase evidence |
| P12-018 | Session persistence | Review against phase evidence |
| P12-019 | Forgot password | Review against phase evidence |
| P12-020 | Authorisation | Review against phase evidence |
| P12-021 | Guest checkout | Review against phase evidence |
| P12-022 | Cart persistence | Review against phase evidence |
| P12-023 | Wishlist persistence | Review against phase evidence |
| P12-024 | Product CRUD | Review against phase evidence |
| P12-025 | Category CRUD | Review against phase evidence |
| P12-026 | Order deletion | Review against phase evidence |
| P12-027 | Order restoration | Review against phase evidence |
| P12-028 | Custom quotations | Review against phase evidence |
| P12-029 | Expired quotations | Review against phase evidence |
| P12-030 | Duplicate payment references | Review against phase evidence |
| P12-031 | Inventory concurrency | Review against phase evidence |
| P12-032 | Reservation expiry | Review against phase evidence |
| P12-033 | Incorrect payment amounts | Review against phase evidence |
| P12-034 | Refund calculations | Review against phase evidence |
| P12-035 | Administrative permissions | Review against phase evidence |
| P12-036 | Responsive sidebar | Review against phase evidence |
| P12-037 | Sticky navbar | Review against phase evidence |
| P12-038 | Product descriptions | Review against phase evidence |
| P12-039 | Browser refresh | Review against phase evidence |
| P12-040 | Loading states | Review against phase evidence |
| P12-041 | Empty states | Review against phase evidence |
| P12-042 | Error handling | Review against phase evidence |
| P12-043 | Production builds | Review against phase evidence |
| P12-044 | DELIVERY AND DOCUMENTATION | Review against phase evidence |
| P12-045 | Complete frontend source code | Review against phase evidence |
| P12-046 | Complete backend source code | Review against phase evidence |
| P12-047 | PostgreSQL schema | Review against phase evidence |
| P12-048 | Prisma migrations | Review against phase evidence |
| P12-049 | JavaScript seed scripts | Review against phase evidence |
| P12-050 | Package lock files | Review against phase evidence |
| P12-051 | Environment variable examples | Review against phase evidence |
| P12-052 | Complete README.md | Review against phase evidence |
| P12-053 | Windows PowerShell setup commands | Review against phase evidence |
| P12-054 | Database setup instructions | Review against phase evidence |
| P12-055 | Supabase setup instructions | Review against phase evidence |
| P12-056 | Storage bucket configuration | Review against phase evidence |
| P12-057 | Administrator creation instructions | Review against phase evidence |
| P12-058 | Email configuration | Review against phase evidence |
| P12-059 | API documentation | Review against phase evidence |
| P12-060 | Database relationship documentation | Review against phase evidence |
| P12-061 | Testing documentation | Review against phase evidence |
| P12-062 | Deployment instructions | Review against phase evidence |
| P12-063 | Backup and restoration guide | Review against phase evidence |
| P12-064 | Production readiness checklist | Review against phase evidence |
| P12-065 | npm install | Review against phase evidence |
| P12-066 | npm run dev | Review against phase evidence |
| P12-067 | npm run build | Review against phase evidence |
| P12-068 | npm run start | Review against phase evidence |
| P12-069 | npm run lint | Review against phase evidence |
| P12-070 | npm run test | Review against phase evidence |
| P12-071 | npm run test:e2e | Review against phase evidence |
| P12-072 | npm run db:generate | Review against phase evidence |
| P12-073 | npm run db:migrate | Review against phase evidence |
| P12-074 | npm run db:seed | Review against phase evidence |
| P12-075 | FINAL ACCEPTANCE CRITERIA | Review against phase evidence |
| P12-076 | JavaScript throughout frontend and backend. | Review against phase evidence |
| P12-077 | React.js frontend. | Review against phase evidence |
| P12-078 | Node.js and Express.js backend. | Review against phase evidence |
| P12-079 | PostgreSQL relational database. | Review against phase evidence |
| P12-080 | Functional REST APIs. | Review against phase evidence |
| P12-081 | Secure login and registration. | Review against phase evidence |
| P12-082 | Persistent authenticated sessions. | Review against phase evidence |
| P12-083 | Sticky navigation. | Review against phase evidence |
| P12-084 | Responsive mobile and tablet sidebar. | Review against phase evidence |
| P12-085 | Editable product descriptions. | Review against phase evidence |
| P12-086 | Functional shopping cart. | Review against phase evidence |
| P12-087 | Working checkout. | Review against phase evidence |
| P12-088 | Mandatory payment screenshot. | Review against phase evidence |
| P12-089 | Backend payment proof enforcement. | Review against phase evidence |
| P12-090 | Optional custom product reference pictures. | Review against phase evidence |
| P12-091 | Secure private storage. | Review against phase evidence |
| P12-092 | Administrator payment verification. | Review against phase evidence |
| P12-093 | Administrator order deletion. | Review against phase evidence |
| P12-094 | Order recovery and Recycle Bin. | Review against phase evidence |
| P12-095 | Inventory reservation. | Review against phase evidence |
| P12-096 | Prevention of overselling. | Review against phase evidence |
| P12-097 | Custom quotation management. | Review against phase evidence |
| P12-098 | Customer order tracking. | Review against phase evidence |
| P12-099 | Complete admin dashboard. | Review against phase evidence |
| P12-100 | Complete customer dashboard. | Review against phase evidence |
| P12-101 | Working website content management. | Review against phase evidence |
| P12-102 | Working notifications. | Review against phase evidence |
| P12-103 | Functional reports. | Review against phase evidence |
| P12-104 | Responsive layouts. | Review against phase evidence |
| P12-105 | Successful production build. | Review against phase evidence |
| P12-106 | Tested application workflows. | Review against phase evidence |
| P12-107 | Complete deployment documentation. | Review against phase evidence |