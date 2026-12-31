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
  renderIcons(document);
  render();
  initTheme();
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
    if (btn) btn.addEventListener("click", () => showToast("Add Player form would open here."));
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
  }
}
