# Roadmap

Phases are intentionally small — each one is a shippable slice of work, independently reviewable and testable.

---

## Phase 1 — Hello Hono ✅
- Install and configure Hono with `tsx` dev server
- Single `/` route returning "AgentClinic is open for business"
- Confirm TypeScript types work end-to-end
- Server-side JSX layout component (header, nav, main, footer)
- Basic CSS (custom properties, reset, typography)
- Responsive CSS with mobile-first approach
- All routes render inside the shared layout
- Vitest tests covering core functionality

## Phase 2 — Data Models & Core Pages
- SQLite database + migrations (`agents`, `ailments` tables)
- Seed data for agents and ailments
- `/agents` page listing all agents
- `/agents/:id` page showing individual agent profiles
- `/ailments` list page
- Link agents to one or more ailments
- Responsive design for all new pages
- Vitest tests for database queries, routes, and relational data

## Phase 3 — Therapies Catalog
- `therapies` table + seed data
- `/therapies` list page
- Map ailments → recommended therapies
- Link agents to therapies via ailments
- Vitest tests for therapy recommendations

## Phase 4 — Appointment Booking
- `appointments` table (agent, therapist, datetime, status)
- Form to book an appointment from an agent's detail page
- Basic validation and confirmation page
- Vitest tests for form validation and booking logic

## Phase 5 — Staff Dashboard
- `/dashboard` with summary counts: agents, open appointments, ailments in-flight
- Simple table views for staff to manage records
- Mary's dashboard is now real
- Vitest tests for dashboard queries and permissions

## Phase 6 — Polish & Accessibility
- Enhanced responsive layout for all pages
- Semantic HTML audit
- Keyboard navigation and focus styles
- Vitest tests for accessibility features

## Phase 7 — Hardening
- Error pages (404, 500)
- Input sanitization on all forms
- Basic logging middleware
- Vitest tests for error handling and security

---

Later phases (not yet planned): auth, email notifications, therapist profiles, reporting.
