
# Learniee — Parent Dashboard with Course Search

An ed-tech platform for parents to discover and book courses for their child.

🔗 **Live Demo:** [https://your-deployment-link.vercel.app](https://your-deployment-link.vercel.app)  
📂 **GitHub Repo:** [https://github.com/your-username/learniee](https://github.com/your-username/learniee)

**Test Account:**
- Email: `test@learniee.com`
- Password: `test123456`

---

## What Was Built

### 1. Authentication
- **Sign up** — create an account with name, email, password, and optional child details (name + grade level)
- **Log in** — email/password login with bcrypt password hashing
- **Stay logged in** — session persisted via an `HttpOnly` JWT cookie (7-day expiry)
- **Protected routes** — Next.js middleware redirects unauthenticated users to `/login`; the API also validates the session on every request
- **Log out** — clears the cookie and redirects to `/login`

### 2. Parent Dashboard
- Sticky navigation bar with the Learniee logo, links, and a user dropdown
- Personalized hero banner (greeting by time of day, child name/grade if set)
- **Parent profile card** showing parent name, email, child details, and member-since date
- Platform stats at a glance (courses, teachers, subjects, grade range)
- Quick subject filter row for one-click browsing

### 3. Course Search
- **Full-text search** across title, subject, description, teacher name, and tags (debounced, 300 ms)
- **Combinable filters**: Grade level, Subject, Price range (min/max), Teacher rating minimum
- **Sorting**: Top Rated (default), Price Low→High, Price High→Low, Rating, Most Popular
- **Pagination** — 9 courses per page with prev/next and numbered page buttons
- **No-results state** with a clear-filters CTA
- **Loading skeleton** while fetching
- **Reset filters** button appears only when filters are active

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Auth | `jose` (JWT signing/verification), `bcryptjs` (password hashing) |
| Storage | JSON file (`data/db.json`) |

---

## Data Storage

Storage uses a plain JSON file at `data/db.json`. It has two collections: `users` and `courses`.

### Example course row

```json
{
  "id": "c7",
  "title": "Python Programming for Beginners",
  "subject": "Computer Science",
  "grade": "Grade 7",
  "gradeNum": 7,
  "price": 59,
  "teacherName": "Mr. Arjun Nair",
  "teacherRating": 4.8,
  "teacherReviews": 321,
  "description": "Learn Python from scratch — variables, loops, functions, and simple projects. By week 6 students build a fully working text-based game.",
  "tags": ["python", "programming", "loops", "functions"],
  "thumbnail": "🐍",
  "duration": "10 weeks",
  "sessionsPerWeek": 2,
  "level": "Beginner",
  "enrolled": 517
}
```

### Example user row (after signup)

```json
{
  "id": "uuid-here",
  "name": "Priya Mehta",
  "email": "priya@example.com",
  "passwordHash": "$2a$12$...",
  "childName": "Aryan",
  "childGrade": "Grade 5",
  "avatarInitials": "PM",
  "createdAt": "2026-08-18T10:30:00.000Z"
}
```

> Passwords are hashed with bcrypt (12 salt rounds). The raw password is never stored.

---

## Getting Started

```bash
npm install
npm run dev
# Open http://localhost:3000
```

The database is pre-seeded with 25 courses at `data/db.json`. No additional setup is needed.

---

## Project Structure

```
app/
  api/
    auth/        login, logout, me, signup routes
    courses/     course search API with filtering + pagination
  dashboard/     protected parent dashboard
  login/         login page
  signup/        signup page
  layout.tsx     root layout with AuthProvider
  page.tsx       root redirect (→ dashboard or → login)
components/
  CourseCard.tsx        individual course card UI
  CourseSearch.tsx      full search UI with filters, sort, pagination
contexts/
  AuthContext.tsx       React context for auth state (login/signup/logout)
lib/
  auth.ts        JWT helpers (sign, verify, cookie helpers)
  db.ts          JSON file read/write helpers + query functions
data/
  db.json        JSON database (users + courses)
middleware.ts    route protection
```

---

## Assumptions Made

1. **"Book" is out of scope** — the Enroll button is present on each card as a placeholder; actual booking flow would require a `bookings` collection and a checkout step.
2. **Single child per account** — the brief mentioned "their child" (singular), so each parent account stores one child's details. Multi-child support would be a straightforward extension.
3. **JSON file storage** — `better-sqlite3` requires native build tools (MSVC on Windows) which weren't available in the dev environment, so a JSON file was used instead, which the brief explicitly permits.
4. **No email verification** — a real product would send a confirmation email; skipped here as it requires an SMTP service.
5. **"Load more" vs pagination** — chose pagination (numbered pages) over "load more" as it gives users better positional awareness and is more accessible; both are mentioned as acceptable in the brief.

---

## What I'd Improve Next

- **Real database** — replace the JSON file with SQLite (via `better-sqlite3`) or PostgreSQL for concurrent write safety
- **Course detail pages** — individual pages with curriculum breakdown, teacher bio, sample lesson
- **Booking & cart** — let parents enroll and checkout (Stripe integration)
- **Email verification + password reset** — standard production auth hygiene
- **Child profiles** — support multiple children per account with separate learning histories
- **Search performance** — add a proper search index (Meilisearch or Typesense) for larger course catalogs
- **Recommendations** — surface courses based on child's grade and past views
- **Tests** — add Vitest unit tests for the DB helpers and auth utilities, plus Playwright E2E for the auth flow
