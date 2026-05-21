# Luxe Estates

Production-ready real estate agency SPA built with Vite, React, TypeScript, TailwindCSS, MUI controls, SCSS theme variables, Supabase, and React Query.

## Stack

- React 19 + Vite
- TypeScript
- TailwindCSS for layout and utility styling
- MUI for form controls and interactive inputs
- SCSS theme tokens for light/dark mode
- Supabase property catalog with mock-data fallback
- React Query for catalog caching, refetching, and admin mutation invalidation
- React Router
- React Helmet Async for SEO metadata
- Framer Motion for subtle transitions
- Postbuild route-shell prerendering for public pages and mock property paths

## Scripts

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run typecheck`
- `npm run preview`

## Environment

Copy `.env.example` and provide Supabase values:

- `VITE_SITE_URL`
- `VITE_USE_MOCK_DATA`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_ADMIN_EMAIL`

If `VITE_USE_MOCK_DATA=true` or Supabase credentials are missing, the public UI uses local mock properties. The admin panel requires Supabase Auth and a configured admin email.

## Supabase Model

Public catalog data lives in the `re_properties` table. Public users can read published listings through the anonymous key, while the admin panel uses Supabase Auth plus Row Level Security so only the configured admin account can create, update, or delete properties.

Property descriptions are stored as Markdown in Supabase. The frontend renders Markdown on detail pages and no longer depends on Contentful rich-text documents.

## SEO Notes

- Route metadata is defined in `src/shared/seo/SeoHead.tsx`
- Property detail pages output `RealEstateListing` JSON-LD
- `public/robots.txt`, `public/sitemap.xml`, and `public/og-cover.svg` ship with the app
- `scripts/postbuild-prerender.mjs` creates static HTML route shells for key public routes after build

## Architecture

Core folders:

- `src/app` app shell and routing
- `src/pages` route-level pages
- `src/widgets` page composition blocks
- `src/features` reusable behavior modules such as filters/sorting
- `src/entities` domain types and business rules
- `src/shared` APIs, config, UI primitives, hooks, SEO, mocks
- `src/providers` React providers
- `src/styles` global CSS and SCSS theme tokens
- `docs` architecture, Supabase schema, and business logic docs

See `docs/architecture.md`, `docs/supabase-schema.md`, and `docs/business-logic.md` for the detailed system notes.
