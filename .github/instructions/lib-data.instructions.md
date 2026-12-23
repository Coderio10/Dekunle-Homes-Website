---
applyTo: "lib/data.ts"
---

# Central content conventions

- Put all new site copy and reusable content in `lib/data.ts`; components must render imported content instead of hardcoding copy.
- Existing one-off copy remains inline in some routes/components; do not migrate it as an unrelated cleanup.
- Treat the existing exports as the source of truth for navigation, stats, services, projects, testimonials, partners, inquiry types, and contact details.
- Keep exported types and value shapes explicit, small, and consistent with existing `Service` and `Project` patterns.
- Preserve stable project `id` values: route URLs and generated static parameters depend on them.
- Keep Unsplash URLs and placeholder launch values intact unless separately approved for replacement.
- Ask before changing public brand copy, contact details, project names/statuses, partner names, testimonials, or policy text.
