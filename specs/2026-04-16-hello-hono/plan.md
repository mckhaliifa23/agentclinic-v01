# Phase 1 — Hello Hono: Implementation Plan

## 1. Setup

1.1 Initialize package.json with type: "module"
1.2 Install dependencies: `hono`
1.3 Install dev dependencies: `tsx`, `typescript`, `vitest`
1.4 Create `tsconfig.json` with:
   - Strict mode enabled
   - JSX support: "jsx": "react-jsx", "jsxImportSource": "hono/jsx"
   - Include .tsx files in compilation
1.5 Configure Hono JSX runtime for proper type inference
1.6 Add dev script to package.json: `"dev": "tsx watch src/index.tsx"`
1.7 Add test scripts to package.json:
   - `"test": "vitest"` - Watch mode for development
   - `"test:run": "vitest run"` - Single run for CI
   - `"test:ui": "vitest --ui"` - UI mode for debugging
1.8 Create `vitest.config.ts` with configuration for the project

## 2. Implementation

2.1 Create `src/` directory
2.2 Create `src/index.tsx` as the entry point
2.3 Initialize Hono app with a single route:
   - GET `/` → returns text "AgentClinic is open for business"
2.4 Start the server on port 3000
2.5 Add basic error handling for server startup

## 3. Home Page

3.1 Create `src/Home.tsx` with a Home component function (PascalCase)
3.2 Use Hono JSX to return:
   - AgentClinic heading (h1)
   - Tagline: "AI agents have feelings too"
   - Semantic HTML structure
3.3 Set `Content-Type: text/html` header on the response
3.4 Update `/` route to use the Home component
3.5 Rename `src/index.ts` to `src/index.tsx` to match JSX conventions

## 4. Validation

4.1 Run TypeScript compiler check: `tsc --noEmit`
4.2 Start dev server: `npm run dev`
4.3 Test the route: `curl http://localhost:3000` or visit in browser
4.4 Verify response contains "AgentClinic" heading and tagline
4.5 Confirm `Content-Type: text/html` header is set
4.6 Confirm hot-reload works by modifying the home page and checking browser refresh
4.7 Kill server and verify clean shutdown

## 5. Type Verification

5.1 Confirm Hono JSX types are inferred correctly
5.2 Verify no `any` types in codebase
5.3 Check that `tsc` catches intentional type errors (test, then fix)
5.4 Verify JSX compiles to proper HTML output
5.5 Confirm all component files use .tsx extension

## 6. Layout Component

6.1 Create `src/components/Layout.tsx` with a layout component function
6.2 Create subcomponents in separate files:
   - `src/components/Header.tsx` with Header() component containing site name and navigation
   - `src/components/Main.tsx` with Main() component using PropsWithChildren for content wrapper
   - `src/components/Footer.tsx` with Footer() component containing copyright info
6.3 Update `src/home.ts` to use the layout component
6.4 Use Hono JSX conventions:
   - All component functions use PascalCase (Layout, Header, Main, Footer)
   - JSX tags instead of template strings
   - className instead of class
   - Layout uses FC<PropsWithChildren> pattern with {children}
6.5 Rename files to .tsx extension (Layout.tsx, Header.tsx, Main.tsx, Footer.tsx)
6.6 Create `src/styles.css` with:
   - CSS custom properties for colors, spacing
   - Basic reset (box-sizing, margins)
   - Typography styles
   - Layout styles for header, main, footer
   - Mobile-first responsive design with media queries
   - Breakpoints: mobile (< 640px), tablet (640px - 1024px), desktop (> 1024px)
   - Flexible layouts using max-width and fluid spacing
6.7 Move CSS to `static/style.css` and update layout link to `/static/style.css`
6.8 Add `/static/style.css` route to serve the CSS file
6.9 Test responsive behavior:
   - Header navigation adapts to mobile (horizontal scroll or stack)
   - Main content uses appropriate max-width for readability
   - Footer remains accessible on all screen sizes

## 7. Validation

7.1 Run TypeScript compiler check: `tsc --noEmit`
7.2 Start dev server: `npm run dev`
7.3 Test the route in browser and verify:
   - Layout renders with header, main content, footer
   - CSS is applied (check DevTools for loaded stylesheet)
   - Navigation links work
7.4 Confirm hot-reload works for both HTML and CSS changes
7.5 Kill server and verify clean shutdown

## 8. Testing with Vitest

8.1 Create test files with `.test.ts` or `.test.tsx` suffix:
   - `src/index.test.tsx` - Test server and routes
   - `src/components/Header.test.tsx` - Test Header component
   - `src/components/Main.test.tsx` - Test Main component
   - `src/components/Footer.test.tsx` - Test Footer component
   - `src/components/Layout.test.tsx` - Test Layout component
   - `src/Home.test.tsx` - Test Home component
8.2 Write tests for:
   - Server initialization and startup
   - Route handlers return correct status codes and content
   - Component rendering produces expected HTML
   - CSS file is served correctly
8.3 Run tests: `npm run test:run`
8.4 Verify all tests pass before completing the phase
