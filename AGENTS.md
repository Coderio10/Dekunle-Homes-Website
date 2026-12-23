# AGENTS.md

## Purpose
Dekunle Homes & Properties is a static Next.js 14 marketing website for a real-estate and engineering firm. The App Router serves public pages, while `lib/data.ts` holds reusable site content and project data.

## Stack
- Next.js 14.2.35 App Router, React 18.3.1, TypeScript 5.9.3
- Tailwind CSS 3.4.19, Framer Motion 11.18.2, Lucide React
- React Hook Form for the contact form
- npm 12.2.2; Node 24.21.0 verified locally

## Verified commands
- `npm install` — passed, 31.38s
- `npm run dev -- --hostname 127.0.0.1` — passed; homepage HTTP 200
- `npm run build` — passed; 22 routes generated

## Planned, not yet configured
- `npm run lint` — command exists but prompts for ESLint setup and is currently unusable
- Typecheck — no script exists; `npx tsc --noEmit` passed when run after `npm run build` generated `.next/types`
- Tests — no test script or test framework exists
Do not invent scripts or claim these checks pass.

## Repo map
- `app/` — App Router layouts and route pages
- `components/` — shared React components
- `lib/data.ts` — reusable site content, navigation, projects, contact details, and inquiry options
- `public/` — local public assets; currently contains no files
- `tailwind.config.ts` — brand colors and typography tokens
- `app/globals.css` — global styles
- `.github/instructions/` — file-specific agent guidance
- `docs/ai/` — architecture, conventions, glossary, and decisions

## Conventions
- Keep App Router pages in `app/` and reusable UI in `components/`.
- Use the `@/` alias for workspace imports.
- Use Tailwind utilities and existing `navy`, `gold`, `paper`, `slate2`, and `charcoal` tokens.
- Keep site copy in `lib/data.ts` when it is reusable across components.
- Preserve static rendering unless interaction or browser APIs require a client component.
- Use `next/image` for images and `next/link` for internal navigation.
- Use React Hook Form for contact-form fields and validation.
- Markup must retain accessible names, labels, alt text, keyboard controls, and semantic headings.

## Known placeholders — ask before changing
- Contact submission: `components/ContactForm.tsx` only delays, logs form data, and shows success. Do not wire a real service or remove console behavior.
- Launch copy: README identifies founder, project, testimonial, office, partner, and policy copy as placeholders.
- Unsplash: stock photography is temporary.
Agents must not remove, replace, or “fix” these items without approval.

## Boundaries
### ALWAYS
- Verify changes with the smallest relevant command available.
- Use existing dependencies; do not add dependencies without approval.
- Keep secrets out of source, logs, commits, and `.env` files.
- Preserve static, public-site behavior unless the task explicitly changes it.
- Summarize and verify the final diff.

### ASK FIRST
- Adding or changing dependencies
- Changing contact-form submission behavior
- Replacing images or source photography
- Changing site copy or brand/launch content
- Altering authentication, deployment, routing, or metadata behavior

### NEVER
- Commit secrets or environment files
- Claim lint, typecheck, tests, or build pass unless verified
- Remove launch placeholders or fake/placeholder data as an isolated cleanup
- Run secret-discovering commands or print environment values

## Definition of done
- Only requested files change.
- Relevant existing command(s) pass; planned tooling may only be used after setup is approved.
- Diff is reviewed and summarized.
- No placeholder, secret, or dependency behavior changes without approval.

## Deeper docs
- [Architecture](docs/ai/ARCHITECTURE.md)
- [Conventions](docs/ai/CONVENTIONS.md)
- [Glossary](docs/ai/GLOSSARY.md)
- [Known decisions](docs/ai/DECISIONS.md)
