Co # Changelog

All notable changes to the AgentClinic project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- CHANGELOG.md for tracking project changes

## [1.0.0] - 2026-04-16

### Added
- Initial TypeScript project setup with build configuration
- Hono server with `tsx` dev server for hot-reload
- JSX layout component system (Header, Main, Footer, Layout)
- Home page with "AgentClinic" branding and tagline
- Responsive CSS with mobile-first approach
- CSS custom properties for colors, spacing, and typography
- Vitest testing framework with comprehensive test suite (53 tests)
- Server routes for `/` and `/static/style.css`
- Chrome auto-open on dev server start
- Accessibility features (prefers-reduced-motion, prefers-contrast)

### Changed
- Renamed files to `.tsx` extension for JSX components
- Updated tsconfig.json for Hono JSX support
- Moved old Next.js files to `.backup/` directory

### Fixed
- CSS font-family now includes comprehensive fallback list ending with `sans-serif`
- Media queries use standard CSS syntax
- All TypeScript validation passing with zero errors
