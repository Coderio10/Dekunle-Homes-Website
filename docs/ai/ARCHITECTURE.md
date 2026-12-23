# Architecture

## System shape

The repository is a statically rendered Next.js 14 marketing site. Public routes live under `app/`; reusable UI lives in `components/`; reusable copy and structured content live in `lib/data.ts`. Images currently use Unsplash remote URLs, with Next.js image optimization allowlisting in `next.config.mjs`. The contact route also embeds a Google Maps iframe.

```mermaid
flowchart TD
    Browser[Browser] --> Layout[app/layout.tsx]
    Layout --> Routes[app route pages]
    Routes --> Components[components reusable UI]
    Components --> Data[lib/data.ts]
    Routes --> NextImage[next/image remote image optimization]
    NextImage --> Unsplash[Unsplash CDN]
    Routes --> Maps[Google Maps iframe]
    Components --> Motion[Framer Motion and Lucide]
```

## Data flow

1. Route pages in `app/` compose server and client components.
2. `lib/data.ts` supplies navigation, services, projects, testimonials, partner names, inquiry types, and contact details.
3. Components render Tailwind-styled JSX and client interactions such as menus, project filtering, counters, reveals, and the contact form.
4. The contact form currently performs a simulated submission and logs form values to the console; it does not call an API or external service.
5. Dynamic project detail routes are statically generated from `PROJECTS` through `generateStaticParams`.

## Entry points

- Root layout: `app/layout.tsx`
- Homepage composition: `app/page.tsx`
- Route pages: `app/*/page.tsx` and `app/projects/[id]/page.tsx`
- Shared content: `lib/data.ts`
- Image host configuration: `next.config.mjs`
