# OpenKode — Technology and Digital Solutions

Production frontend for **OpenKode**, an independent technology and digital solutions company founded by Kaif and Saniya, covering 9 services across **Build**, **Grow**, and **Transform**.

## Tech Stack

- **React** + **TypeScript** (strict)
- **Vite** + **Tailwind CSS v3.4**
- **Radix UI** primitives (`Dialog`, `Select`, `Sheet`)
- **React Hook Form** + **Zod**
- **Self-hosted Geist Sans & Geist Mono** + **Newsreader Italic**

## Local Development

```bash
npm install
npm run dev
```

## Type Checking, Lint & Build

```bash
./node_modules/.bin/tsc -p tsconfig.app.json --noEmit
npm run lint
npm run build
```

## Supabase & Resend Contact Setup

1. Run the SQL migration in `supabase/migrations/001_create_inquiries.sql`.
2. Deploy the Edge Function in `supabase/functions/contact/index.ts` and configure secrets (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`).
3. Copy `.env.example` to `.env.local` and set `VITE_CONTACT_ENDPOINT` (plus optional `VITE_CONTACT_EMAIL`, `VITE_CONTACT_WHATSAPP`, `VITE_SITE_URL`).

## Content Placeholders

- `src/data/projects.ts`: Add `TA Bridals` live URL, screenshot media, and upcoming marketing, video, design, or networking case studies.
- `src/data/founders.ts`: Add real photos (`public/images/`), roles, and biographies for Kaif and Saniya.
