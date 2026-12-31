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

  if (view === "live") {
    const chips = document.querySelectorAll("#atbatOutcomes .chip");
    let selected = null;
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("chip-selected"));
        chip.classList.add("chip-selected");
        selected = chip.dataset.outcome;
      });
    });
    document.getElementById("logAtBatBtn").addEventListener("click", () => {
      const player = document.getElementById("atbatPlayer").value;
      if (!selected) {
        showToast("Pick an outcome before logging the at-bat.");
        return;
      }
      const list = document.getElementById("pbpList");
      if (list.querySelector(".muted")) list.innerHTML = "";
      const li = document.createElement("li");
      li.innerHTML = `<strong>${player}</strong> — ${selected}`;
      list.prepend(li);
      if (["HR", "1B", "2B", "3B", "BB"].includes(selected)) {
        const scoreEl = document.getElementById("homeScore");
        if (selected === "HR") scoreEl.textContent = Number(scoreEl.textContent) + 1;
      }
      chips.forEach((c) => c.classList.remove("chip-selected"));
      selected = null;
    });
  }

  if (view === "pitching") {
    PitchTracker.init(contentEl);
  }

  if (view === "hitting") {
    SprayChart.init(contentEl);
  }

  if (view === "settings") {
    const toggle = document.getElementById("settingsThemeToggle");
    if (toggle) {
      toggle.checked = document.documentElement.getAttribute("data-theme") === "dark";
      toggle.addEventListener("change", () => setTheme(toggle.checked ? "dark" : "light"));
    }
  }
}
