# VELD AND OAK website

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind v4 · Framer Motion · Supabase (PostgreSQL, Auth, Storage).

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

## Environment variables
| Name | Purpose |
|---|---|
| NEXT_PUBLIC_SITE_URL | Canonical site URL (sitemap, SEO) |
| NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY | Supabase project |
| SERVER_SECRET | Lets the server log emails via `server_record_email` (hash stored in `private.server_secret`) |
| IP_HASH_SALT | Salt for one-way IP hashing (rate limits) |
| RESEND_API_KEY, EMAIL_FROM | Transactional email (Resend). Without them emails are logged as "skipped" |
| NOTIFY_EMAIL | Where new enquiry/booking notifications go |
| NEXT_PUBLIC_GA_ID | GA4 ID, loaded only after cookie consent |

## Admin
`/admin`. Roles: Super Administrator (everything incl. users), Administrator (enquiries, bookings, packages, settings), Editor (portfolio, journal, content, draft testimonials). Change the initial password under My account.

## Deploy (Vercel)
Import the repo, set the variables above, deploy. Custom domain: add in Vercel, then set NEXT_PUBLIC_SITE_URL.

## Content to add
Real portfolio projects, testimonials (approved by an Administrator), founder photo, social URLs and hero video (Admin → Site content), verified map. Privacy policy and terms are drafts and need legal review.

## Backup
Use Supabase scheduled backups / `pg_dump`; storage buckets via the Supabase dashboard.
