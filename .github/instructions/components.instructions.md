---
applyTo: "components/**/*.tsx"
---

# Component conventions

- Prefer server-compatible components. Add `"use client"` only when hooks, browser APIs, event handling, or client animation require it.
- Keep reusable copy in `lib/data.ts`; use the existing exported data objects rather than duplicating content in JSX.
- Use Tailwind CSS utilities and the configured `navy`, `gold`, `paper`, `slate2`, and `charcoal` palette. Follow existing spacing and responsive patterns.
- Use `framer-motion` sparingly for intentional entrance or menu interactions. Do not add whole-page animation or heavy scroll animation without a specific need.
- Use `next/image` with meaningful `alt` text and explicit sizing through `fill` plus an overflow-controlled parent, `width`/`height`, or another defined layout. Local decorative images may use `alt=""`.
- Use `next/link` for internal navigation and native `tel:`/`mailto:` links only when already appropriate.
- Use Lucide icons consistently and provide `aria-label` for icon-only buttons. Preserve keyboard operability and visible focus behavior.
- Contact-form fields use React Hook Form through `register` and `handleSubmit`; retain validation errors and submission state unless explicitly changing the form behavior.
- Do not silently catch errors or replace placeholder submission behavior with a backend integration unless asked.
