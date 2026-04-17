# Phase 2 Validation Criteria

## Acceptance Criteria

### 1. Database & Migrations

- [ ] Migration runner executes successfully with no errors
- [ ] `agents`, `ailments`, and `agent_ailments` tables exist with correct schema
- [ ] All indexes are created (foreign keys, primary keys)
- [ ] `_migrations` table tracks applied migrations
- [ ] Re-running migrations is idempotent (no duplicate schema errors)
- [ ] Database file is created at `./db/agentclinic.db`

### 2. Seed Data

- [ ] Seed runner executes successfully
- [ ] At least 5 agents are inserted with diverse profiles
- [ ] At least 5 ailments are inserted with varying severity levels
- [ ] Agent-ailment relationships are correctly linked
- [ ] Re-running seeds handles existing data gracefully

### 3. Agents Pages

- [ ] `/agents` route responds with 200 status
- [ ] Agents list displays all seeded agents
- [ ] Each agent card shows: name, model, description
- [ ] `/agents/:id` route responds with 200 for valid IDs, 404 for invalid
- [ ] Agent detail page shows: name, model, description, linked ailments
- [ ] Navigation works between list and detail pages
- [ ] Mobile view: single column, full-width cards
- [ ] Tablet view: 2-column grid
- [ ] Desktop view: 3-column grid with hover effects

### 4. Ailments Pages

- [ ] `/ailments` route responds with 200 status
- [ ] Ailments list displays all seeded ailments
- [ ] Each ailment shows: name, description, severity badge
- [ ] Agent count displays for each ailment (may be 0)
- [ ] Severity badges are visually distinct (mild/moderate/severe)
- [ ] Mobile view: stacked cards
- [ ] Tablet+ view: table or compact list layout

### 5. Relational Links

- [ ] Agent detail page shows all linked ailments
- [ ] Ailment list shows accurate agent counts
- [ ] Many-to-many relationship works bidirectionally
- [ ] NULL/empty relationships handled gracefully (no crashes)

### 6. Tests

- [ ] `npm test` passes with 100% of tests passing
- [ ] Database tests cover all query methods
- [ ] Route tests verify status codes and response structure
- [ ] Edge case tests: invalid IDs, empty results, malformed data
- [ ] Test coverage is meaningful (>80% for new code)

## Done Conditions

A Phase 2 implementation is complete and ready to merge when:

1. **All acceptance criteria above are met**
2. **No console errors** when running the dev server or loading pages
3. **Responsive design works** across mobile, tablet, and desktop viewports
4. **All tests pass** locally (`npm test`)
5. **TypeScript compilation succeeds** with no errors (`tsc --noEmit`)
6. **Code follows project conventions** (established in Phase 1)
7. **Migration and seed scripts** can be run independently and repeatedly

## Manual Testing Checklist

Before marking Phase 2 complete, verify:

```bash
# Run migrations
npm run db:migrate

# Run seeds
npm run db:seed

# Start dev server
npm run dev

# In browser:
# - Visit http://localhost:3000/agents
# - Verify all agents display
# - Click an agent, verify detail page loads
# - Verify linked ailments appear on detail page
# - Visit http://localhost:3000/ailments
# - Verify all ailments display with agent counts
# - Try invalid /agents/99999 - verify 404 page

# In another terminal:
npm test
```

## Non-Goals (Explicitly Not Validated)

- Performance benchmarks (come in later phases)
- Accessibility audit (Phase 6)
- Error pages beyond 404 (Phase 7)
- Input sanitization hardening (Phase 7)
- Production deployment considerations
