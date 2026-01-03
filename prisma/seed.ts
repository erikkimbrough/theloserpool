import { PrismaClient, PickOutcome, MemberRole } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

type DemoPick = { week: number; loser: string; winner: string; outcome: PickOutcome };

async function main() {
  const email = "demo@theloserpool.com";
  const passwordHash = await bcrypt.hash("demo1234", 10);

  const demoUser = await prisma.user.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, name: "Demo User", passwordHash },
  });

  const league = await prisma.league.upsert({
    where: { id: "demo-league" },
    update: {},
    create: { id: "demo-league", name: "Erik’s Loser Pool (Demo)" },
  });

  await prisma.leagueMember.upsert({
    where: { leagueId_userId: { leagueId: league.id, userId: demoUser.id } },
    update: { role: MemberRole.COMMISSIONER },
    create: { leagueId: league.id, userId: demoUser.id, role: MemberRole.COMMISSIONER },
  });

  const teams = [
    ["ATL","Falcons","NFC","NFC South"],
    ["BUF","Bills","AFC","AFC East"],
    ["DAL","Cowboys","NFC","NFC East"],
    ["DEN","Broncos","AFC","AFC West"],
    ["DET","Lions","NFC","NFC North"],
    ["HOU","Texans","AFC","AFC South"],
    ["IND","Colts","AFC","AFC South"],
    ["KC","Chiefs","AFC","AFC West"],
    ["LAC","Chargers","AFC","AFC West"],
    ["LV","Raiders","AFC","AFC West"],
    ["MIA","Dolphins","AFC","AFC East"],
    ["NE","Patriots","AFC","AFC East"],
    ["NO","Saints","NFC","NFC South"],
    ["NYG","Giants","NFC","NFC East"],
    ["NYJ","Jets","AFC","AFC East"],
    ["PHI","Eagles","NFC","NFC East"],
    ["TB","Buccaneers","NFC","NFC South"],
    ["TEN","Titans","AFC","AFC South"],
    ["WAS","Commanders","NFC","NFC East"],
  ];

  for (const [abbr, name, conference, division] of teams) {
    await prisma.team.upsert({
      where: { abbr },
      update: { name, conference, division },
      create: { abbr, name, conference, division },
    });
  }

  const season = await prisma.season.upsert({
    where: { id: "demo-season-2025" },
    update: {},
    create: {
      id: "demo-season-2025",
      leagueId: league.id,
      year: 2025,
      finalistsJson: JSON.stringify(["PHI","WAS","BUF","KC"]),
      requireFinalistHomeLoss: true,
      requireHomeLossCount: 8,
    },
  });

  const playerEmails: [string, string][] = [
    ["gary@demo.com","Gary"],
    ["mike@demo.com","Mike"],
    ["josh@demo.com","Josh"],
    ["sara@demo.com","Sara"],
    ["linda@demo.com","Linda"],
  ];

  const players = [];
  for (const [em, nm] of playerEmails) {
    const u = await prisma.user.upsert({
      where: { email: em },
      update: { name: nm },
      create: { email: em, name: nm },
    });
    players.push(u);
    await prisma.leagueMember.upsert({
      where: { leagueId_userId: { leagueId: league.id, userId: u.id } },
      update: {},
      create: { leagueId: league.id, userId: u.id, role: MemberRole.PLAYER },
    });
  }

  const demoPicksByEmail: Record<string, DemoPick[]> = {
    [email]: [
      { week: 1, loser: "TEN", winner: "NO", outcome: PickOutcome.WIN },
      { week: 2, loser: "NYJ", winner: "DAL", outcome: PickOutcome.LOSS },
      { week: 3, loser: "NO", winner: "PHI", outcome: PickOutcome.WIN },
      { week: 4, loser: "IND", winner: "HOU", outcome: PickOutcome.WIN },
      { week: 5, loser: "TB",  winner: "ATL", outcome: PickOutcome.LOSS },
      { week: 6, loser: "NE",  winner: "MIA", outcome: PickOutcome.MISSED },
    ],
    "gary@demo.com": [
      { week: 1, loser: "TEN", winner: "NO", outcome: PickOutcome.WIN },
      { week: 2, loser: "DEN", winner: "KC", outcome: PickOutcome.WIN },
      { week: 3, loser: "NYG", winner: "PHI", outcome: PickOutcome.LOSS },
      { week: 4, loser: "NE",  winner: "BUF", outcome: PickOutcome.WIN },
      { week: 5, loser: "DET", winner: "DAL", outcome: PickOutcome.WIN },
      { week: 6, loser: "LV",  winner: "LAC", outcome: PickOutcome.LOSS },
    ],
    "mike@demo.com": [
      { week: 1, loser: "NYJ", winner: "DAL", outcome: PickOutcome.LOSS },
      { week: 2, loser: "TEN", winner: "NO", outcome: PickOutcome.WIN },
      { week: 3, loser: "IND", winner: "HOU", outcome: PickOutcome.WIN },
      { week: 4, loser: "TB",  winner: "ATL", outcome: PickOutcome.WIN },
      { week: 5, loser: "NE",  winner: "BUF", outcome: PickOutcome.WIN },
      { week: 6, loser: "MIA", winner: "NYJ", outcome: PickOutcome.MISSED },
    ],
    "josh@demo.com": [
      { week: 1, loser: "DEN", winner: "KC", outcome: PickOutcome.WIN },
      { week: 2, loser: "IND", winner: "HOU", outcome: PickOutcome.WIN },
      { week: 3, loser: "TB",  winner: "ATL", outcome: PickOutcome.LOSS },
      { week: 4, loser: "DET", winner: "DAL", outcome: PickOutcome.WIN },
      { week: 5, loser: "NO",  winner: "PHI", outcome: PickOutcome.LOSS },
      { week: 6, loser: "NYG", winner: "PHI", outcome: PickOutcome.LOSS },
    ],
    "sara@demo.com": [
      { week: 1, loser: "NE",  winner: "BUF", outcome: PickOutcome.WIN },
      { week: 2, loser: "DET", winner: "DAL", outcome: PickOutcome.WIN },
      { week: 3, loser: "TEN", winner: "NO", outcome: PickOutcome.WIN },
      { week: 4, loser: "DEN", winner: "KC", outcome: PickOutcome.WIN },
      { week: 5, loser: "NYJ", winner: "DAL", outcome: PickOutcome.WIN },
      { week: 6, loser: "TB",  winner: "ATL", outcome: PickOutcome.LOSS },
    ],
    "linda@demo.com": [
      { week: 1, loser: "DET", winner: "DAL", outcome: PickOutcome.WIN },
      { week: 2, loser: "NE",  winner: "BUF", outcome: PickOutcome.WIN },
      { week: 3, loser: "DEN", winner: "KC", outcome: PickOutcome.WIN },
      { week: 4, loser: "TEN", winner: "NO", outcome: PickOutcome.WIN },
      { week: 5, loser: "NYG", winner: "PHI", outcome: PickOutcome.LOSS },
      { week: 6, loser: "IND", winner: "HOU", outcome: PickOutcome.WIN },
    ],
  };

  const all = [demoUser, ...players];
  for (const u of all) {
    const picks = demoPicksByEmail[u.email] || [];
    for (const p of picks) {
      await prisma.pick.upsert({
        where: { seasonId_userId_week: { seasonId: season.id, userId: u.id, week: p.week } },
        update: { loserTeamAbbr: p.loser, winnerTeamAbbr: p.winner, outcome: p.outcome },
        create: { seasonId: season.id, userId: u.id, week: p.week, loserTeamAbbr: p.loser, winnerTeamAbbr: p.winner, outcome: p.outcome },
      });
    }
  }

  console.log("Seed complete. Demo login: demo@theloserpool.com / demo1234");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => prisma.$disconnect());
