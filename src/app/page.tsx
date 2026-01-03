import Link from "next/link";

export default function Home() {
  return (
    <div className="card2">
      <h1 className="h1">theloserpool (MVP)</h1>
      <p className="h2">Next.js + Postgres + Prisma + NextAuth (credentials). Ready for Vercel.</p>
      <div className="kpi">
        <Link className="badge" href="/standings">Go to Standings</Link>
        <Link className="badge" href="/spreadsheet">Go to Spreadsheet</Link>
        <Link className="badge" href="/signin">Sign in</Link>
      </div>
      <p className="muted" style={{marginTop:12}}>
        First run: <code>npm run prisma:push</code> then <code>npm run seed</code>.
      </p>
    </div>
  );
}
