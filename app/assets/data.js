/* Mock / demo data for the local recreation. Not connected to any backend. */

const DATA = {
  team: {
    name: "Bellan Diamondbacks",
    record: { wins: 14, losses: 6, ties: 0 },
    streak: "W4",
    division: "Metro League – 2nd place",
    nextGame: { opponent: "Harrison Hawks", date: "Jan 6, 2027", time: "4:30 PM", location: "Home" },
  },

  roster: [
    { num: 7, name: "Jalen Ortiz", pos: "SS", bats: "R", throws: "R", grad: 2027, avg: .341 },
    { num: 21, name: "Marcus Webb", pos: "P/1B", bats: "L", throws: "L", grad: 2026, avg: .298 },
    { num: 3, name: "Devon Price", pos: "OF", bats: "R", throws: "R", grad: 2028, avg: .312 },
    { num: 15, name: "Casey Nguyen", pos: "C", bats: "R", throws: "R", grad: 2027, avg: .276 },
    { num: 9, name: "Tyler Brooks", pos: "2B", bats: "S", throws: "R", grad: 2026, avg: .289 },
    { num: 24, name: "Ryan Kessler", pos: "3B", bats: "R", throws: "R", grad: 2028, avg: .255 },
    { num: 11, name: "Sam Patel", pos: "OF", bats: "L", throws: "L", grad: 2027, avg: .301 },
    { num: 18, name: "Austin Cole", pos: "P", bats: "R", throws: "R", grad: 2026, avg: .190 },
    { num: 5, name: "Mason Diaz", pos: "1B", bats: "L", throws: "R", grad: 2028, avg: .264 },
    { num: 30, name: "Eli Harmon", pos: "P", bats: "R", throws: "R", grad: 2027, avg: .175 },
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

  hitting: [
    { name: "Jalen Ortiz", ab: 58, h: 20, hr: 3, rbi: 18, avg: .341, obp: .412, slg: .552 },
    { name: "Devon Price", ab: 61, h: 19, hr: 1, rbi: 12, avg: .312, obp: .388, slg: .442 },
    { name: "Sam Patel", ab: 53, h: 16, hr: 2, rbi: 14, avg: .301, obp: .375, slg: .471 },
    { name: "Marcus Webb", ab: 47, h: 14, hr: 4, rbi: 20, avg: .298, obp: .360, slg: .596 },
    { name: "Tyler Brooks", ab: 55, h: 16, hr: 0, rbi: 9, avg: .289, obp: .351, slg: .345 },
    { name: "Casey Nguyen", ab: 51, h: 14, hr: 1, rbi: 11, avg: .276, obp: .340, slg: .392 },
    { name: "Mason Diaz", ab: 49, h: 13, hr: 1, rbi: 8, avg: .264, obp: .330, slg: .367 },
    { name: "Ryan Kessler", ab: 51, h: 13, hr: 0, rbi: 7, avg: .255, obp: .318, slg: .314 },
  ],

  pitching: [
    { name: "Marcus Webb", ip: 32.1, w: 4, l: 1, era: 2.18, so: 41, bb: 10, whip: 0.96 },
    { name: "Austin Cole", ip: 28.0, w: 3, l: 2, era: 2.75, so: 33, bb: 14, whip: 1.11 },
    { name: "Eli Harmon", ip: 24.2, w: 2, l: 2, era: 3.42, so: 27, bb: 16, whip: 1.26 },
    { name: "Jalen Ortiz", ip: 9.0, w: 1, l: 0, era: 1.56, so: 12, bb: 3, whip: 0.89 },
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
