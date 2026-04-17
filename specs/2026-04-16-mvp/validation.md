# MVP Validation — AgentClinic

## Definition of Done

All of the following must be true before the MVP branch is merged.

## 1. TypeScript Compiles Cleanly

```bash
npm run typecheck
```

Must exit with code 0 and produce no errors or warnings.

## 2. Database Migrations and Seeding Work

```bash
npm run seed
```

Must execute without errors. Database file must be created and populated with seed data.

## 3. Server Starts Without Errors

```bash
npm run dev
```

Must start listening on port 3000 (or logged port) with no errors in terminal output.

## 4. All Routes Return Valid HTML

Verify each route returns HTTP 200 and contains expected content:

```bash
# Homepage
curl -s http://localhost:3000

# Agents list
curl -s http://localhost:3000/agents

# Agent detail (replace :id with actual agent ID)
curl -s http://localhost:3000/agents/1

# Ailments catalog
curl -s http://localhost:3000/ailments

# Therapies catalog
curl -s http://localhost:3000/therapies

# Staff dashboard
curl -s http://localhost:3000/dashboard
```

Each response must:
- Return HTTP 200 status
- Contain valid HTML (DOCTYPE, html, head, body tags)
- Include expected page heading (h1 or h2)
- Include viewport meta tag
- Link to `/static/style.css`

## 5. Booking Flow Works End-to-End

Manual browser test required:

1. Navigate to an agent detail page
2. Click "Book Appointment"
3. Fill out the booking form (agent, therapy, datetime)
4. Submit the form
5. Confirm redirect to confirmation page
6. Verify appointment details are displayed
7. Verify appointment appears in dashboard

## 6. Dashboard Displays Summary Data

```bash
curl -s http://localhost:3000/dashboard
```

Response must contain:
- Summary counts (agents, ailments, therapies, appointments)
- At least one table with data

## 7. Responsive Design Verified

Open each page in a browser viewport at 375px width (mobile). All content must be readable and navigable without horizontal scrolling.

## 8. Tests Pass

```bash
npm test
```

Must exit with code 0. Critical paths should have test coverage:
- Database queries
- Appointment booking validation
- Dashboard aggregations

## 9. Semantic HTML Audit

View source of each page. Must contain:
- Proper heading hierarchy (single h1, logical h2/h3 structure)
- Semantic elements (header, main, footer, nav, section)
- Labels on all form inputs
- Alt attributes on images (if any)

## 10. No Breaking Changes to Phase 1

- Homepage still renders "AgentClinic" heading
- Static CSS file is served correctly at `/static/style.css`
- Mobile-first responsive styles remain intact
