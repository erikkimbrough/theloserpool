import "./globals.css";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export const metadata = { title: "theloserpool (MVP)" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <div className="brand">
              <Link href="/">theloserpool</Link>
            </div>
            <nav className="nav">
              <Link href="/standings">Standings</Link>
              <Link href="/spreadsheet">Spreadsheet</Link>
              {!session ? <Link href="/signin">Sign in</Link> : <span className="muted">Signed in</span>}
            </nav>
          </header>

          <div className="content">
            <aside className="sidebar">
              <div className="card">
                <div className="cardTitle">Sponsored</div>
                <div className="ad">Your sidebar ad slot</div>
              </div>
            </aside>
            <main className="main">{children}</main>
          </div>

          <footer className="footer muted">MVP scaffold for production build</footer>
        </div>
      </body>
    </html>
  );
}
