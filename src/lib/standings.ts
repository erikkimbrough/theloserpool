import { PickOutcome } from "@prisma/client";
import { prisma } from "./prisma";

export type StandingsRow = {
  userId: string;
  name: string;
  email: string;
  wins: number;
  losses: number;
  misses: number;
  tb1WinPct: number;
  tb2Key: string;
};

function winPct(w: number, l: number, t: number) {
  const denom = w + l + t;
  if (denom === 0) return 0;
  return (w + 0.5 * t) / denom;
}

export async function computeStandings(seasonId: string): Promise<StandingsRow[]> {
  const picks = await prisma.pick.findMany({
    where: { seasonId },
    include: { user: true },
    orderBy: [{ week: "asc" }],
  });

  const byUser = new Map<string, StandingsRow & { tb1: { w: number; l: number; t: number }; ladder: string[] }>();

  for (const p of picks) {
    if (!byUser.has(p.userId)) {
      byUser.set(p.userId, {
        userId: p.userId,
        name: p.user.name ?? p.user.email,
        email: p.user.email,
        wins: 0,
        losses: 0,
        misses: 0,
        tb1WinPct: 0,
        tb2Key: "",
        tb1: { w: 0, l: 0, t: 0 },
        ladder: [],
      });
    }
    const row = byUser.get(p.userId)!;

    if (p.outcome === PickOutcome.WIN) row.wins += 1;
    if (p.outcome === PickOutcome.LOSS) row.losses += 1;
    if (p.outcome === PickOutcome.MISSED) row.misses += 1;

    // TB placeholders until we wire real team records-by-week.
    if (p.outcome === PickOutcome.WIN) row.tb1.w += 1;
    else row.tb1.l += 1;

    row.ladder.push(p.outcome[0]); // W/L/M
  }

  const rows = Array.from(byUser.values());
  for (const r of rows) {
    r.tb1WinPct = winPct(r.tb1.w, r.tb1.l, r.tb1.t);
    r.tb2Key = r.ladder.slice().reverse().join("");
  }

  rows.sort((a, b) => {
    if (b.wins !== a.wins) return b.wins - a.wins;
    if (b.tb1WinPct !== a.tb1WinPct) return b.tb1WinPct - a.tb1WinPct;
    if (b.tb2Key !== a.tb2Key) return b.tb2Key.localeCompare(a.tb2Key);
    return a.name.localeCompare(b.name);
  });

  return rows;
}

export async function getUserPicks(seasonId: string) {
  return prisma.pick.findMany({ where: { seasonId }, include: { user: true }, orderBy: [{ week: "asc" }] });
}

export async function winnersPickedCountsByUser(seasonId: string) {
  const picks = await prisma.pick.findMany({ where: { seasonId }, include: { user: true } });
  const map = new Map<string, Map<string, number>>();
  for (const p of picks) {
    if (!map.has(p.userId)) map.set(p.userId, new Map());
    const m = map.get(p.userId)!;
    m.set(p.winnerTeamAbbr, (m.get(p.winnerTeamAbbr) ?? 0) + 1);
  }
  return map;
}
