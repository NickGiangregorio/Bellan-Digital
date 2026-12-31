/* Builds the HTML markup for each view. Pure functions of DATA -> string. */

const TITLES = {
  overview: "Overview",
  team: "My Team",
  "player-stats": "Player Statistics",
  schedule: "Schedule",
  live: "Live Game Tracker",
  hitting: "Hitting",
  pitching: "Pitching",
  "opponent-rosters": "Opponent Rosters",
  opponents: "Opponent Intelligence",
  reports: "Report Center",
  agents: "Coaching Agents",
  standards: "Coaching Standards",
  settings: "Settings",
};

function statCard(label, value, sub, icon) {
  return `
    <div class="stat-card">
      <div class="stat-icon"><i data-icon="${icon}"></i></div>
      <div>
        <p class="stat-value">${value}</p>
        <p class="stat-label">${label}</p>
        ${sub ? `<p class="stat-sub">${sub}</p>` : ""}
      </div>
    </div>`;
}

function card(title, inner, extraClass = "") {
  return `
    <section class="card ${extraClass}">
      ${title ? `<div class="card-header"><h2>${title}</h2></div>` : ""}
      <div class="card-body">${inner}</div>
    </section>`;
}

const Views = {
  overview() {
    const t = DATA.team;
    const recentGames = DATA.schedule.filter((g) => g.status === "final").slice(-4).reverse();
    return `
      <div class="grid-stats">
        ${statCard("Record", `${t.record.wins}-${t.record.losses}`, t.division, "flag")}
        ${statCard("Current Streak", t.streak, "Last 4 games", "trending-up")}
        ${statCard("Team Batting Avg", ".288", "+.012 vs last month", "bar-chart")}
        ${statCard("Next Game", t.nextGame.opponent, `${t.nextGame.date} · ${t.nextGame.location}`, "calendar")}
      </div>

      <div class="grid-2">
        ${card("Recent Results", `
          <table class="table">
            <thead><tr><th>Date</th><th>Opponent</th><th>Location</th><th>Result</th></tr></thead>
            <tbody>
              ${recentGames.map(g => `
                <tr>
                  <td>${g.date}</td>
                  <td>${g.opponent}</td>
                  <td>${g.location}</td>
                  <td><span class="pill ${g.result.startsWith('W') ? 'pill-good' : 'pill-bad'}">${g.result}</span></td>
                </tr>`).join("")}
            </tbody>
          </table>
        `)}

        ${card("Top Performers", `
          <ul class="leader-list">
            ${DATA.hitting.slice(0,4).map((p,i) => `
              <li>
                <span class="leader-rank">${i+1}</span>
                <span class="leader-name">${p.name}</span>
                <span class="leader-value">${p.avg.toFixed(3)} AVG</span>
              </li>`).join("")}
          </ul>
        `)}
      </div>

      <div class="card">
        <div class="card-header"><h2>Welcome back, Coach</h2></div>
        <div class="card-body">
          <p class="muted">Here's where your program stands heading into the next game against
          <strong>${t.nextGame.opponent}</strong> on ${t.nextGame.date}. Review the scouting report
          in Opponent Intelligence, confirm your lineup, and check pitcher availability before first pitch.</p>
          <div class="quick-actions">
            <a class="btn btn-primary" href="#live"><i data-icon="activity"></i> Start Live Tracker</a>
            <a class="btn btn-ghost" href="#opponents"><i data-icon="search"></i> View Scouting Report</a>
            <a class="btn btn-ghost" href="#schedule"><i data-icon="calendar"></i> Full Schedule</a>
          </div>
        </div>
      </div>
    `;
  },

  team() {
    return card("Roster", `
      <div class="table-toolbar">
        <p class="muted">${DATA.roster.length} players · ${DATA.team.name}</p>
        <button class="btn btn-primary btn-sm" id="addPlayerBtn"><i data-icon="user-plus"></i> Add Player</button>
      </div>
      <table class="table">
        <thead><tr><th>#</th><th>Name</th><th>Position</th><th>Bats</th><th>Throws</th><th>Grad</th><th>AVG</th></tr></thead>
        <tbody>
          ${DATA.roster.map(p => `
            <tr>
              <td>${p.num}</td>
              <td><strong>${p.name}</strong></td>
              <td>${p.pos}</td>
              <td>${p.bats}</td>
              <td>${p.throws}</td>
              <td>${p.grad}</td>
              <td>${p.avg.toFixed(3)}</td>
            </tr>`).join("")}
        </tbody>
      </table>
    `);
  },

  "player-stats"() {
    return `
      <div class="tabs" id="statsTabs">
        <button class="tab active" data-tab="hitting">Hitting</button>
        <button class="tab" data-tab="pitching">Pitching</button>
      </div>
      <div id="statsTabPanels">
        <div data-panel="hitting">
          ${card(null, `
            <table class="table">
              <thead><tr><th>Player</th><th>AB</th><th>H</th><th>HR</th><th>RBI</th><th>AVG</th><th>OBP</th><th>SLG</th></tr></thead>
              <tbody>
                ${DATA.hitting.map(p => `
                  <tr>
                    <td><strong>${p.name}</strong></td>
                    <td>${p.ab}</td><td>${p.h}</td><td>${p.hr}</td><td>${p.rbi}</td>
                    <td>${p.avg.toFixed(3)}</td><td>${p.obp.toFixed(3)}</td><td>${p.slg.toFixed(3)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          `)}
        </div>
        <div data-panel="pitching" hidden>
          ${card(null, `
            <table class="table">
              <thead><tr><th>Player</th><th>IP</th><th>W</th><th>L</th><th>ERA</th><th>SO</th><th>BB</th><th>WHIP</th></tr></thead>
              <tbody>
                ${DATA.pitching.map(p => `
                  <tr>
                    <td><strong>${p.name}</strong></td>
                    <td>${p.ip}</td><td>${p.w}</td><td>${p.l}</td>
                    <td>${p.era.toFixed(2)}</td><td>${p.so}</td><td>${p.bb}</td><td>${p.whip.toFixed(2)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          `)}
        </div>
      </div>
    `;
  },

  schedule() {
    return card("Season Schedule", `
      <ul class="game-list">
        ${DATA.schedule.map(g => `
          <li class="game-row">
            <div class="game-date">
              <i data-icon="calendar"></i>
              <span>${g.date}</span>
            </div>
            <div class="game-opp">
              <strong>vs ${g.opponent}</strong>
              <span class="muted"><i data-icon="map-pin"></i> ${g.location}</span>
            </div>
            <div class="game-status">
              ${g.status === "final"
                ? `<span class="pill ${g.result.startsWith('W') ? 'pill-good' : 'pill-bad'}">${g.result}</span>`
                : `<span class="pill pill-upcoming">Upcoming</span>`}
            </div>
          </li>`).join("")}
      </ul>
    `);
  },

  live() {
    return `
      <div class="scoreboard">
        <div class="score-team">
          <p class="score-name">${DATA.team.name}</p>
          <p class="score-value" id="homeScore">4</p>
        </div>
        <div class="score-meta">
          <p class="inning">Top 6th</p>
          <p class="muted">vs ${DATA.team.nextGame.opponent}</p>
        </div>
        <div class="score-team">
          <p class="score-name">${DATA.team.nextGame.opponent}</p>
          <p class="score-value" id="awayScore">3</p>
        </div>
      </div>

      <div class="grid-2">
        ${card("Log an At-Bat", `
          <div class="atbat-form">
            <select id="atbatPlayer">
              ${DATA.roster.map(p => `<option>${p.name}</option>`).join("")}
            </select>
            <div class="chip-row" id="atbatOutcomes">
              ${["1B","2B","3B","HR","BB","K","Out","FC"].map(o => `<button class="chip" data-outcome="${o}">${o}</button>`).join("")}
            </div>
            <button class="btn btn-primary" id="logAtBatBtn"><i data-icon="check"></i> Log Result</button>
          </div>
        `)}

        ${card("Play-by-Play", `<ul class="pbp-list" id="pbpList"><li class="muted">No at-bats logged yet this session.</li></ul>`)}
      </div>
    `;
  },

  hitting() {
    const max = Math.max(...DATA.hitting.map(p => p.avg));
    return `
      ${card("Team Hitting Leaders", `
        <div class="bar-chart">
          ${DATA.hitting.map(p => `
            <div class="bar-row">
              <span class="bar-label">${p.name}</span>
              <div class="bar-track"><div class="bar-fill" style="width:${(p.avg/max*100).toFixed(0)}%"></div></div>
              <span class="bar-value">${p.avg.toFixed(3)}</span>
            </div>`).join("")}
        </div>
      `)}

      ${card("Spray Chart", `
        <div class="tracker-toolbar">
          <select id="sprayBatterFilter">
            <option value="all">All Batters</option>
            ${DATA.hitting.map(p => `<option value="${p.name}">${p.name}</option>`).join("")}
          </select>
          <div class="chip-row" id="hitTypeChips">
            ${DATA.hitTypes.map(t => `<button class="chip hit-chip" data-type="${t.key}">${t.label}</button>`).join("")}
          </div>
          <button class="btn btn-ghost btn-sm" id="clearHitLogBtn"><i data-icon="refresh-cw"></i> Clear</button>
        </div>
        <p class="muted tracker-hint">Pick a result, then click the field where the ball landed to build the spray chart.</p>
        <div class="tracker-layout">
          <div class="field-wrap" id="sprayFieldWrap"></div>
          <div class="tracker-side">
            <div id="sprayStats"></div>
            <ul class="tracker-legend" id="sprayLegend"></ul>
          </div>
        </div>
      `)}
    `;
  },

  pitching() {
    const max = Math.max(...DATA.pitching.map(p => p.so));
    return `
      ${card("Strikeout Leaders", `
        <div class="bar-chart">
          ${DATA.pitching.map(p => `
            <div class="bar-row">
              <span class="bar-label">${p.name}</span>
              <div class="bar-track"><div class="bar-fill bar-fill-alt" style="width:${(p.so/max*100).toFixed(0)}%"></div></div>
              <span class="bar-value">${p.so} SO</span>
            </div>`).join("")}
        </div>
      `)}

      ${card("Pitch Location Tracker", `
        <div class="tracker-toolbar">
          <select id="pitchPitcherFilter">
            <option value="all">All Pitchers</option>
            ${DATA.pitching.map(p => `<option value="${p.name}">${p.name}</option>`).join("")}
          </select>
          <div class="chip-row" id="pitchTypeChips">
            ${DATA.pitchTypes.map(t => `<button class="chip pitch-chip" data-type="${t.key}">${t.key}</button>`).join("")}
          </div>
          <button class="btn btn-ghost btn-sm" id="clearPitchLogBtn"><i data-icon="refresh-cw"></i> Clear</button>
        </div>
        <p class="muted tracker-hint">Select a pitch type, then click inside the zone to log exactly where it crossed the plate.</p>
        <div class="tracker-layout">
          <div class="zone-wrap" id="pitchZoneWrap"></div>
          <div class="tracker-side">
            <div id="pitchStats"></div>
            <ul class="tracker-legend" id="pitchLegend"></ul>
          </div>
        </div>
      `)}
    `;
  },

  "opponent-rosters"() {
    return `<div class="grid-cards">
      ${DATA.opponentRosters.map(o => card(o.team, `
        <p class="muted"><i data-icon="users"></i> ${o.players} rostered players</p>
        <p class="muted"><i data-icon="star"></i> Key player: ${o.keyPlayer}</p>
        <p class="muted"><i data-icon="clock"></i> Scouted ${o.scoutedOn}</p>
      `)).join("")}
    </div>`;
  },

  opponents() {
    return DATA.opponentIntel.map(o => card(o.team, `
      <p>${o.summary}</p>
      <div class="chip-row">${o.tags.map(t => `<span class="chip chip-static">${t}</span>`).join("")}</div>
    `)).join("");
  },

  reports() {
    return card("Generated Reports", `
      <ul class="report-list">
        ${DATA.reports.map(r => `
          <li class="report-row">
            <div class="report-icon"><i data-icon="file"></i></div>
            <div class="report-meta">
              <strong>${r.title}</strong>
              <span class="muted">${r.type} · ${r.date}</span>
            </div>
            <button class="btn btn-ghost btn-sm"><i data-icon="download"></i> Export</button>
          </li>`).join("")}
      </ul>
    `);
  },

  agents() {
    return `<div class="grid-cards">
      ${DATA.agents.map(a => card(null, `
        <div class="agent-icon"><i data-icon="${a.icon}"></i></div>
        <h3 class="agent-name">${a.name}</h3>
        <p class="muted">${a.desc}</p>
        <button class="btn btn-ghost btn-sm"><i data-icon="send"></i> Chat</button>
      `)).join("")}
    </div>`;
  },

  standards() {
    return card("Program Standards", `
      <ul class="standards-list">
        ${DATA.standards.map(s => `
          <li>
            <i data-icon="check"></i>
            <div><strong>${s.title}</strong><p class="muted">${s.body}</p></div>
          </li>`).join("")}
      </ul>
    `);
  },

  settings() {
    return `
      <div class="grid-2">
        ${card("Program Details", `
          <label class="field"><span>Team name</span><input type="text" value="${DATA.team.name}" /></label>
          <label class="field"><span>Head coach</span><input type="text" value="Coach Carter" /></label>
          <label class="field"><span>Home field</span><input type="text" value="Bellan Field #1" /></label>
          <button class="btn btn-primary btn-sm"><i data-icon="check"></i> Save Changes</button>
        `)}
        ${card("Preferences", `
          <div class="switch-row"><span>Dark mode</span><input type="checkbox" id="settingsThemeToggle" /></div>
          <div class="switch-row"><span>Email game summaries</span><input type="checkbox" checked /></div>
          <div class="switch-row"><span>Pitch-count alerts</span><input type="checkbox" checked /></div>
          <div class="switch-row"><span>Opponent scouting digests</span><input type="checkbox" /></div>
        `)}
      </div>
    `;
  },
};
