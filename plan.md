# EventHub – Week 2 Project Plan (`plan.md`)

## 1. Project Overview & Track Adaptation
- **Project Name**: EventHub – College Event Booking Platform
- **Track**: Adapted from **Flow 1 (E-commerce)** in the college FE+FSD Student Guidance Document.
- **Domain**: College events only — **technical events, workshops, seminars, cultural events, and sports events**.
- **Target Users**: College students (`USER`) and administrators (`ADMIN`).
- **Tech Stack**: React, Vite, Tailwind CSS, Express, Prisma, SQLite, Zod, bcrypt, JWT (httpOnly cookies), shadcn/ui, React Router, Vitest + Supertest *(added week by week following the guide)*.

### Adaptation Map (Flow 1 → EventHub)
| Flow 1 Concept | EventHub Equivalent |
| :--- | :--- |
| Product | College Event (`Event`) |
| Stock | Available Seats (`seatsAvailable`) |
| Order / OrderItem | Booking (`Booking`) / BookingItem (`BookingItem`) |
| Price snapshot (`priceAtPurchase`) | `priceAtBooking` |
| Buyer / Admin | Student (`USER`) / Administrator (`ADMIN`) |
| `/products`, `/api/products`, `/api/orders` | `/events`, `/api/events`, `/api/bookings` |

---

## 2. Pages List & UI Types

| Page | Route | UI Type | Who Uses It | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Home** | `/` | Landing | Everyone | Hero banner and featured college events |
| **Event List** | `/events` | Listing | Everyone | Browse, search, filter by category, sort, and paginate events |
| **Event Detail** | `/events/:id` | Detail | Everyone | Full event details (date, venue, category, seats left, ticket price) and Add to Cart |
| **Cart** | `/cart` | Listing / Summary | Logged-in student | Review selected event tickets, change quantities, remove items, view total |
| **Checkout** | `/checkout` | Form (3-step) | Logged-in student | Step 1: Attendee Details → Step 2: Mock Payment → Step 3: Review & Confirm |
| **Booking History** | `/bookings` | Listing | Logged-in student | View past bookings, booked events, ticket quantities, totals, and status |
| **Login / Register** | `/login` | Form | Everyone | Register a student account or log in with email and password |
| **Manage Events** | `/admin/events` | Dashboard / Form | Admin only | Create, edit, and delete college events *(protected by admin role in Week 10)* |
| **Not Found** | `*` | Status / Empty | Everyone | Friendly 404 page with a link back to Home |

---

## 3. Wireframe Guides (Sketch These 3 on Paper or Free Figma)

### A. Event List (`/events`)
- **Top Navbar**: EventHub logo, links (`Home`, `Events`, `Cart` with count badge, `Bookings`, `Login` or User name + `Logout`), API status badge.
- **Filter Bar**: Search input, Category select (`All`, `Technical`, `Workshop`, `Seminar`, `Cultural`, `Sports`), Sort select (`Newest`, `Price Low–High`, `Price High–Low`).
- **Event Grid** (responsive: 1 column mobile, 2 tablet, 4 desktop): EventCard showing poster/image, title, category badge, date, venue, ticket price, seats left, **View Details** and **Add to Cart** buttons.
- **Bottom Pagination**: Previous / Page indicator / Next buttons.

### B. Event Detail (`/events/:id`)
- Back link to `/events`.
- **Left Column**: Event banner image.
- **Right Column**: Event title, category badge, date & time, campus venue, description, ticket price (`Free` if `0`), remaining seats, quantity selector, and **Add to Cart** button (disabled if `seatsAvailable === 0`).

### C. Checkout (`/checkout`)
- **Progress Steps**: `1. Attendee Details` → `2. Payment (mock form only — never real card data)` → `3. Review & Confirm`.
- **Left Column**: Current step form or final review summary.
- **Right Column**: **Booking Summary Card** showing selected events, ticket counts, subtotal, tax/fee (5% per Flow 1), total, and **Confirm Booking** button.

---

## 4. Database ERD (5 MVP Tables — Mermaid)

Wishlist/Saved Events and Reviews are intentionally excluded from MVP (they are Stretch features).

```mermaid
erDiagram
    User ||--o{ CartItem : "has"
    Event ||--o{ CartItem : "added_to"
    User ||--o{ Booking : "places"
    Booking ||--|{ BookingItem : "contains"
    Event ||--o{ BookingItem : "booked_in"

    User {
        int id PK
        string name
        string email UK
        string passwordHash
        string role
        datetime createdAt
    }

    Event {
        int id PK
        string title
        string slug UK
        string description
        int price
        int seatsAvailable
        string category
        string venue
        datetime eventDate
        string imageUrl
        datetime createdAt
    }

    CartItem {
        int id PK
        int userId FK
        int eventId FK
        int quantity
    }

    Booking {
        int id PK
        int userId FK
        int total
        string status
        string attendeeDetails
        datetime createdAt
    }

    BookingItem {
        int id PK
        int bookingId FK
        int eventId FK
        int quantity
        int priceAtBooking
    }
```

### Key Relationship & Schema Notes
- **One-to-many links**:
  - One `User` → many `CartItem`s
  - One `User` → many `Booking`s
  - One `Booking` → many `BookingItem`s
  - One `Event` → many `CartItem`s and many `BookingItem`s
- **Unique constraint on `CartItem`**: `(userId, eventId)` prevents duplicate rows for the same student and event; adding again increases `quantity`.
- **Integer prices**: `price`, `total`, and `priceAtBooking` are stored as integers (`0` for free events) to avoid floating-point rounding bugs.
- **Price snapshot**: `priceAtBooking` saves the exact ticket price at checkout so future price edits by an admin do not alter past bookings.
- **User roles**: `role` defaults to `'USER'` (student). Only `'ADMIN'` can create, update, or delete events.

---

## 5. API Endpoint Table

| Area | Method | Path | Login Needed | Request Body / Query | Success Response | Error Codes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Health | `GET` | `/api/health` | No | — | `200 { ok: true }` *(Week 6 adds `db: "connected"`)* | `500` |
| Auth | `POST` | `/api/auth/register` | No | `{ name, email, password }` | `201 { user }` *(sets httpOnly JWT cookie; no `passwordHash`)* | `400`, `409` |
| Auth | `POST` | `/api/auth/login` | No | `{ email, password }` | `200 { user }` *(sets httpOnly JWT cookie)* | `400`, `401` |
| Auth | `POST` | `/api/auth/logout` | No | — | `200 { ok: true }` *(clears cookie)* | — |
| Auth | `GET` | `/api/auth/me` | Yes | — | `200 { user }` | `401` |
| Events | `GET` | `/api/events` | No | `?q=&category=&sort=&page=&limit=` | `200 { items, total, page, pages }` *(Week 3–6 starts as array)* | `400` |
| Events | `GET` | `/api/events/:id` | No | — | `200 { event }` | `404` |
| Events | `POST` | `/api/events` | Admin | `{ title, description, price, seatsAvailable, category, venue, eventDate, imageUrl }` | `201 { event }` | `400`, `401`, `403` |
| Events | `PATCH` | `/api/events/:id` | Admin | Partial event fields | `200 { event }` | `400`, `401`, `403`, `404` |
| Events | `DELETE` | `/api/events/:id` | Admin | — | `204 No Content` | `401`, `403`, `404` |
| Cart | `GET` | `/api/cart` | Yes | — | `200 { items }` *(includes event info)* | `401` |
| Cart | `POST` | `/api/cart` | Yes | `{ eventId, quantity }` | `201 { item }` *(never exceeds `seatsAvailable`)* | `400`, `401`, `404`, `409` |
| Cart | `PATCH` | `/api/cart/:eventId` | Yes | `{ quantity }` (`>= 1`) | `200 { item }` | `400`, `401`, `404`, `409` |
| Cart | `DELETE` | `/api/cart/:eventId` | Yes | — | `204 No Content` | `401`, `404` |
| Bookings | `POST` | `/api/bookings` | Yes | `{ attendeeDetails }` *(reads student's DB cart inside `prisma.$transaction`)* | `201 { booking }` *(decrements seats, clears cart)* | `400`, `401`, `409` |
| Bookings | `GET` | `/api/bookings` | Yes | — | `200 { bookings }` *(logged-in student's own bookings + items)* | `401` |

---

## 6. Key Planning Decisions & Safeguards
- **Preventing negative seats (overselling)**: `POST /api/bookings` runs inside `prisma.$transaction` — it reads the cart, verifies `seatsAvailable >= quantity` for every event, creates `Booking` + `BookingItem` rows, decrements `seatsAvailable`, and clears the cart. If any event runs out of seats, the transaction rolls back and returns `409 Conflict`.
- **Price changes after booking**: `BookingItem.priceAtBooking` stores a snapshot of the event's ticket price at the moment of checkout.
- **Cart ownership**: Cart is database-backed and requires login (`USER`). Guest carts are excluded from MVP to keep the 15-week scope focused.
- **Free and paid events**: `price` allows `0` (free college events) or positive integers; checkout still uses a mock payment step (never real card data).
- **Security**: Passwords are stored only as bcrypt hashes (`passwordHash` is never returned in API responses). JWT is stored in an `httpOnly` cookie. All mutations validate inputs with Zod and enforce `requireAuth` / `requireAdmin` middleware. Secrets stay in `.env` (never committed).

---

## 7. MVP vs. Stretch Scope

### MVP (Required)
- Browse college events with server-side search, category filter, sort, and pagination
- Event detail page
- Register, login, and logout with bcrypt and httpOnly JWT cookies
- Admin-only event management (create, edit, delete with Zod validation)
- Database-backed ticket cart per logged-in student
- 3-step checkout using an atomic Prisma transaction
- Booking history with price snapshots
- Automated Vitest + Supertest integration tests
- Complete `README.md`

### Stretch (Optional — Only After Weeks 1–12 Are Completed)
- Saved / Wishlist events
- Event reviews and ratings
- Multer event poster image upload
- 3D venue viewer
- `/api/stats` admin analytics endpoint
- Free cloud deployment (Vercel, Render, Neon or Supabase Postgres)

---

## 8. 15-Week Build Order (Aligned with Flow 1)
1. **Week 1** — Setup, monorepo (`client/`, `server/`), `GET /api/health`, `.gitignore`, `.env.example`, `AGENTS.md`, `project-brief.md`, `API Connected` badge.
2. **Week 2** — Planning: pages list, wireframes, 5-table Mermaid ERD, API table, MVP vs. Stretch saved as `plan.md`.
3. **Week 3** — React components (`Navbar`, `Footer`, `Layout`, `EventCard`), Tailwind CSS, responsive grid, temporary `GET /api/events`.
4. **Week 4** — shadcn/ui + MCP, `useEffect` fetch with loading/error states, client-side search & category filter, Quick View dialog.
5. **Week 5** — React Router (`/`, `/events`, `/events/:id`, `/cart`, `/login`, `*`), `GET /api/events/:id`, Login/Register form validation. *(Gate 1: FE-Lite Freeze — tag `v1-frontend`)*
6. **Week 6** — Prisma + SQLite setup, `Event` model & migration, `seed.js` (12+ college events), live DB routes, DB health check (`API & DB Connected`).
7. **Week 7** — Server-side search (`?q=`), category filter, sort, and pagination with debounced frontend queries.
8. **Week 8** — Zod validation, `POST`/`PATCH`/`DELETE /api/events`, `/admin/events` UI, delete confirmation dialog, `feedback.md`. *(Gate 2: Mid-Term)*
9. **Week 9** — `User` model, bcrypt password hashing, httpOnly JWT cookies, `AuthContext`, `ProtectedRoute`.
10. **Week 10** — `requireAuth` & `requireAdmin` middleware, `CartItem`, `Booking`, and `BookingItem` relations, role-based UI.
11. **Week 11** — Core Feature I: Database-backed ticket cart end-to-end (`GET`/`POST`/`PATCH`/`DELETE /api/cart`), cart badge, toast notifications.
12. **Week 12** — Core Feature II: 3-step checkout with `prisma.$transaction`, seat decrement, `409` on insufficient seats, booking confirmation & history. *(Gate 3: MVP Freeze — tag `v2-mvp`)*
13. **Week 13** — Hardening & UX polish: global error handler, JSON 404, `helmet`, strict CORS, rate limiting, `ErrorBoundary`, skeletons, dark/light mode, Lighthouse audit, DB indexes.
14. **Week 14** — Vitest + Supertest integration tests (separate `.env.test` DB), security audit, `checklist.md`, `README.md` (optional free cloud deployment). *(Gate 4: Release Candidate)*
15. **Week 15** — Fresh-clone test, 3-minute demo video, 5 slides, live demo & viva preparation.
