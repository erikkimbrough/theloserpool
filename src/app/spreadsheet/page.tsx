import { computeStandings, getUserPicks, winnersPickedCountsByUser } from "@/lib/standings";
import { PickOutcome } from "@prisma/client";

function outcomeColor(o: PickOutcome) {
  return o === PickOutcome.WIN ? "#e8eaed" : "#ff6b6b";
}

export default async function SpreadsheetPage() {
  const seasonId = "demo-season-2025";
  const standings = await computeStandings(seasonId);
  const picks = await getUserPicks(seasonId);
  const winnersByUser = await winnersPickedCountsByUser(seasonId);

  const pickMap = new Map<string, Map<number, typeof picks[number]>>();
  for (const p of picks) {
    if (!pickMap.has(p.userId)) pickMap.set(p.userId, new Map());
    pickMap.get(p.userId)!.set(p.week, p);
  }

  return (
    <div>
      <div className="card2">
        <h1 className="h1">Spreadsheet view</h1>
        <p className="h2">Sorted by standings. Incorrect/missed picks are red.</p>
      </div>

      <div className="card2" style={{overflowX:"auto"}}>
        <table>
          <thead>
            <tr>
              <th style={{minWidth:180}}>Player</th>
              <th style={{width:60}}>W</th>
              <th style={{width:60}}>L</th>
              {[1,2,3,4,5,6].map((w)=> <th key={w} style={{minWidth:130}}>W{w}</th>)}
              <th style={{minWidth:280}}>Winners picked</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((r) => {
              const rowPicks = pickMap.get(r.userId) ?? new Map();
              const winners = winnersByUser.get(r.userId) ?? new Map();
              const winnersList = Array.from(winners.entries())
                .sort((a,b)=> b[1]-a[1] || a[0].localeCompare(b[0]))
                .map(([abbr, n]) => `${abbr} (${n})`)
                .join(", ");

              return (
                <tr key={r.userId}>
                  <td>
                    <div style={{fontWeight:700}}>{r.name}</div>
                    <div className="muted">{r.email}</div>
                  </td>
                  <td>{r.wins}</td>
                  <td>{r.losses}</td>
                  {[1,2,3,4,5,6].map((w)=> {
                    const p = rowPicks.get(w);
                    if (!p) return <td key={w} className="muted">—</td>;
                    const color = outcomeColor(p.outcome);
                    return (
                      <td key={w} style={{color}}>
                        {p.loserTeamAbbr} (vs {p.winnerTeamAbbr})
                        <div className="muted" style={{color, opacity:0.8}}>{p.outcome}</div>
                      </td>
                    );
                  })}
                  <td className="muted">{winnersList || "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
