# Concept Cafe — Company Website

The marketing website for Concept Cafe (Pvt) Ltd, a BTL manufacturing company delivering showroom design, precision manufacturing, LED/signage, and physical branding solutions.

Built with React, TypeScript, Vite, Tailwind CSS v4, and shadcn/ui.

## Getting started

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local development server with hot reload |
| `npm run build` | Type-checks the project, then produces a production build in `dist/` |
| `npm run typecheck` | Runs TypeScript's type checker without building (useful in CI/pre-commit) |
| `npm run preview` | Serves the production build locally, to sanity-check it before deploying |

## Environment variables

Copy `.env.example` to `.env` and adjust as needed:

```bash
cp .env.example .env
```

`VITE_API_BASE_URL` points the site at the Concept Cafe backend API (for the hero carousel, services, projects, team, brand logos, and the Contact / Get a Quote forms). If it's unset or unreachable, every section of the site falls back to the content baked into `src/app/data` and the hooks in `src/app/hooks`, so the site still renders correctly — the Contact and Get a Quote forms just won't have anywhere to submit to until a backend is connected.

**For production, set `VITE_API_BASE_URL` to your deployed backend's URL** in your hosting provider's environment variable settings before building. Leaving the local default in a production build means every visitor's browser will try (and fail) to reach `127.0.0.1:8000`.

## Deploying

This is a static single-page app (client-side routed with `react-router`), so it can be hosted anywhere that serves static files — Vercel, Netlify, Cloudflare Pages, S3+CloudFront, a plain Apache/Nginx box, etc.

The one thing every option needs: **requests to any path (`/projects`, `/projects/123`, ...) must fall back to serving `index.html`**, so that client-side routing can take over. This repo already includes the config for the most common cases:

- **Vercel** — `vercel.json` (rewrites everything to `index.html`). Just connect the repo; Vercel auto-detects the Vite build.
- **Netlify** — `public/_redirects` (copied into `dist/` automatically on build). Set the build command to `npm run build` and the publish directory to `dist`.
- **Apache / shared hosting** — `public/.htaccess` (also copied into `dist/` automatically). Upload the contents of `dist/` to your web root after running `npm run build`.
- **Nginx** — add this to your server block:
  ```nginx
  location / {
    try_files $uri /index.html;
  }
  ```

### Generic build + upload

```bash
npm install
npm run build
# upload the contents of dist/ to your host
```

## Project structure

```
src/
  app/
    components/   Page sections (Hero, Services, About, Projects, Contact, Footer, ...)
      ui/          shadcn/ui primitives + a couple of custom components (quote modal, team card)
      common/      Small shared components (e.g. ImageWithFallback)
    pages/         Route-level pages (Home, ProjectsPage, ProjectDetailPage)
    hooks/         Data-fetching hooks (each one fetches from the API, falling back to local data)
    data/          Fallback/static content used when the backend isn't available
    lib/           API client and shared types
  assets/          Images, logos
  styles/          Tailwind and theme CSS
```

## Notes for ongoing development

A few pieces of functionality are intentionally commented out in the source pending your review — the hero slide title/description overlay, project-card and "View All Projects" navigation on the homepage, service-card click-through, and the YouTube social link. Search for `//` / `{/* ... */}` comments near those features when you're ready to wire them up.

