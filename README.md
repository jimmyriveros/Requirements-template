# Requirements Studio

A tool for Product Owners to capture new requirements and turn them into clear,
professional documentation — with the help of AI agents.

It exists to fix a common pain: mockups arrive with little or no documentation,
forcing the Scrum team to extract everything by hand before a Sprint can start.

## Phases

- **Phase 1 (current):** requirements list + a guided form (title, free
  description, and a senior‑analyst set of base questions across 9 categories)
  with file uploads — navigable mockup folders, `.zip`, `.pdf`, docs. Multi‑user
  authentication and per‑user storage. Bilingual UI (English by default, Spanish
  toggle in the header).
- **Phase 2 (planned):** an analyst agent that reads the form and navigates the
  mockups, asking the questions that remain — assuming nothing.
- **Phase 3 (planned):** an architect agent that turns the gathered information
  into a polished documentation page for the knowledge base.

## Tech stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · TanStack Query · React Router ·
Supabase (Postgres + Auth + Storage)

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a free Supabase project at [supabase.com](https://supabase.com).
3. In Supabase → **SQL Editor → New query**, paste and run
   [`supabase/schema.sql`](supabase/schema.sql). It creates the tables, row‑level
   security and the storage bucket.
4. Copy `.env.example` to `.env.local` and fill in your credentials
   (Supabase → **Project Settings → API**):
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=...
   ```
5. (Optional) For frictionless sign‑up, disable **Confirm email** in
   Supabase → Authentication → Sign In / Providers → Email.
6. Run the dev server:
   ```bash
   npm run dev
   ```

## Deploy to Vercel

1. Import this repository in Vercel (framework preset: **Vite**).
2. Add the environment variables `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY`.
3. In Supabase → Authentication → **URL Configuration**, add your Vercel domain
   to the allowed **Site URL / Redirect URLs**.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type‑check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint the codebase |

## Internationalization

UI strings and the base‑question catalog live in
[`src/i18n/en.ts`](src/i18n/en.ts) and [`src/i18n/es.ts`](src/i18n/es.ts).
English is the default; the header toggle switches to Spanish. Adding a third
language is a matter of adding a new dictionary.
