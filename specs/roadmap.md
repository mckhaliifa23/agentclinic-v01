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

## Phase 2 — Base Layout
- Server-side JSX layout component (header, nav, main, footer)
- Basic CSS (custom properties, reset, typography)
- Responsive design with media queries for all screen sizes
- All routes render inside the shared layout
- Vitest tests for layout components

## Phase 3 — Agent List
- SQLite database + first migration (`agents` table)
- Seed a handful of fictional agents
- `/agents` page listing all agents
- Vitest tests for database queries and routes

## Phase 4 — Agent Detail
- `/agents/:id` page showing a single agent's profile
- Name, model type, current status, presenting complaints
- Vitest tests for dynamic routes and data fetching

## Phase 5 — Ailments Catalog
- `ailments` table + seed data (e.g., "context-window claustrophobia", "prompt fatigue")
- `/ailments` list page
- Link agents to one or more ailments
- Vitest tests for relational data

## Phase 6 — Therapies Catalog
- `therapies` table + seed data
- `/therapies` list page
- Map ailments → recommended therapies
- Vitest tests for therapy recommendations

## Phase 7 — Appointment Booking
- `appointments` table (agent, therapist, datetime, status)
- Form to book an appointment from an agent's detail page
- Basic validation and confirmation page
- Vitest tests for form validation and booking logic

## Phase 8 — Staff Dashboard
- `/dashboard` with summary counts: agents, open appointments, ailments in-flight
- Simple table views for staff to manage records
- Mary's dashboard is now real
- Vitest tests for dashboard queries and permissions

## Phase 9 — Polish & Accessibility
- Responsive layout for Steve's modern-browser requirement
- Semantic HTML audit
- Keyboard navigation and focus styles
- Vitest tests for responsive components

## Phase 10 — Hardening
- Error pages (404, 500)
- Input sanitization on all forms
- Basic logging middleware
- Vitest tests for error handling and security

---

Later phases (not yet planned): auth, email notifications, therapist profiles, reporting.
