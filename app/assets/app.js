/* App shell: routing, theme, sidebar, and small interactive behaviors. */

/* Gate check: this demo "paywall" is cosmetic (localStorage only, no real
   backend), but we still enforce it here so a direct link to this page
   bounces back to the access gate like the rest of the dashboard does. */
if (localStorage.getItem("aitc-unlocked") !== "true") {
  window.location.replace("./index.html");
}

const contentEl = document.getElementById("content");
const pageTitleEl = document.getElementById("pageTitle");
const navLinks = document.querySelectorAll(".nav-link");

function currentView() {
  const hash = location.hash.replace("#", "");
  return TITLES[hash] ? hash : "overview";
}

function render() {
  const view = currentView();
  pageTitleEl.textContent = TITLES[view];
  contentEl.innerHTML = Views[view]();
  navLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.view === view));
  renderIcons(contentEl);
  wireViewInteractions(view);
  contentEl.scrollTop = 0;
  // Close the sidebar automatically on small screens after navigating.
  if (window.innerWidth <= 900) closeSidebar();
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => {
  applySavedSettings();
  renderIcons(document);
  render();
  initTheme();
  initCommandPalette();
  initNotifications();
  initGlobalPlayerLinks();
  initModalDismiss();
});

/* ---------- Sidebar ---------- */
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("sidebarBackdrop");

function openSidebar() {
  sidebar.classList.add("is-open");
  backdrop.classList.add("is-visible");
}
function closeSidebar() {
  sidebar.classList.remove("is-open");
  backdrop.classList.remove("is-visible");
}
document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.contains("is-open") ? closeSidebar() : openSidebar();
});
backdrop.addEventListener("click", closeSidebar);

/* ---------- Theme ---------- */
const themeToggleBtn = document.getElementById("themeToggle");

function setTheme(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem("aitc-theme", mode);
  themeToggleBtn.innerHTML = `<i data-icon="${mode === "dark" ? "sun" : "moon"}"></i>`;
  renderIcons(themeToggleBtn);
  const settingsToggle = document.getElementById("settingsThemeToggle");
  if (settingsToggle) settingsToggle.checked = mode === "dark";
}

function initTheme() {
  const saved = localStorage.getItem("aitc-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(saved || (prefersDark ? "dark" : "light"));
}

themeToggleBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

/* ---------- Season selector (cosmetic) ---------- */
document.getElementById("seasonSelect").addEventListener("change", (e) => {
  showToast(`Showing stats for: ${e.target.value}`);
});

/* ---------- Sign out (cosmetic) ---------- */
document.getElementById("signOutBtn").addEventListener("click", () => {
  showToast("Signed out — locking the dashboard again.");
  localStorage.removeItem("aitc-unlocked");
  setTimeout(() => window.location.assign("./index.html"), 500);
});

/* ---------- Toast helper ---------- */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

/* ---------- Per-view interactive wiring ---------- */
function wireViewInteractions(view) {
  if (view === "player-stats") {
    const tabs = document.querySelectorAll("#statsTabs .tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        document.querySelectorAll("#statsTabPanels [data-panel]").forEach((p) => {
          p.hidden = p.dataset.panel !== tab.dataset.tab;
        });
      });
    });
  }

  if (view === "team") {
    const btn = document.getElementById("addPlayerBtn");
    if (btn) btn.addEventListener("click", openAddPlayerModal);
  }

  if (view === "live-hitting") {
    const list = document.getElementById("pbpList");

    function logPlay(batter, outcome) {
      if (list.querySelector(".muted")) list.innerHTML = "";
      const li = document.createElement("li");
      li.innerHTML = `<strong>${batter}</strong> — ${outcome}`;
      list.prepend(li);
      if (outcome === "HR") {
        const scoreEl = document.getElementById("homeScore");
        scoreEl.textContent = Number(scoreEl.textContent) + 1;
      }
    }

    function currentBatter() {
      const sel = document.getElementById("sprayBatterFilter");
      return sel ? sel.value : (DATA.hitting[0] ? DATA.hitting[0].name : "Batter");
    }

    PitchSequence.init(contentEl, {
      onAutoFinalize: (outcome) => {
        const batter = currentBatter();
        const label = outcome === "BB" ? "Walk" : "Strikeout";
        logPlay(batter, label);
        showToast(`${batter} ${outcome === "BB" ? "walks" : "strikes out"} — at-bat finalized.`);
      },
    });

    SprayChart.init(contentEl);

    const fieldSvg = contentEl.querySelector("#sprayFieldSvg");
    if (fieldSvg) {
      fieldSvg.addEventListener("click", () => {
        const last = DATA.hitLog[DATA.hitLog.length - 1];
        if (last) logPlay(last.batter, last.type);
        PitchSequence.reset();
      });
    }

    const quickChips = contentEl.querySelectorAll("#quickOutcomeChips .chip");
    const quickLabels = { BB: "Walk", K: "Strikeout", HBP: "Hit By Pitch" };
    quickChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const batter = currentBatter();
        const outcome = chip.dataset.outcome;
        logPlay(batter, quickLabels[outcome] || outcome);
        PitchSequence.reset();
      });
    });
  }

  if (view === "live-pitching") {
    const list = document.getElementById("pitchPbpList");
    PitchTracker.init(contentEl);

    const zoneSvg = contentEl.querySelector("#pitchZoneSvg");
    if (zoneSvg) {
      zoneSvg.addEventListener("click", () => {
        const last = DATA.pitchLog[DATA.pitchLog.length - 1];
        if (!last) return;
        const typeDef = DATA.pitchTypes.find((t) => t.key === last.type);
        if (list.querySelector(".muted")) list.innerHTML = "";
        const li = document.createElement("li");
        li.innerHTML = `<strong>${last.pitcher}</strong> — ${typeDef ? typeDef.label : last.type}${last.speed ? ` · ${last.speed} mph` : ""}`;
        list.prepend(li);
      });
    }
  }

  if (view === "pitching") {
    PitchTracker.init(contentEl);
    StatLeaders.init(contentEl, {
      selectId: "#pitchStatSelect",
      chartId: "#pitchLeaderboardChart",
      players: DATA.pitching,
      computeFn: computePitchStats,
      defs: DATA.pitchingStatDefs,
      barClass: "bar-fill-alt",
    });
  }

  if (view === "hitting") {
    SprayChart.init(contentEl);
    StatLeaders.init(contentEl, {
      selectId: "#hitStatSelect",
      chartId: "#hitLeaderboardChart",
      players: DATA.hitting,
      computeFn: computeHitStats,
      defs: DATA.hittingStatDefs,
    });
  }

  if (view === "settings") {
    const toggle = document.getElementById("settingsThemeToggle");
    if (toggle) {
      toggle.checked = document.documentElement.getAttribute("data-theme") === "dark";
      toggle.addEventListener("change", () => setTheme(toggle.checked ? "dark" : "light"));
    }
    const saveBtn = document.getElementById("saveSettingsBtn");
    if (saveBtn) saveBtn.addEventListener("click", saveSettings);
  }

  if (view === "reports") {
    contentEl.querySelectorAll("[data-export-report]").forEach((btn) => {
      btn.addEventListener("click", () => exportReport(Number(btn.dataset.exportReport)));
    });
  }

  if (view === "agents") {
    contentEl.querySelectorAll("[data-agent-chat]").forEach((btn) => {
      btn.addEventListener("click", () => openAgentChat(Number(btn.dataset.agentChat)));
    });
  }
}

/* ======================================================================
   Program settings persistence (team name / head coach / home field).
   Stored in localStorage only — no backend, same as the rest of this demo.
   ====================================================================== */
function applySavedSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("aitc-settings") || "null");
    if (saved) Object.assign(DATA.team, saved);
  } catch (e) {
    /* Ignore malformed/tampered storage and fall back to the defaults. */
  }
  updateBrandChrome();
}

function updateBrandChrome() {
  const coachEl = document.getElementById("coachNameDisplay");
  if (coachEl) coachEl.textContent = DATA.team.headCoach;
  const avatarEl = document.getElementById("coachAvatar");
  if (avatarEl) {
    avatarEl.textContent = DATA.team.headCoach
      .split(" ")
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }
}

function saveSettings() {
  const name = document.getElementById("settingsTeamName").value.trim() || DATA.team.name;
  const headCoach = document.getElementById("settingsHeadCoach").value.trim() || DATA.team.headCoach;
  const homeField = document.getElementById("settingsHomeField").value.trim() || DATA.team.homeField;
  Object.assign(DATA.team, { name, headCoach, homeField });
  localStorage.setItem("aitc-settings", JSON.stringify({ name, headCoach, homeField }));
  updateBrandChrome();
  showToast("Program details saved.");
}

/* ======================================================================
   Generic modal (player profiles, agent chat, add-player form).
   ====================================================================== */
const modalBackdrop = document.getElementById("modalBackdrop");
const modalPanel = document.getElementById("modalPanel");

function openModal(html) {
  modalPanel.innerHTML = html;
  modalBackdrop.hidden = false;
  renderIcons(modalPanel);
  modalPanel.querySelectorAll("[data-modal-close]").forEach((btn) => btn.addEventListener("click", closeModal));
}

function closeModal() {
  modalBackdrop.hidden = true;
  modalPanel.innerHTML = "";
}

function initModalDismiss() {
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!modalBackdrop.hidden) closeModal();
    if (!paletteBackdrop.hidden) closePalette();
    if (!notifPanel.hidden) closeNotifPanel();
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------- Player profile modal ---------- */
function initGlobalPlayerLinks() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".player-link");
    if (btn) openPlayerProfile(btn.dataset.player);
  });
}

function openPlayerProfile(name) {
  const rosterEntry = DATA.roster.find((p) => p.name === name);
  const hitEntry = DATA.hitting.find((p) => p.name === name);
  const pitchEntry = DATA.pitching.find((p) => p.name === name);
  const hit = hitEntry ? computeHitStats(hitEntry) : null;
  const pitch = pitchEntry ? computePitchStats(pitchEntry) : null;
  const initials = name.split(" ").filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  let statGrid = "";
  if (hit) {
    statGrid += `
      <div class="profile-stat"><strong>${hit.avg.toFixed(3)}</strong><span>AVG</span></div>
      <div class="profile-stat"><strong>${hit.ops.toFixed(3)}</strong><span>OPS</span></div>
      <div class="profile-stat"><strong>${hit.hr}</strong><span>HR</span></div>
      <div class="profile-stat"><strong>${hit.rbi}</strong><span>RBI</span></div>
      <div class="profile-stat"><strong>${hit.sb}</strong><span>SB</span></div>
      <div class="profile-stat"><strong>${hit.so}</strong><span>SO</span></div>`;
  }
  if (pitch) {
    statGrid += `
      <div class="profile-stat"><strong>${pitch.era.toFixed(2)}</strong><span>ERA</span></div>
      <div class="profile-stat"><strong>${pitch.whip.toFixed(2)}</strong><span>WHIP</span></div>
      <div class="profile-stat"><strong>${pitch.so}</strong><span>SO</span></div>
      <div class="profile-stat"><strong>${pitch.ip.toFixed(1)}</strong><span>IP</span></div>
      <div class="profile-stat"><strong>${pitch.w}-${pitch.l}</strong><span>W-L</span></div>
      <div class="profile-stat"><strong>${pitch.sv}</strong><span>SV</span></div>`;
  }

  // AVG-vs-team-average comparison only makes sense for hitters.
  let compareHtml = "";
  if (hit) {
    const hitters = DATA.hitting.map(computeHitStats);
    const teamAvg = hitters.reduce((s, p) => s + p.h, 0) / hitters.reduce((s, p) => s + p.ab, 0);
    const maxAvg = Math.max(hit.avg, teamAvg, 0.001);
    compareHtml = `
      <div class="profile-compare">
        <div class="profile-compare-row">
          <span>${hit.name.split(" ")[0]}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${((hit.avg / maxAvg) * 100).toFixed(0)}%"></div></div>
          <span>${hit.avg.toFixed(3)}</span>
        </div>
        <div class="profile-compare-row">
          <span>Team avg</span>
          <div class="bar-track"><div class="bar-fill bar-fill-alt" style="width:${((teamAvg / maxAvg) * 100).toFixed(0)}%"></div></div>
          <span>${teamAvg.toFixed(3)}</span>
        </div>
      </div>`;
  }

  const metaBits = [];
  if (rosterEntry) metaBits.push(`#${rosterEntry.num}`, rosterEntry.pos, `Bats ${rosterEntry.bats}`, `Throws ${rosterEntry.throws}`, `Class of ${rosterEntry.grad}`);

  openModal(`
    <div class="modal-head">
      <div class="profile-head">
        <div class="profile-avatar">${initials}</div>
        <div>
          <h2>${name}</h2>
          <p class="profile-meta-line">${metaBits.join(" · ") || DATA.team.name}</p>
        </div>
      </div>
      <button class="modal-close" data-modal-close aria-label="Close"><i data-icon="x"></i></button>
    </div>
    ${statGrid ? `<div class="profile-stat-grid">${statGrid}</div>` : `<p class="muted">No season stats logged yet.</p>`}
    ${compareHtml}
  `);
}

/* ---------- Agent chat modal (canned demo responses, no live model) ---------- */
function openAgentChat(idx) {
  const agent = DATA.agents[idx];
  if (!agent) return;
  const insight = computeInsights().find((i) => i.agent === agent.name);
  const opener = insight ? insight.body : agent.desc;

  openModal(`
    <div class="modal-head">
      <div class="profile-head">
        <div class="profile-avatar"><i data-icon="${agent.icon}"></i></div>
        <div>
          <h2>${agent.name}</h2>
          <p class="profile-meta-line">${agent.desc}</p>
        </div>
      </div>
      <button class="modal-close" data-modal-close aria-label="Close"><i data-icon="x"></i></button>
    </div>
    <div class="chat-log" id="agentChatLog">
      <div class="chat-bubble from-agent">${opener}</div>
    </div>
    <form class="chat-form" id="agentChatForm">
      <input type="text" id="agentChatInput" placeholder="Ask ${agent.name} something…" autocomplete="off" />
      <button class="btn btn-primary btn-sm" type="submit"><i data-icon="send"></i></button>
    </form>
    <p class="chat-disclaimer">Concept demo — replies are illustrative, not a live AI model.</p>
  `);

  const form = document.getElementById("agentChatForm");
  const input = document.getElementById("agentChatInput");
  const log = document.getElementById("agentChatLog");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    log.insertAdjacentHTML("beforeend", `<div class="chat-bubble from-user">${escapeHtml(text)}</div>`);
    log.scrollTop = log.scrollHeight;
    input.value = "";
    const replies = [
      `Got it — I'll factor that into my next recommendation.`,
      `Noted. Based on this season's data: ${opener}`,
      `I'll keep monitoring that and flag anything that changes before the next game.`,
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];
    setTimeout(() => {
      log.insertAdjacentHTML("beforeend", `<div class="chat-bubble from-agent">${reply}</div>`);
      log.scrollTop = log.scrollHeight;
    }, 350);
  });
}

/* ---------- Add Player modal ---------- */
function openAddPlayerModal() {
  openModal(`
    <div class="modal-head">
      <div>
        <h2>Add Player</h2>
        <p class="profile-meta-line">Adds to this session's roster (demo only — not saved to a server).</p>
      </div>
      <button class="modal-close" data-modal-close aria-label="Close"><i data-icon="x"></i></button>
    </div>
    <form class="modal-form" id="addPlayerForm">
      <div class="modal-form-row">
        <label class="field"><span>Full name</span><input type="text" id="newPlayerName" required /></label>
        <label class="field"><span>Number</span><input type="number" id="newPlayerNum" min="0" max="99" required /></label>
      </div>
      <div class="modal-form-row">
        <label class="field"><span>Position</span><input type="text" id="newPlayerPos" placeholder="e.g. OF" required /></label>
        <label class="field"><span>Graduation year</span><input type="number" id="newPlayerGrad" min="2025" max="2032" value="2027" required /></label>
      </div>
      <div class="modal-form-row">
        <label class="field"><span>Bats</span><select id="newPlayerBats"><option>R</option><option>L</option><option>S</option></select></label>
        <label class="field"><span>Throws</span><select id="newPlayerThrows"><option>R</option><option>L</option></select></label>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-modal-close>Cancel</button>
        <button type="submit" class="btn btn-primary btn-sm"><i data-icon="user-plus"></i> Add to Roster</button>
      </div>
    </form>
  `);

  document.getElementById("addPlayerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newPlayerName").value.trim();
    if (!name) return;
    DATA.roster.push({
      num: Number(document.getElementById("newPlayerNum").value) || 0,
      name,
      pos: document.getElementById("newPlayerPos").value.trim() || "—",
      bats: document.getElementById("newPlayerBats").value,
      throws: document.getElementById("newPlayerThrows").value,
      grad: Number(document.getElementById("newPlayerGrad").value) || new Date().getFullYear(),
      avg: 0,
    });
    closeModal();
    render();
    showToast(`Added ${name} to the roster.`);
  });
}

/* ======================================================================
   Command palette (Ctrl/Cmd+K) — jump to a view, player, or opponent.
   ====================================================================== */
const paletteBackdrop = document.getElementById("paletteBackdrop");
const paletteInput = document.getElementById("paletteInput");
const paletteResults = document.getElementById("paletteResults");
let paletteItems = [];
let paletteIndex = 0;

function paletteCatalog() {
  const views = Object.keys(TITLES).map((key) => ({ kind: "View", icon: "grid", label: TITLES[key], href: `#${key}` }));
  const playerNames = [...new Set([...DATA.roster.map((p) => p.name), ...DATA.hitting.map((p) => p.name), ...DATA.pitching.map((p) => p.name)])];
  const players = playerNames.map((name) => ({ kind: "Player", icon: "users", label: name, action: () => openPlayerProfile(name) }));
  const opponents = DATA.opponentRosters.map((o) => ({ kind: "Opponent", icon: "search", label: o.team, href: "#opponents" }));
  return [...views, ...players, ...opponents];
}

function renderPaletteResults(query) {
  const q = query.trim().toLowerCase();
  const all = paletteCatalog();
  paletteItems = q ? all.filter((item) => item.label.toLowerCase().includes(q)) : all.slice(0, 8);
  paletteIndex = 0;

  if (!paletteItems.length) {
    paletteResults.innerHTML = `<li class="palette-empty">No matches for “${escapeHtml(query)}”.</li>`;
    return;
  }

  const groups = {};
  paletteItems.forEach((item, i) => {
    item._i = i;
    (groups[item.kind] = groups[item.kind] || []).push(item);
  });

  let html = "";
  Object.keys(groups).forEach((kind) => {
    html += `<li class="palette-group-label">${kind}s</li>`;
    groups[kind].forEach((item) => {
      html += `
        <li>
          <button type="button" class="palette-item${item._i === 0 ? " is-active" : ""}" data-palette-index="${item._i}">
            <i data-icon="${item.icon}"></i>
            <span>${item.label}</span>
            ${item.kind === "View" ? `<span class="hint">View</span>` : ""}
          </button>
        </li>`;
    });
  });
  paletteResults.innerHTML = html;
  renderIcons(paletteResults);
  paletteResults.querySelectorAll(".palette-item").forEach((btn) => {
    btn.addEventListener("click", () => runPaletteItem(Number(btn.dataset.paletteIndex)));
  });
}

function runPaletteItem(index) {
  const item = paletteItems[index];
  if (!item) return;
  closePalette();
  if (item.action) item.action();
  else if (item.href) location.hash = item.href;
}

function setActivePaletteIndex(next) {
  const items = paletteResults.querySelectorAll(".palette-item");
  if (!items.length) return;
  paletteIndex = (next + items.length) % items.length;
  items.forEach((el, idx) => el.classList.toggle("is-active", idx === paletteIndex));
  items[paletteIndex].scrollIntoView({ block: "nearest" });
}

function openPalette() {
  paletteBackdrop.hidden = false;
  paletteInput.value = "";
  renderPaletteResults("");
  setTimeout(() => paletteInput.focus(), 10);
}

function closePalette() {
  paletteBackdrop.hidden = true;
}

function initCommandPalette() {
  document.getElementById("searchTrigger").addEventListener("click", openPalette);
  paletteBackdrop.addEventListener("click", (e) => {
    if (e.target === paletteBackdrop) closePalette();
  });
  paletteInput.addEventListener("input", () => renderPaletteResults(paletteInput.value));
  paletteInput.addEventListener("keydown", (e) => {
    const items = paletteResults.querySelectorAll(".palette-item");
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActivePaletteIndex(paletteIndex + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActivePaletteIndex(paletteIndex - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (items.length) runPaletteItem(Number(items[paletteIndex].dataset.paletteIndex));
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      paletteBackdrop.hidden ? openPalette() : closePalette();
    }
  });
}

/* ======================================================================
   Notifications bell — computed alerts from season data (see computeNotifications
   in data.js). Read/unread state is session-only, no backend.
   ====================================================================== */
const notifToggle = document.getElementById("notifToggle");
const notifPanel = document.getElementById("notifPanel");
const notifList = document.getElementById("notifList");
const notifDot = document.getElementById("notifDot");
let notifUnread = true;

function renderNotifications() {
  const items = computeNotifications();
  notifList.innerHTML = items.length
    ? items
        .map(
          (n) => `
        <li class="${notifUnread ? "is-unread" : ""}">
          <div class="notif-icon"><i data-icon="${n.icon}"></i></div>
          <div class="notif-body"><strong>${n.title}</strong><span>${n.body}</span></div>
        </li>`
        )
        .join("")
    : `<li class="notif-empty">You're all caught up.</li>`;
  renderIcons(notifList);
  notifDot.hidden = !notifUnread;
}

function toggleNotifPanel(forceOpen) {
  const open = forceOpen !== undefined ? forceOpen : notifPanel.hidden;
  notifPanel.hidden = !open;
  notifToggle.setAttribute("aria-expanded", String(open));
  if (open) renderNotifications();
}

function closeNotifPanel() {
  toggleNotifPanel(false);
}

function initNotifications() {
  renderNotifications();
  notifToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleNotifPanel();
  });
  document.getElementById("notifMarkAllBtn").addEventListener("click", () => {
    notifUnread = false;
    renderNotifications();
  });
  document.addEventListener("click", (e) => {
    if (!notifPanel.hidden && !notifPanel.contains(e.target) && e.target !== notifToggle) closeNotifPanel();
  });
}

/* ======================================================================
   Report Center export — builds a printable summary and opens the
   browser print dialog (can be saved as PDF). No server round-trip.
   ====================================================================== */
function exportReport(idx) {
  const report = DATA.reports[idx];
  if (!report) return;

  const prevTitle = document.title;
  const section = document.createElement("section");
  section.className = "print-report print-only";
  section.innerHTML = buildPrintableReport(report);
  document.body.appendChild(section);
  document.title = report.title;

  const cleanup = () => {
    section.remove();
    document.title = prevTitle;
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  showToast(`Preparing "${report.title}" for print/export…`);
  setTimeout(() => window.print(), 80);
}

function buildPrintableReport(report) {
  const t = DATA.team;
  let body = "";

  if (report.type === "Team") {
    const hitters = DATA.hitting.map(computeHitStats);
    const teamAvg = hitters.reduce((s, p) => s + p.h, 0) / hitters.reduce((s, p) => s + p.ab, 0);
    body = `
      <p>Record: ${t.record.wins}-${t.record.losses} (${t.streak}) · ${t.division}</p>
      <p>Team batting average: ${teamAvg.toFixed(3)}</p>
      <table border="1" cellpadding="6">
        <thead><tr><th>Player</th><th>AVG</th><th>OBP</th><th>SLG</th><th>OPS</th></tr></thead>
        <tbody>${hitters.map((p) => `<tr><td>${p.name}</td><td>${p.avg.toFixed(3)}</td><td>${p.obp.toFixed(3)}</td><td>${p.slg.toFixed(3)}</td><td>${p.ops.toFixed(3)}</td></tr>`).join("")}</tbody>
      </table>`;
  } else if (report.type === "Opponent") {
    const opp = DATA.opponentIntel.find((o) => report.title.includes(o.team)) || DATA.opponentIntel[0];
    body = `<p>${opp.summary}</p><ul>${opp.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>`;
  } else if (report.type === "Player") {
    const name = report.title.split(":").pop().trim();
    const hitEntry = DATA.hitting.find((p) => p.name === name);
    const pitchEntry = DATA.pitching.find((p) => p.name === name);
    const h = hitEntry ? computeHitStats(hitEntry) : null;
    const pi = pitchEntry ? computePitchStats(pitchEntry) : null;
    body = `
      ${h ? `<p>Hitting: ${h.avg.toFixed(3)} AVG / ${h.obp.toFixed(3)} OBP / ${h.slg.toFixed(3)} SLG, ${h.hr} HR, ${h.rbi} RBI</p>` : ""}
      ${pi ? `<p>Pitching: ${pi.era.toFixed(2)} ERA / ${pi.whip.toFixed(2)} WHIP across ${pi.ip.toFixed(1)} IP</p>` : ""}
      ${!h && !pi ? `<p>No logged stats for ${escapeHtml(name)} yet.</p>` : ""}`;
  } else {
    body = `<p>${DATA.pitching.map((p) => `${p.name}: ${p.ip.toFixed(1)} IP logged this season.`).join("</p><p>")}</p>`;
  }

  return `
    <header style="margin-bottom:20px;">
      <h1 style="margin:0 0 4px;">${report.title}</h1>
      <p style="margin:0;color:#555;">${t.name} · ${report.type} Report · ${report.date}</p>
    </header>
    ${body}
    <footer style="margin-top:24px;font-size:11px;color:#888;">Generated from Ahead in the Count — concept demo, illustrative data only.</footer>
  `;
}
