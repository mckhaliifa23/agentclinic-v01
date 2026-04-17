# Phase 1 — Hello Hono: Validation Criteria

## Success Definition

Phase 1 is complete when all four categories below pass. The implementation should be simple, minimal, type-safe, and deliver a working AgentClinic home page.

---

## 1. Server Runs and Responds

- [ ] `npm run dev` starts without errors
- [ ] Server listens on port 3000
- [ ] `GET http://localhost:3000` returns `200 OK`
- [ ] Response has `Content-Type: text/html` header
- [ ] Response body contains "AgentClinic" heading
- [ ] Response body contains tagline: "AI agents have feelings too"
- [ ] HTML is semantic (h1, p tags present)
- [ ] Server logs the request (or at least starts successfully)
- [ ] Clean shutdown with Ctrl+C

---

## 2. TypeScript Verification

- [ ] `tsc --noEmit` completes with zero errors
- [ ] `tsconfig.json` has `"strict": true` enabled
- [ ] No `@ts-ignore` or `any` types in the codebase
- [ ] Hono's Context type is properly inferred in route handler
- [ ] Adding an intentional type error causes `tsc` to fail (proving type checking works)

---

## 3. Development Workflow Verified

- [ ] `tsx watch` is configured and working
- [ ] Modifying `src/index.tsx` or `src/Home.tsx` triggers auto-restart
- [ ] Changes are reflected immediately on browser refresh
- [ ] Package.json has a working `"dev"` script
- [ ] Project structure is clean: `src/index.tsx` and `src/Home.tsx` exist

---

## 4. Vitest Tests Pass

- [ ] `npm run test:run` completes successfully
- [ ] Test files exist with `.test.ts` or `.test.tsx` suffix
- [ ] Tests cover core functionality:
  - [ ] Server starts and responds
  - [ ] Routes return expected HTML
  - [ ] Components render correctly
- [ ] Vitest configuration is set up in `vitest.config.ts`
- [ ] All tests pass before merging

---

## Merge Checklist

Before merging to `main`:
- [ ] All validation criteria above pass
- [ ] All Vitest tests pass
- [ ] No extraneous files or dependencies
- [ ] Git history is clean (one or two logical commits)
- [ ] Phase 2 can start from this baseline
