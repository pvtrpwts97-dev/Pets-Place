# Pet's Place — Milestone 1

Real accounts + a real database for the Pet's Place marketplace, lost & found
board, and fundraiser pages. Built with Next.js (App Router), Supabase
(auth + Postgres + storage + realtime), and ready to deploy on Vercel.

## What's here

- Email + password sign up / login (Supabase Auth), with a `profiles` table
  storing full name, phone, and a `verified` flag.
- Marketplace: post an animal listing with photos, browse "kennel card"
  style listings, click into a detail page with a photo gallery.
- Lost & Found: corkboard-style flyer board, post a lost/found flyer.
- Fund a Surgery: fundraiser pages with a thermometer-style progress bar and
  a simulated donate button (no real payments processed yet).
- Messages: buyers can message sellers about a listing; conversations update
  live via Supabase Realtime.
- Brand styling (purple/black/red/gold, Bitter/Inter/IBM Plex Mono) applied
  throughout.

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com), sign in, and click **New
   project**. Pick any name/region and a database password (save it
   somewhere).
2. Once the project finishes provisioning, open **Project Settings → API**.
   You'll need the **Project URL** and the **anon public** key.

## 2. Load the database schema

1. In the Supabase dashboard, open **SQL Editor → New query**.
2. Paste the entire contents of `supabase/schema.sql` from this project and
   click **Run**.
3. This creates every table (`profiles`, `listings`, `lost_found_posts`,
   `fundraisers`, `donations`, `conversations`, `messages`), turns on Row
   Level Security with policies so people can only edit their own posts, sets
   up the `photos` storage bucket, and enables Realtime on `messages`.

If email confirmation is on by default and you'd rather people can log in
immediately after signing up during testing, go to **Authentication →
Providers → Email** and turn off "Confirm email" (turn it back on before you
have real users).

## 3. Configure the app locally

```bash
cd pets-place
npm install
cp .env.local.example .env.local
```

Open `.env.local` and paste in your Project URL and anon key from step 1:

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

Then run it:

```bash
npm run dev
```

Visit `http://localhost:3000`, sign up for an account, and try posting a
listing, a flyer, and a fundraiser.

## 4. Deploy to Vercel

1. Push this folder to a GitHub repo (or run `npx vercel` from inside it).
2. In [vercel.com](https://vercel.com), import the repo as a new project.
3. Add the same two environment variables (`NEXT_PUBLIC_SUPABASE_URL`,
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`) under **Project Settings →
   Environment Variables**.
4. Deploy. You'll get a live URL.

## Project structure

```
supabase/schema.sql        Database schema, RLS policies, storage bucket, realtime
src/lib/supabase/          Browser/server Supabase clients + middleware session refresh
src/types/database.ts      TypeScript types matching the schema
src/app/
  login/, signup/          Auth pages
  account/                 Profile view/edit
  marketplace/             Listings: browse, create, detail + messaging
  lost-found/              Flyers: browse, create, detail
  fundraisers/             Fundraisers: browse, create, detail + simulated donate
  messages/                Conversation list + realtime thread view
src/components/            Shared UI (nav, logo, cards, photo gallery/uploader, etc.)
```

## What's intentionally not here yet (per the brief)

- Real ID verification — `profiles.verified` is a plain boolean you'd flip
  manually or via a future admin flow.
- Real payment processing for donations — `donate()` in
  `src/app/fundraisers/actions.ts` just records the amount.
- Real geocoding — `latitude`/`longitude` columns exist on `listings` for
  later, but nothing populates them yet.

## Troubleshooting

- **"Invalid API key" or blank data everywhere**: double check
  `.env.local` matches your Supabase project's URL/anon key exactly, and
  restart `npm run dev` after editing it (Next.js only reads env files on
  startup).
- **Signed up but can't log in**: check whether "Confirm email" is on in
  Supabase Auth settings — if so, you need to click the confirmation link
  sent to your inbox first.
- **Photo uploads fail**: confirm `supabase/schema.sql` ran successfully,
  specifically the `storage.buckets` insert and the `storage.objects`
  policies near the bottom of the file.
