# Dekunle Homes & Properties — Website

A premium, engineering-led corporate website for Dekunle Homes and Properties,
built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000

To build for production:

```bash
npm run build
npm run start
```

This project has already been verified with a full production build
(`npm run build`) — 22 routes compile and prerender successfully.

## What's included

- **Homepage** — hero, about, services, filterable project gallery,
  comparison section, investment steps, process timeline, testimonials
  carousel, partner grid, CTA banner.
- **Inner pages** — About, Services, Projects (+ dynamic project detail
  pages), Investment, Property Management, Contact (with a working
  react-hook-form), Careers, Gallery, FAQs, Privacy Policy, Terms, Blog.
- **Design tokens** — deep navy / gold / paper palette, Manrope (display)
  and Inter (body), defined in `tailwind.config.ts`.
- **Self-hosted fonts** via `@fontsource/manrope` and `@fontsource/inter`
  (no external Google Fonts request at build or runtime).
- **Content** lives in `lib/data.ts` — edit this file to update services,
  projects, testimonials, stats, contact details, etc. in one place.

## Things to replace before launch

The brand document provided was a design brief and logo asset sheet, not a
full company profile, so the following are placeholder content written in
the brand's voice and should be swapped for real information:

- Founder story / detailed "About" narrative
- Real project names, locations, photography and status
- Real testimonials
- Office address, phone number, email, and the embedded map query in
  `app/contact/page.tsx`
- Partner/institution names in `lib/data.ts` (`PARTNERS`)
- Stock photography (currently sourced from Unsplash via `images.unsplash.com`,
  already allow-listed in `next.config.mjs`) — replace with real site and
  project photography
- Contact form in `components/ContactForm.tsx` currently logs to console;
  wire the `onSubmit` handler to your email service, CRM, or an API route
- Privacy Policy and Terms pages are placeholders — replace with copy
  reviewed by counsel

## Project structure

```
app/                 routes (App Router)
components/          shared UI components
lib/data.ts          all site content/copy in one place
tailwind.config.ts   design tokens (colors, fonts)
app/globals.css      global styles
```
