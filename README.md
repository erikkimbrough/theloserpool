# theloserpool MVP (Next.js + Prisma + NextAuth Credentials)

This repo is a **deployable vertical slice**:
- Sign in (credentials) with a seeded demo user
- Seed a demo league + season + week-6-like picks
- Standings page (simple)
- Spreadsheet page (detail; winners-picked column is at the end; incorrect/missed picks are red)

> This MVP intentionally does **not** depend on any spreadsheet at runtime.
> You can later extend the seed step to import Excel once, but production runs from the DB.

## Prereqs
- Node.js 20+
- A Postgres DB (Neon/Supabase/etc.)

## Local run
```bash
cp .env.example .env
# set DATABASE_URL in .env

npm install
npm run prisma:push
npm run seed
npm run dev
```

Open:
- http://localhost:3000

## Demo login (seeded)
- Email: demo@theloserpool.com
- Password: demo1234

## Deploy to Vercel (temporary URL)
1) Push this repo to GitHub
2) In Vercel: **Add New → Project → Import**
3) Set env vars:
   - DATABASE_URL
   - NEXTAUTH_SECRET
   - NEXTAUTH_URL (after first deploy, set to the Vercel URL)

4) Redeploy.

## Next steps (production)
- Add Google OAuth + magic link (Resend)
- Add schedule/results ingestion and week-by-week team records (for TB1/TB2 + eligibility)
- Add eligibility-filtered pick screen against real games
