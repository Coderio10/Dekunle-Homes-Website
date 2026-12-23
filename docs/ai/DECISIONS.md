# Known Decisions

- **Next.js App Router:** The README and repository structure show Next.js 14 App Router use. TODO for me: confirm whether migration or Pages Router coexistence is intentional.
- **Central content file:** `lib/data.ts` is used for reusable public content. This is documented as the current convention.
- **Tailwind styling:** Tailwind is used directly in components and routes with project-specific brand tokens.
- **Unsplash placeholders:** Remote photography comes from `images.unsplash.com` and is allowlisted in Next.js config. TODO for me: confirm approved replacement source and asset ownership.
- **Static project routes:** Projects are generated from `PROJECTS` via `generateStaticParams`.
- **Contact behavior:** The form currently uses a timeout and `console.log`; README calls this placeholder behavior. TODO for me: choose email/CRM/API provider and define privacy/error behavior.
- **No authentication:** No auth package or route protection was found. TODO for me: confirm whether authentication is intentionally out of scope.
- **Deploy target:** No Dockerfile or CI workflow was found. TODO for me: provide the deployment platform and runtime requirements.
- **Launch copy:** README marks founder, project, testimonial, office, partner, and legal copy as placeholders. These should not be removed or replaced in cleanup work without approval.
- **SEO baseline:** Root metadata exists, but TODO for me: confirm sitemap, robots, canonical policy, structured data, and route-level Open Graph requirements.
