# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a single-page marketing/landing site for **Safe Place of Hope**, a life restoration services organization. It is built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Start dev server at http://localhost:3000
npm run build      # Build production bundle
npm start          # Serve production build
npm run lint       # Run ESLint (Next.js defaults, no custom config)
```

There is no test suite configured.

## Architecture

### Page Structure

This is effectively a single-route app. `app/page.tsx` composes all section components sequentially. Navigation uses in-page anchor links (`#home`, `#services`, `#about`, `#contact`) — there are no additional routes.

### Component Conventions

All components live in `components/`. Most are pure server components (no directive needed). Only two are client components and require `"use client"`:
- **`Navbar.tsx`** — manages mobile menu toggle state
- **`Contact.tsx`** — manages form field state and submission state

Do not add `"use client"` to other components unless interactive state is genuinely required.

### Styling

Tailwind CSS utilities only — no CSS Modules or styled-components. Responsive variants follow mobile-first order (`sm:`, `md:`, `lg:`). A custom `font-display` utility maps to Georgia serif (defined in `tailwind.config.js`). Global baseline styles are in `app/globals.css` (smooth scroll, default text/background colors).

### Icons

Use `lucide-react` for all icons. No other icon library is in the project.

### State Management

No global state. Components manage only local UI state with `useState`. The contact form submission is currently client-side only (no backend endpoint wired up).

### Path Aliases

`@/` resolves to the repository root (configured in `tsconfig.json`). Use it for all non-relative imports.

### TypeScript

Strict mode is enabled. No `any` types — use proper types or `unknown` with narrowing.
