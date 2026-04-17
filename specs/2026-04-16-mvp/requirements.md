# MVP Requirements — AgentClinic

## Scope

Build the minimum viable product for AgentClinic, a full-service wellness platform for AI agents. The MVP encompasses Phases 2-5 of the roadmap: a complete agent-therapist matching system with appointment booking and staff management.

**Included features:**
- **Agents & Ailments** (Phase 2): Database-backed agents list, individual agent profiles, ailments catalog with seed data
- **Therapies Catalog** (Phase 3): Therapies listing with ailment-to-therapy mappings
- **Appointment Booking** (Phase 4): Booking form and confirmation workflow
- **Staff Dashboard** (Phase 5): Administrative overview with summary counts and management tables

## Out of Scope

- No user authentication (public access to all pages)
- No client-side routing (each page is a full server render)
- No admin UI for managing records (seed data only)
- No email notifications
- No therapist profiles or scheduling
- No reporting or analytics

## Decisions

### Single-page navigation only
All navigation is via anchor links between server-rendered pages. Each page load is a full HTTP request. No client-side JavaScript routing or state management.

### Mock data is sufficient for MVP
Seed data provides initial content. No admin interface is needed to create/edit agents, ailments, therapies, or appointments. Database management happens via direct SQL or migration scripts.

### Mobile-first responsive design is required
Every page must follow the mobile-first pattern established in Phase 1:
- Base styles target small screens
- `min-width` media queries progressively enhance for larger viewports
- CSS custom properties hold spacing, color, and sizing tokens
- Viewport meta tag present in layout

### No authentication barrier
All pages are publicly accessible. No login, sessions, or permission checks. This simplifies the MVP and allows immediate testing of all features.

## Context

This MVP represents the complete "happy path" for AgentClinic's core value proposition: a distressed agent arrives, browses therapists and therapies, and books an appointment. Staff can monitor activity via the dashboard.

The application remains a server-side TypeScript application using Hono. All rendering happens on the server; the browser receives plain HTML with inline or linked CSS.

SQLite with `better-sqlite3` provides persistent storage. Migrations are plain SQL files. Tests use Vitest and cover critical paths.

## Stakeholder Notes

- **Mary** (staff) needs the dashboard to see what's happening — summary counts and tables are essential
- **Steve** (frontend) requires responsive design that works well on mobile and desktop
- **Students** (course attendees) see a realistic, self-contained project demonstrating spec-driven development
