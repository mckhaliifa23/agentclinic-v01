# Phase 2 Requirements: Data Models & Core Pages

## Scope

Phase 2 delivers the foundational data models and core listing/detail pages for the AgentClinic application. This phase establishes the database layer, creates the initial content (agents and ailments), and builds the primary user-facing pages.

**In Scope:**
- SQLite database with migrations
- Agents and Ailments entities with many-to-many relationship
- Seed data for development/testing
- `/agents` list page and `/agents/:id` detail page
- `/ailments` list page
- Relational queries linking agents to ailments
- Vitest tests for database and routes

**Out of Scope:**
- Therapies (Phase 3)
- Appointments (Phase 4)
- Staff dashboard (Phase 5)
- Authentication/authorization
- Email notifications
- Data persistence beyond SQLite (e.g., PostgreSQL)

## Data Models

### Agents Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT | Unique identifier |
| name | TEXT | NOT NULL | Agent's display name |
| model | TEXT | NOT NULL | Underlying AI model (e.g., "GPT-4", "Claude") |
| description | TEXT | | Free-text description of the agent |
| created_at | TEXT | NOT NULL, DEFAULT NOW() | ISO-8601 timestamp |

### Ailments Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT | Unique identifier |
| name | TEXT | NOT NULL, UNIQUE | Ailment name |
| description | TEXT | | Detailed description |
| severity | TEXT | NOT NULL | One of: "mild", "moderate", "severe" |
| created_at | TEXT | NOT NULL, DEFAULT NOW() | ISO-8601 timestamp |

### Agent_Ailments Junction Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| agent_id | INTEGER | NOT NULL, FK → agents(id) | Foreign key to agents |
| ailment_id | INTEGER | NOT NULL, FK → ailments(id) | Foreign key to ailments |
| PRIMARY KEY | | (agent_id, ailment_id) | Composite primary key |

## Technical Decisions

### Database Library
- **Choice:** `better-sqlite3`
- **Rationale:** Synchronous API, TypeScript-friendly, well-maintained, no async complexity for this phase

### Migration Strategy
- **Approach:** Plain SQL files with numeric prefixes (e.g., `001_initial_schema.sql`)
- **Execution:** Custom migration runner that tracks applied migrations in a `_migrations` table
- **Rationale:** Simple, no ORM lock-in, easy to version control

### Seed Data
- **Storage:** SQL files in `db/seeds/` directory
- **Idempotency:** Seeds check for existence before inserting or clear/resert
- **Rationale:** Supports both development (reproducible data) and testing (known state)

### Query Pattern
- **Approach:** Plain SQL with parameterized queries (prepared statements)
- **Abstraction:** Simple query functions returning typed objects
- **Rationale:** Type safety without ORM overhead, explicit SQL is readable

### CSS Framework
- **Choice:** **PicoCSS**
- **Rationale:** Semantic HTML gets styling automatically, no class names needed, built-in responsive design, dark mode support, minimal configuration
- **Integration:** CDN link or npm package, loaded via layout component
- **Customization:** CSS custom properties for theming (AgentClinic brand colors)

## Responsive Design Requirements

Per `specs/mission.md`, all pages must follow responsive-first principles:

| Breakpoint | Width | Layout Behavior |
|------------|-------|-----------------|
| Mobile | < 640px | Single column, stacked content, full-width cards |
| Tablet | 640px - 1024px | 2-column grid where appropriate |
| Desktop | > 1024px | 3-column grid for cards, optimized spacing |

### Page-Specific Layouts

**Agents List:**
- Mobile: 1 column, full-width cards (PicoCSS `<article>` or `<div class="grid">`)
- Tablet: 2 columns, cards with gaps (`<div class="grid">` with responsive columns)
- Desktop: 3 columns, cards with hover effects (PicoCSS card styling)

**Agents Detail:**
- Mobile: Stacked sections (name, info, ailments) using `<article>` with `<header>`, `<section>`, `<footer>`
- Tablet+: 2-column grid layout (`<div class="grid">`) - main info left, ailments right

**Ailments List:**
- All: Semantic `<table>` with PicoCSS responsive table styles
- Mobile: Stacked cards or scrollable table (PicoCSS handles responsive tables)
- Tablet+: `<table>` with semantic `<mark>` tags for severity badges

## Constraints

1. **TypeScript types must be generated or hand-written** for all database queries
2. **No ORM** — use plain SQL
3. **All routes must render inside the shared layout** from Phase 1
4. **Tests must cover happy path and edge cases** (404s, empty results)
5. **Database file location:** `./db/agentclinic.db` (relative to project root)
6. **Migration files must be additive** — no DROP COLUMN in migrations (use new migrations for schema changes)
7. **Use semantic HTML** — PicoCSS styles elements directly, avoid class names where possible
8. **Custom CSS only for PicoCSS overrides** — use CSS custom properties for theming, not for layout

## Context from Previous Phase

Phase 1 established:
- Hono server with `tsx` development workflow
- Shared layout component with header, nav, main, footer
- PicoCSS integration (replacing plain CSS from original plan)
- Vitest testing framework

Phase 2 builds on this foundation by adding persistent data and content pages, using PicoCSS semantic styling throughout.
