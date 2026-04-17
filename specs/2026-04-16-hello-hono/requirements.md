# Phase 1 — Hello Hono: Requirements

## Context

AgentClinic needs a web server framework. Per our tech stack decision, we're using **Hono** — a lightweight, TypeScript-first framework that runs on Node.js and provides excellent developer experience.

This phase establishes the foundation: installing Hono, configuring it for development with `tsx`, creating a minimal home page with JSX layout components, setting up Vitest for testing, and verifying that our TypeScript toolchain works end-to-end.

## Scope

**In scope:**
- Install Hono and `tsx` as dependencies
- Configure `tsx` for development (run TypeScript directly without build step)
- Set up Vitest for testing
- Create JSX layout components (Header, Main, Footer, Layout)
- Create a `/` route with an AgentClinic home page:
  - HTML response with proper Content-Type header
  - Heading: "AgentClinic"
  - Tagline: "AI agents have feelings too"
  - Semantic HTML structure using JSX
  - CSS with custom properties
- Verify TypeScript compilation works (`tsc --noEmit` passes)
- Confirm the server responds correctly when started
- Write Vitest tests for core functionality

**Out of scope:**
- Database setup (Phase 3)
- Production deployment configuration
- Complex UI interactions

## Decisions

| Decision | Rationale |
|---|---|
| Use `tsx` for development | Eliminates build step during development; faster feedback loop |
| Use Hono JSX | TypeScript-first, no React overhead, components as functions |
| Separate layout components | Clear separation of concerns, easier to test and maintain |
| Vitest for testing | Fast, TypeScript-native, works seamlessly with the stack |
| CSS with custom properties | No build step, modern browser support, Steve gets attractive results |

## Technical Context

- Entry point will be `src/index.tsx`
- Home page component in `src/Home.tsx`
- Layout components in `src/components/`
- Test files with `.test.ts` or `.test.tsx` suffix
- Development command: `npm run dev`
- Test command: `npm run test:run`
- Port: default to 3000 (can be made configurable later)
- TypeScript strict mode enabled
- JSX configured for Hono runtime

## Dependencies

```json
{
  "dependencies": {
    "hono": "^4.x",
    "@hono/node-server": "^1.x"
  },
  "devDependencies": {
    "tsx": "^4.x",
    "typescript": "^5.x",
    "vitest": "^2.x",
    "@types/node": "^25.x"
  }
}
```
