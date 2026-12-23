# Conventions

## Content editing

Put new or changed site copy in `lib/data.ts`, then import and render it in the route or component with `@/lib/data`. Reusable navigation, services, projects, testimonials, partner labels, inquiry types, and contact details already live there. Do not hardcode new copy in components.

Some existing one-off copy remains inline in route and component files; changing its location is a separate refactor, not a cleanup assumption. Update metadata in the relevant route file when changing the page title or route-specific SEO description.

Project edits in `PROJECTS` should preserve a stable `id`, because `/projects/[id]` uses that value for static route generation and links. Image replacements require approval and must remain compatible with `next.config.mjs` remote image configuration.

## Components

- Use `@/` imports for workspace modules.
- Prefer server components unless browser state or APIs are required.
- Use existing Tailwind tokens and `transition-colors`/`duration-*` patterns.
- Use semantic landmarks and heading levels.
- Use `next/image` and `next/link` instead of raw equivalents for project media and internal links.
- Add `aria-label` to icon-only controls and meaningful `alt` text to informative images.

## Forms

The contact form uses React Hook Form. Validation is declared through `register`; submission state is available from `formState.isSubmitting`. Do not change submission behavior without approval.

## File organization

- Add route-only markup under `app/`.
- Add reusable UI under `components/`.
- Add reused data, types, or content constants under `lib/`.
- Avoid adding one-off utilities until a repeated need is clear.
