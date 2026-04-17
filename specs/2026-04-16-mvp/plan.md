# MVP Plan — AgentClinic

This plan aggregates Phases 2-5 into a single, shippable MVP.

## Group 1 — Database Foundation

1. Create SQLite database initialization in `src/db/index.ts`
2. Write migration for `agents` table (id, name, model_type, status, created_at)
3. Write migration for `ailments` table (id, name, description)
4. Write migration for `agent_ailments` join table (agent_id, ailment_id)
5. Write migration for `therapies` table (id, name, description)
6. Write migration for `ailment_therapies` join table (ailment_id, therapy_id)
7. Write migration for `appointments` table (id, agent_id, therapy_id, scheduled_at, status, created_at)
8. Create seed data files for agents (5-10 fictional agents)
9. Create seed data files for ailments (context-window claustrophobia, prompt fatigue, etc.)
10. Create seed data files for therapies (CBT, Context Window Expansion, etc.)
11. Write `npm run seed` script to populate database

## Group 2 — Shared Layout & Routing

12. Verify `src/components/Layout.tsx` includes Header, Main, Footer
13. Add navigation links in Header: Home, Agents, Ailments, Therapies, Dashboard
14. Create `src/routes/agents.ts` route module
15. Create `src/routes/ailments.ts` route module
16. Create `src/routes/therapies.ts` route module
17. Create `src/routes/dashboard.ts` route module
18. Register all routes in `src/index.tsx`

## Group 3 — Agents Pages

19. Create `src/pages/AgentsList.tsx` page component
20. Query all agents from database and render as list/grid
21. Each agent links to detail page `/agents/:id`
22. Create `src/components/AgentDetail.tsx` page component
23. Query single agent by ID with associated ailments
24. Render agent profile: name, model, status, ailments list
25. Add "Book Appointment" button/link (links to appointments)

## Group 4 — Ailments Pages

26. Create `src/components/AilmentsList.tsx` page component
27. Query all ailments from database
28. Render ailments catalog with descriptions
29. Each ailment links to associated therapies (when therapies exist)

## Group 5 — Therapies Pages

30. Create `src/components/TherapiesList.tsx` page component
31. Query all therapies from database
32. Render therapies catalog with descriptions
33. Show which ailments each therapy treats

## Group 6 — Appointment Booking

34. Create booking form component `src/components/BookingForm.tsx`
35. Form POSTs to `/appointments` (server action or route handler)
36. Form fields: agent (select), therapy (select), scheduled_at (datetime input)
37. Server-side validation: required fields, future datetime
38. On success: insert appointment, redirect to confirmation page
39. Create `src/pages/BookingConfirmation.tsx` showing appointment details
40. Update agent detail pages to link to booking form pre-filled with agent

## Group 7 — Staff Dashboard

41. Create `src/pages/Dashboard.tsx` page component
42. Query summary counts: total agents, total ailments, total therapies, upcoming appointments
43. Render summary cards at top of dashboard
44. Render "Recent Appointments" table (date, agent, therapy, status)
45. Render "All Agents" table with basic info

## Group 8 — CSS & Polish

46. Ensure all pages use mobile-first responsive styles
47. Add CSS for tables (responsive wrapper, border collapse, striped rows)
48. Add CSS for forms (labels, inputs, buttons, error states)
49. Add CSS for cards/dashboard widgets
50. Verify semantic HTML throughout (headings, landmarks, lists)

## Group 9 — Testing

51. Write tests for database queries (agents, ailments, therapies, appointments)
52. Write tests for appointment booking validation
53. Write tests for dashboard aggregation queries
54. Ensure `npm test` passes with coverage on critical paths

## Group 10 — Verify

55. Run `npm run typecheck` — must exit 0
56. Run `npm run seed` — must populate database without errors
57. Run `npm run dev` — server starts successfully
58. Manual smoke test: visit each route, verify content renders
59. Test booking flow end-to-end (form submit → confirmation)
60. Run `npm test` — all tests pass
