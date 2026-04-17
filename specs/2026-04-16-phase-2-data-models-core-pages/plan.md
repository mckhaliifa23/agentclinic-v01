# Phase 2 Implementation Plan: Data Models & Core Pages

## 0. PicoCSS Setup

- Install PicoCSS via npm or add CDN link to layout
- Configure PicoCSS theme using CSS custom properties (AgentClinic brand colors)
- Update shared layout component to include PicoCSS stylesheet
- Add minimal custom CSS for PicoCSS overrides (if needed)

## 1. Database & Migrations

- Set up `better-sqlite3` dependency
- Create database initialization module with singleton pattern
- Design and implement `agents` table schema (id, name, model, description, created_at)
- Design and implement `ailments` table schema (id, name, description, severity, created_at)
- Create `agent_ailments` junction table for many-to-many relationship
- Write migration script to create all tables with proper indexes
- Add migration runner that can be invoked from CLI

## 2. Seed Data

- Create seed data directory structure
- Write seed SQL for agents (5-10 diverse agent profiles)
- Write seed SQL for ailments (common issues like "hallucination anxiety", "context-window claustrophobia")
- Write seed SQL for agent-ailment relationships
- Implement seed data runner with idempotency (clear and reseed or skip if exists)

## 3. Agents Pages

- Create `/agents` route with list view
- Build AgentList component using PicoCSS `<article>` elements and `<div class="grid">` for responsive layout
- Create `/agents/:id` route for individual agent profiles
- Build AgentDetail component with semantic HTML (`<article>`, `<header>`, `<section>`, `<footer>`)
- Include agent's associated ailments on detail page using PicoCSS card styling
- Add navigation between list and detail views using PicoCSS `<nav>` and `<a>` elements
- Implement responsive layouts (mobile: stacked, tablet: 2-col, desktop: 3-col grid using PicoCSS grid)

## 4. Ailments Pages

- Create `/ailments` route with list view
- Build AilmentList component using PicoCSS `<table>` for tabular data
- Display ailment severity levels with PicoCSS `<mark>` tags or `<kbd>` elements for visual badges
- Show count of affected agents for each ailment
- Implement responsive table layout using PicoCSS built-in responsive table behaviors

## 5. Relational Links

- Update database module to support JOIN queries
- Add query methods for agent-ailment relationships
- Update AgentDetail to fetch and display linked ailments
- Update AilmentList to show agent counts via subquery or JOIN
- Add proper null handling for agents/ailments without relationships

## 6. Tests

- Write database integration tests for all query methods
- Test migration runner (creates tables, indexes, handles re-runs)
- Test seed data insertion and relationships
- Test `/agents` route returns correct data structure
- Test `/agents/:id` route with valid and invalid IDs
- Test `/ailments` route with agent counts
- Test responsive behavior via viewport/size assertions
- Ensure test coverage for edge cases (empty results, 404s)

## Dependencies

- Task group 0 should be completed first (enables PicoCSS for all page work)
- Task groups 3, 4, 5 depend on completion of groups 0, 1, 2
- Task group 6 can proceed in parallel after 0, 1, 2 complete
