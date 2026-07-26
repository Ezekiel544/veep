# Vet2Mploy — Next.js

This is a Next.js (App Router + TypeScript) port of the original SvelteKit
`vet2mploy` app. Same Prisma schema, same auth/session model, same pages —
rebuilt with Next.js conventions (Server Components, Server Actions, Route
Handlers) so you get proper SSR/SEO, file-based routing, and metadata per
page.

## What changed vs. the SvelteKit app

- **Routing**: `src/routes/...` → `src/app/...` using the App Router. Route
  groups translate directly: `(auth)` and `(app)` exist in both.
- **Data loading**: SvelteKit `+page.server.ts` loaders → Next.js Server
  Components fetch data directly with `await prisma...` (see
  `src/app/(app)/dashboard/page.tsx`).
- **Forms**: SvelteKit form actions + `use:enhance` → Next.js **Server
  Actions** (`'use server'` files) called from `<form action={...}>` or
  directly from client components (see `src/app/(auth)/login` and
  `src/app/(auth)/register`).
- **Auth/session**: same cookie-based session table in Postgres via Prisma.
  `src/lib/auth.ts` mirrors the original `$lib/server/auth.ts`, adapted to
  Next's `cookies()` API from `next/headers`.
- **Route protection**: SvelteKit's `hooks.server.ts` → a server-side check
  at the top of `src/app/(app)/layout.tsx` that redirects to `/login` if
  there's no session. (Public marketing pages need no guard.)
- **Styling**: the original used the Tailwind CDN script purely for a couple
  of responsive utility classes (`hidden lg:flex` in the nav). This project
  installs Tailwind properly via PostCSS for production use — everything
  else (the custom `.btn`, `.glass`, `.h-xl` etc. classes and CSS variables)
  is ported as-is into `src/app/globals.css`.
- **Interactivity**: the loader/cursor/scroll-reveal script from
  `app.html` is now `src/components/ClientEffects.tsx`, and the hero canvas
  particle animation is `src/components/ParticleCanvas.tsx`. Both are the
  only truly "client" pieces on the marketing pages — most pages stay
  Server Components (better for SEO) with small client islands where
  actual interactivity is needed. One-off hover effects that used inline
  `onMouseEnter`/`onMouseLeave` in Svelte were converted to plain CSS
  `:hover` rules (see `.hover-card`, `.hover-row`, `.flink` in
  `globals.css`) so those pages didn't need to become client components at
  all.
- **AI (Gemini) helper**: `src/lib/ai.ts` is a straight port of
  `$lib/server/ai.ts` — not wired into any route yet (same state as the
  original; the task workspace/messaging UI wasn't in the source app
  either).

## Getting started

```bash
npm install
cp .env.example .env       # then fill in DATABASE_URL, DIRECT_URL, GEMINI_API_KEY
npx prisma generate
npx prisma db push          # or `prisma migrate dev` if you want migrations
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Variable         | Purpose                                      |
|-------------------|----------------------------------------------|
| `DATABASE_URL`    | Postgres connection string (pooled)          |
| `DIRECT_URL`      | Postgres connection string (direct, for migrations) |
| `GEMINI_API_KEY`  | Google Generative AI key, used by `src/lib/ai.ts` |
| `AUTH_SECRET`     | Reserved for future use (not currently read) |

## Project structure

```
prisma/schema.prisma          Same schema as the original app
src/lib/prisma.ts             Prisma client singleton
src/lib/auth.ts               Password hashing, sessions, cookies
src/lib/ai.ts                 Gemini chat/scoring helpers
src/components/               Nav, Footer, SidebarNav, ClientEffects, ParticleCanvas
src/app/layout.tsx             Root layout — fonts, metadata, ClientEffects
src/app/page.tsx                Home
src/app/about, how-it-works,
        for-employers, blog,
        contact                 Marketing pages
src/app/(auth)/login            Sign in (Server Action)
src/app/(auth)/register         3-step application wizard (Server Actions)
src/app/(app)/layout.tsx        Auth guard + dashboard sidebar
src/app/(app)/dashboard         Candidate/employer dashboard
src/app/api/auth/logout         Logout route handler
```

## Deploying

Works on Vercel, Netlify, or any Node host that supports Next.js 14. Make
sure the environment variables above are set, and run `npx prisma generate`
as part of your build (already wired up via the `postinstall` script in
`package.json`).
