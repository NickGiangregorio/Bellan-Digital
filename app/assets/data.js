/* Mock / demo data for the local recreation. Not connected to any backend. */

const DATA = {
  team: {
    name: "Bellan Diamondbacks",
    headCoach: "Coach Carter",
    homeField: "Bellan Field #1",
    record: { wins: 14, losses: 6, ties: 0 },
    streak: "W4",
    division: "Metro League – 2nd place",
    nextGame: { opponent: "Harrison Hawks", date: "Jan 6, 2027", time: "4:30 PM", location: "Home" },
  },

  roster: [
    { num: 7, name: "Jalen Ortiz", pos: "SS", bats: "R", throws: "R", grad: 2027, avg: .345 },
    { num: 21, name: "Marcus Webb", pos: "P/1B", bats: "L", throws: "L", grad: 2026, avg: .298 },
    { num: 3, name: "Devon Price", pos: "OF", bats: "R", throws: "R", grad: 2028, avg: .311 },
    { num: 15, name: "Casey Nguyen", pos: "C", bats: "R", throws: "R", grad: 2027, avg: .275 },
    { num: 9, name: "Tyler Brooks", pos: "2B", bats: "S", throws: "R", grad: 2026, avg: .291 },
    { num: 24, name: "Ryan Kessler", pos: "3B", bats: "R", throws: "R", grad: 2028, avg: .255 },
    { num: 11, name: "Sam Patel", pos: "OF", bats: "L", throws: "L", grad: 2027, avg: .302 },
    { num: 18, name: "Austin Cole", pos: "P", bats: "R", throws: "R", grad: 2026, avg: .190 },
    { num: 5, name: "Mason Diaz", pos: "1B", bats: "L", throws: "R", grad: 2028, avg: .265 },
    { num: 30, name: "Eli Harmon", pos: "P", bats: "R", throws: "R", grad: 2027, avg: .176 },
  ],

  schedule: [
    { date: "Dec 14, 2026", opponent: "Lincoln Prep", location: "Away", result: "W 7-3", status: "final" },
    { date: "Dec 18, 2026", opponent: "Oakridge Catholic", location: "Home", result: "W 5-4", status: "final" },
    { date: "Dec 21, 2026", opponent: "West Valley", location: "Away", result: "L 2-6", status: "final" },
    { date: "Dec 27, 2026", opponent: "Summit Academy", location: "Home", result: "W 9-1", status: "final" },
    { date: "Jan 6, 2027", opponent: "Harrison Hawks", location: "Home", result: "", status: "upcoming" },
    { date: "Jan 10, 2027", opponent: "Riverside", location: "Away", result: "", status: "upcoming" },
    { date: "Jan 14, 2027", opponent: "Lincoln Prep", location: "Home", result: "", status: "upcoming" },
  ],

  /* Raw counting stats only — rate stats (AVG/OBP/SLG/ERA/WHIP/etc.) are
     derived at render time by computeHitStats()/computePitchStats() below,
     so there's a single source of truth and nothing can drift out of sync. */
  hitting: [
    { name: "Jalen Ortiz", g: 20, pa: 66, ab: 58, r: 19, h: 20, doubles: 5, triples: 1, hr: 3, rbi: 18, bb: 6, so: 9, sb: 11, cs: 3, hbp: 1, sf: 1, sh: 0, gdp: 1 },
    { name: "Devon Price", g: 20, pa: 68, ab: 61, r: 15, h: 19, doubles: 4, triples: 2, hr: 1, rbi: 12, bb: 5, so: 12, sb: 7, cs: 2, hbp: 1, sf: 1, sh: 0, gdp: 2 },
    { name: "Sam Patel", g: 19, pa: 59, ab: 53, r: 13, h: 16, doubles: 3, triples: 1, hr: 2, rbi: 14, bb: 5, so: 7, sb: 5, cs: 1, hbp: 0, sf: 1, sh: 0, gdp: 1 },
    { name: "Marcus Webb", g: 18, pa: 53, ab: 47, r: 14, h: 14, doubles: 2, triples: 0, hr: 4, rbi: 20, bb: 5, so: 11, sb: 2, cs: 0, hbp: 0, sf: 1, sh: 0, gdp: 2 },
    { name: "Tyler Brooks", g: 20, pa: 61, ab: 55, r: 10, h: 16, doubles: 2, triples: 1, hr: 0, rbi: 9, bb: 5, so: 8, sb: 9, cs: 2, hbp: 1, sf: 0, sh: 0, gdp: 1 },
    { name: "Casey Nguyen", g: 20, pa: 57, ab: 51, r: 8, h: 14, doubles: 3, triples: 0, hr: 1, rbi: 11, bb: 4, so: 10, sb: 1, cs: 0, hbp: 1, sf: 1, sh: 0, gdp: 3 },
    { name: "Mason Diaz", g: 19, pa: 55, ab: 49, r: 9, h: 13, doubles: 2, triples: 0, hr: 1, rbi: 8, bb: 5, so: 13, sb: 2, cs: 1, hbp: 0, sf: 1, sh: 0, gdp: 2 },
    { name: "Ryan Kessler", g: 20, pa: 57, ab: 51, r: 7, h: 13, doubles: 1, triples: 0, hr: 0, rbi: 7, bb: 4, so: 9, sb: 3, cs: 1, hbp: 1, sf: 1, sh: 0, gdp: 2 },
    { name: "Austin Cole", g: 14, pa: 24, ab: 21, r: 2, h: 4, doubles: 0, triples: 0, hr: 0, rbi: 2, bb: 2, so: 8, sb: 0, cs: 0, hbp: 0, sf: 0, sh: 1, gdp: 0 },
    { name: "Eli Harmon", g: 12, pa: 20, ab: 17, r: 1, h: 3, doubles: 0, triples: 0, hr: 0, rbi: 1, bb: 2, so: 7, sb: 0, cs: 0, hbp: 0, sf: 0, sh: 1, gdp: 0 },
  ],

  pitching: [
    { name: "Marcus Webb", g: 8, gs: 7, w: 4, l: 1, sv: 0, ip: 32.1, h: 24, r: 10, er: 8, hr: 2, bb: 10, so: 41, hbp: 2, bk: 0, wp: 3, bf: 136 },
    { name: "Austin Cole", g: 7, gs: 6, w: 3, l: 2, sv: 0, ip: 28.0, h: 26, r: 12, er: 11, hr: 3, bb: 14, so: 33, hbp: 1, bk: 0, wp: 2, bf: 128 },
    { name: "Eli Harmon", g: 6, gs: 5, w: 2, l: 2, sv: 0, ip: 24.2, h: 22, r: 11, er: 10, hr: 2, bb: 16, so: 27, hbp: 3, bk: 1, wp: 4, bf: 118 },
    { name: "Jalen Ortiz", g: 3, gs: 0, w: 1, l: 0, sv: 1, ip: 9.0, h: 6, r: 2, er: 2, hr: 0, bb: 3, so: 12, hbp: 0, bk: 0, wp: 0, bf: 38 },
  ],

  hittingStatDefs: [
    { key: "avg", label: "AVG", decimals: 3 },
    { key: "obp", label: "OBP", decimals: 3 },
    { key: "slg", label: "SLG", decimals: 3 },
    { key: "ops", label: "OPS", decimals: 3 },
    { key: "iso", label: "ISO", decimals: 3 },
    { key: "babip", label: "BABIP", decimals: 3 },
    { key: "h", label: "Hits", decimals: 0 },
    { key: "hr", label: "Home Runs", decimals: 0 },
    { key: "rbi", label: "RBI", decimals: 0 },
    { key: "r", label: "Runs", decimals: 0 },
    { key: "tb", label: "Total Bases", decimals: 0 },
    { key: "bb", label: "Walks", decimals: 0 },
    { key: "so", label: "Strikeouts", decimals: 0, lowerIsBetter: true },
    { key: "sb", label: "Stolen Bases", decimals: 0 },
    { key: "pa", label: "Plate Appearances", decimals: 0 },
  ],

  pitchingStatDefs: [
    { key: "era", label: "ERA", decimals: 2, lowerIsBetter: true },
    { key: "whip", label: "WHIP", decimals: 2, lowerIsBetter: true },
    { key: "fip", label: "FIP", decimals: 2, lowerIsBetter: true },
    { key: "so", label: "Strikeouts", decimals: 0 },
    { key: "k9", label: "K/9", decimals: 2 },
    { key: "bb9", label: "BB/9", decimals: 2, lowerIsBetter: true },
    { key: "h9", label: "H/9", decimals: 2, lowerIsBetter: true },
    { key: "hr9", label: "HR/9", decimals: 2, lowerIsBetter: true },
    { key: "kbb", label: "K/BB", decimals: 2 },
    { key: "w", label: "Wins", decimals: 0 },
    { key: "sv", label: "Saves", decimals: 0 },
    { key: "bb", label: "Walks", decimals: 0, lowerIsBetter: true },
  ],

  opponentRosters: [
    { team: "Harrison Hawks", players: 16, keyPlayer: "C. Ramirez (SS, .388 AVG)", scoutedOn: "Dec 20, 2026" },
    { team: "Riverside", players: 15, keyPlayer: "T. Okafor (P, 1.98 ERA)", scoutedOn: "Dec 15, 2026" },
    { team: "Lincoln Prep", players: 17, keyPlayer: "D. Walsh (OF, 6 HR)", scoutedOn: "Dec 10, 2026" },
    { team: "West Valley", players: 14, keyPlayer: "M. Hayes (1B, .365 AVG)", scoutedOn: "Dec 19, 2026" },
  ],

  opponentIntel: [
    {
      team: "Harrison Hawks",
      summary: "Aggressive early-count swingers. Weak against off-speed away. Bullpen thins after the 5th inning.",
      tags: ["First-pitch swingers", "Attack the bullpen", "Soft hands at 2B"],
    },
    {
      team: "Riverside",
      summary: "Pitching-first program. Ace throws a hard sinker — expect ground-ball contact and situational bunting.",
      tags: ["Ground-ball heavy", "Bunts early", "Stretch for steals"],
    },
    {
      team: "Lincoln Prep",
      summary: "Power lineup top-to-bottom. Susceptible to pressure on the bases; catcher pop time is below average.",
      tags: ["Power threat", "Run early", "Shift the infield"],
    },
  ],

  reports: [
    { title: "Weekly Progress Report – Week 14", type: "Team", date: "Dec 28, 2026" },
    { title: "Scouting Report: Harrison Hawks", type: "Opponent", date: "Dec 29, 2026" },
    { title: "Player Development: Marcus Webb", type: "Player", date: "Dec 26, 2026" },
    { title: "Season Hitting Summary", type: "Team", date: "Dec 22, 2026" },
    { title: "Pitch Count & Arm Care Log", type: "Compliance", date: "Dec 20, 2026" },
  ],

  agents: [
    { name: "Lineup Architect", desc: "Builds optimal batting orders from recent performance and matchup data.", icon: "grid" },
    { name: "Scouting Analyst", desc: "Summarizes opponent tendencies into actionable scouting notes.", icon: "search" },
    { name: "Bullpen Advisor", desc: "Monitors pitch counts and rest days to recommend who should throw next.", icon: "activity" },
    { name: "Development Coach", desc: "Flags players trending up or down and suggests focused drills.", icon: "trending-up" },
  ],

  standards: [
    { title: "Attendance & Punctuality", body: "Players arrive 30 minutes before first pitch, fully dressed and ready to stretch." },
    { title: "Pitch Count Safety", body: "No pitcher exceeds league-mandated daily/weekly pitch limits, tracked automatically." },
    { title: "Sportsmanship", body: "Respect umpires, opponents, and teammates at all times — no exceptions." },
    { title: "Academic Eligibility", body: "A 2.0 GPA minimum is required to remain active on the roster." },
  ],

  /* ---- Pitch location tracker (catcher's-view strike zone, 240x240 units) ---- */
  pitchTypes: [
    { key: "FB", label: "Fastball", color: "#ef4444" },
    { key: "CB", label: "Curveball", color: "#22c55e" },
    { key: "SL", label: "Slider", color: "#eab308" },
    { key: "CH", label: "Changeup", color: "#a16207" },
  ],
  pitchLog: [
    { pitcher: "Marcus Webb", type: "FB", x: 110, y: 88, speed: 88 },
    { pitcher: "Marcus Webb", type: "FB", x: 132, y: 102, speed: 90 },
    { pitcher: "Marcus Webb", type: "FB", x: 150, y: 70, speed: 89 },
    { pitcher: "Marcus Webb", type: "FB", x: 92, y: 120, speed: 87 },
    { pitcher: "Marcus Webb", type: "SL", x: 158, y: 150, speed: 79 },
    { pitcher: "Marcus Webb", type: "SL", x: 172, y: 162, speed: 80 },
    { pitcher: "Marcus Webb", type: "CH", x: 98, y: 168, speed: 75 },
    { pitcher: "Marcus Webb", type: "CH", x: 70, y: 176, speed: 74 },
    { pitcher: "Austin Cole", type: "FB", x: 120, y: 95, speed: 86 },
    { pitcher: "Austin Cole", type: "FB", x: 140, y: 80, speed: 85 },
    { pitcher: "Austin Cole", type: "CB", x: 180, y: 190, speed: 69 },
    { pitcher: "Austin Cole", type: "CB", x: 60, y: 60, speed: 70 },
    { pitcher: "Austin Cole", type: "CB", x: 200, y: 204, speed: 68 },
    { pitcher: "Austin Cole", type: "SL", x: 108, y: 140, speed: 78 },
    { pitcher: "Eli Harmon", type: "FB", x: 100, y: 110, speed: 83 },
    { pitcher: "Eli Harmon", type: "FB", x: 160, y: 118, speed: 84 },
    { pitcher: "Eli Harmon", type: "CH", x: 128, y: 184, speed: 73 },
    { pitcher: "Eli Harmon", type: "CB", x: 210, y: 50, speed: 67 },
  ],

  /* ---- Hitting spray chart (fair-territory field, 300x300 units) ---- */
  hitTypes: [
    { key: "1B", label: "Single", color: "#3b82f6" },
    { key: "2B", label: "Double", color: "#8b5cf6" },
    { key: "3B", label: "Triple", color: "#ec4899" },
    { key: "HR", label: "Home Run", color: "#ef4444" },
    { key: "Out", label: "Out", color: "#9ca3af" },
  ],
  hitLog: [
    { batter: "Jalen Ortiz", type: "1B", x: 190, y: 220 },
    { batter: "Jalen Ortiz", type: "2B", x: 230, y: 130 },
    { batter: "Jalen Ortiz", type: "HR", x: 150, y: 25 },
    { batter: "Jalen Ortiz", type: "Out", x: 110, y: 200 },
    { batter: "Devon Price", type: "1B", x: 95, y: 215 },
    { batter: "Devon Price", type: "3B", x: 250, y: 70 },
    { batter: "Devon Price", type: "Out", x: 150, y: 90 },
    { batter: "Sam Patel", type: "1B", x: 170, y: 235 },
    { batter: "Sam Patel", type: "2B", x: 60, y: 110 },
    { batter: "Sam Patel", type: "Out", x: 195, y: 160 },
    { batter: "Marcus Webb", type: "HR", x: 80, y: 60 },
    { batter: "Marcus Webb", type: "Out", x: 150, y: 250 },
    { batter: "Tyler Brooks", type: "1B", x: 130, y: 225 },
    { batter: "Tyler Brooks", type: "Out", x: 210, y: 195 },
  ],
};

/* ---- Derived MLB-style rate stats, computed from the raw counting stats above ---- */

/* Converts a baseball-notation IP (e.g. 24.2 == 24 and 2/3 innings) into outs recorded. */
function ipToOuts(ip) {
  const whole = Math.trunc(ip);
  const frac = Math.round((ip - whole) * 10); // .0 / .1 / .2 only
  return whole * 3 + frac;
}

function computeHitStats(p) {
  const singles = p.h - p.doubles - p.triples - p.hr;
  const tb = singles + p.doubles * 2 + p.triples * 3 + p.hr * 4;
  const avg = p.ab ? p.h / p.ab : 0;
  const obpDen = p.ab + p.bb + p.hbp + p.sf;
  const obp = obpDen ? (p.h + p.bb + p.hbp) / obpDen : 0;
  const slg = p.ab ? tb / p.ab : 0;
  const ops = obp + slg;
  const iso = slg - avg;
  const babipDen = p.ab - p.so - p.hr + p.sf;
  const babip = babipDen > 0 ? (p.h - p.hr) / babipDen : 0;
  return { ...p, singles, tb, avg, obp, slg, ops, iso, babip };
}

function computePitchStats(p) {
  const outs = ipToOuts(p.ip);
  const ipReal = outs / 3;
  const era = ipReal ? (p.er * 9) / ipReal : 0;
  const whip = ipReal ? (p.bb + p.h) / ipReal : 0;
  const k9 = ipReal ? (p.so * 9) / ipReal : 0;
  const bb9 = ipReal ? (p.bb * 9) / ipReal : 0;
  const h9 = ipReal ? (p.h * 9) / ipReal : 0;
  const hr9 = ipReal ? (p.hr * 9) / ipReal : 0;
  const kbb = p.bb ? p.so / p.bb : p.so;
  const fip = ipReal ? (13 * p.hr + 3 * (p.bb + p.hbp) - 2 * p.so) / ipReal + 3.1 : 0;
  return { ...p, outs, ipReal, era, whip, k9, bb9, h9, hr9, kbb, fip };
}

/* ---- "AI Coaching Agent" insights, derived purely from the stats above.
   These are simple rule-based summaries (not a real model) that power the
   Overview insight cards and the topbar notification bell. ---- */
function computeInsights() {
  const hitters = DATA.hitting.map(computeHitStats);
  const pitchers = DATA.pitching.map(computePitchStats);
  const insights = [];

  const topOps = [...hitters].sort((a, b) => b.ops - a.ops)[0];
  if (topOps) {
    insights.push({
      agent: "Lineup Architect",
      icon: "grid",
      href: "#team",
      title: `Bat ${topOps.name} near the top of the order`,
      body: `Team-best ${topOps.ops.toFixed(3)} OPS this season (${topOps.avg.toFixed(3)} AVG / ${topOps.obp.toFixed(3)} OBP).`,
    });
  }

  const bestArm = [...pitchers].sort((a, b) => a.era - b.era)[0];
  if (bestArm) {
    insights.push({
      agent: "Bullpen Advisor",
      icon: "activity",
      href: "#pitching",
      title: `${bestArm.name} is trusted for high-leverage innings`,
      body: `${bestArm.ip.toFixed(1)} IP at a ${bestArm.era.toFixed(2)} ERA / ${bestArm.whip.toFixed(2)} WHIP this season.`,
    });
  }

  const nextOpp = DATA.team.nextGame.opponent;
  const scouting = DATA.opponentIntel.find((o) => o.team === nextOpp);
  if (scouting) {
    insights.push({
      agent: "Scouting Analyst",
      icon: "search",
      href: "#opponents",
      title: `${nextOpp} scouting report is ready`,
      body: scouting.summary,
    });
  }

  const needsReps = [...hitters].sort((a, b) => b.so / b.pa - a.so / a.pa)[0];
  if (needsReps) {
    insights.push({
      agent: "Development Coach",
      icon: "trending-up",
      href: "#player-stats",
      title: `${needsReps.name} could use extra reps`,
      body: `Striking out in ${Math.round((needsReps.so / needsReps.pa) * 100)}% of plate appearances — worth focused BP time this week.`,
    });
  }

  return insights;
}

function computeNotifications() {
  const hitters = DATA.hitting.map(computeHitStats);
  const pitchers = DATA.pitching.map(computePitchStats);
  const hot = [...hitters].sort((a, b) => b.avg - a.avg)[0];
  const workload = [...pitchers].sort((a, b) => b.ip - a.ip)[0];
  const n = DATA.team.nextGame;
  const compliance = DATA.reports.find((r) => r.type === "Compliance");

  const items = [
    { icon: "calendar", title: `Next game vs ${n.opponent}`, body: `${n.date} · ${n.time} · ${n.location}` },
  ];
  if (hot) items.push({ icon: "trending-up", title: `${hot.name} is hitting ${hot.avg.toFixed(3)}`, body: "Hot streak — consider moving up in the lineup." });
  if (workload) items.push({ icon: "activity", title: `${workload.name} workload check`, body: `${workload.ip.toFixed(1)} IP logged this season — confirm rest days before the next start.` });
  if (compliance) items.push({ icon: "file", title: compliance.title, body: `Updated ${compliance.date}.` });
  return items;
}
