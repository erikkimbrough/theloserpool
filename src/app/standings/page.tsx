import { computeStandings } from "@/lib/standings";

export default async function StandingsPage() {
  const seasonId = "demo-season-2025";
  const rows = await computeStandings(seasonId);

  return (
    <div>
      <div className="card2">
        <h1 className="h1">Standings</h1>
        <p className="h2">Seeded Week 6 dataset. (TBs are placeholders until real team records-by-week are wired.)</p>
      </div>

      <div className="card2">
        <table>
          <thead>
            <tr>
              <th style={{width:60}}>Rank</th>
              <th>Player</th>
              <th style={{width:110}}>Record</th>
              <th style={{width:90}}>Missed</th>
              <th style={{width:120}}>TB1</th>
              <th style={{width:160}}>TB2</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={r.userId}>
                <td>{idx + 1}</td>
                <td>
                  <div style={{fontWeight:700}}>{r.name}</div>
                  <div className="muted">{r.email}</div>
                </td>
                <td>{r.wins}-{r.losses}</td>
                <td>{r.misses}</td>
                <td>{r.tb1WinPct.toFixed(3)}</td>
                <td className="muted">{r.tb2Key}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
