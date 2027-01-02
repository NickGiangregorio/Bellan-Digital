/* Interactive pitch-location and batted-ball spray charts.
   Demo-only: logged points live in memory on DATA.pitchLog / DATA.hitLog
   (seeded with sample data) and reset on reload — there's no backend. */

const PitchTracker = (() => {
  const VB = 240;
  const ZONE = { x: 62, y: 50, w: 116, h: 140 };
  let selectedType = DATA.pitchTypes[0].key;
  let filterPitcher = "all";

  const typeInfo = (key) => DATA.pitchTypes.find((t) => t.key === key);
  const filteredLog = () => DATA.pitchLog.filter((p) => filterPitcher === "all" || p.pitcher === filterPitcher);
  const isStrike = (p) => p.x >= ZONE.x && p.x <= ZONE.x + ZONE.w && p.y >= ZONE.y && p.y <= ZONE.y + ZONE.h;

  function svgSkeleton() {
    const gx1 = ZONE.x + ZONE.w / 3;
    const gx2 = ZONE.x + (2 * ZONE.w) / 3;
    const gy1 = ZONE.y + ZONE.h / 3;
    const gy2 = ZONE.y + (2 * ZONE.h) / 3;
    return `
      <svg viewBox="0 0 ${VB} ${VB}" id="pitchZoneSvg" class="zone-svg">
        <rect x="1" y="1" width="${VB - 2}" height="${VB - 2}" rx="12" class="zone-outer"></rect>
        <rect x="${ZONE.x}" y="${ZONE.y}" width="${ZONE.w}" height="${ZONE.h}" class="zone-box"></rect>
        <line x1="${gx1}" y1="${ZONE.y}" x2="${gx1}" y2="${ZONE.y + ZONE.h}" class="zone-grid"></line>
        <line x1="${gx2}" y1="${ZONE.y}" x2="${gx2}" y2="${ZONE.y + ZONE.h}" class="zone-grid"></line>
        <line x1="${ZONE.x}" y1="${gy1}" x2="${ZONE.x + ZONE.w}" y2="${gy1}" class="zone-grid"></line>
        <line x1="${ZONE.x}" y1="${gy2}" x2="${ZONE.x + ZONE.w}" y2="${gy2}" class="zone-grid"></line>
        <text x="${VB / 2}" y="16" class="zone-caption">Catcher's view</text>
        <g id="pitchPointsLayer"></g>
      </svg>`;
  }

  function pointsMarkup() {
    return filteredLog()
      .map((p) => {
        const info = typeInfo(p.type);
        return `<circle cx="${p.x}" cy="${p.y}" r="6.5" fill="${info.color}" fill-opacity="0.88" stroke="rgba(0,0,0,0.35)" stroke-width="1"><title>${info.label} · ${p.speed ? p.speed + " mph" : ""}</title></circle>`;
      })
      .join("");
  }

  function dynamicMarkup() {
    const log = filteredLog();
    const total = log.length;
    const strikes = log.filter(isStrike).length;
    const statsHtml = `
      <div class="tracker-mini-stats">
        <div><strong>${total}</strong><span>Pitches logged</span></div>
        <div><strong>${total ? Math.round((strikes / total) * 100) : 0}%</strong><span>In the zone</span></div>
      </div>`;
    const legendHtml = DATA.pitchTypes
      .map((t) => `<li><span class="legend-dot" style="background:${t.color}"></span>${t.label} <strong>${log.filter((p) => p.type === t.key).length}</strong></li>`)
      .join("");
    return { statsHtml, legendHtml };
  }

  function renderDynamic(root) {
    root.querySelector("#pitchPointsLayer").innerHTML = pointsMarkup();
    const { statsHtml, legendHtml } = dynamicMarkup();
    root.querySelector("#pitchStats").innerHTML = statsHtml;
    root.querySelector("#pitchLegend").innerHTML = legendHtml;
  }

  function init(root) {
    selectedType = DATA.pitchTypes[0].key;
    const pitcherFilterEl = root.querySelector("#pitchPitcherFilter");
    filterPitcher = pitcherFilterEl.value || "all";
    root.querySelector("#pitchZoneWrap").innerHTML = svgSkeleton();

    const chips = root.querySelectorAll(".pitch-chip");
    chips.forEach((chip) => {
      chip.style.setProperty("--chip-color", typeInfo(chip.dataset.type).color);
      chip.classList.toggle("chip-selected", chip.dataset.type === selectedType);
      chip.addEventListener("click", () => {
        selectedType = chip.dataset.type;
        chips.forEach((c) => c.classList.toggle("chip-selected", c === chip));
      });
    });

    const svg = root.querySelector("#pitchZoneSvg");
    svg.addEventListener("click", (e) => {
      const rect = svg.getBoundingClientRect();
      const x = Math.max(4, Math.min(VB - 4, ((e.clientX - rect.left) / rect.width) * VB));
      const y = Math.max(4, Math.min(VB - 4, ((e.clientY - rect.top) / rect.height) * VB));
      const pitcherFilter = root.querySelector("#pitchPitcherFilter").value;
      const pitcher = pitcherFilter === "all" ? (DATA.pitching[0] ? DATA.pitching[0].name : "Unknown") : pitcherFilter;
      const baseSpeed = { FB: 87, CB: 70, SL: 79, CH: 75 }[selectedType] || 80;
      // A live-tracker speed input (if present on this view) overrides the randomized demo speed.
      const speedInput = root.querySelector("#pitchSpeedInput");
      const manualSpeed = speedInput ? Number(speedInput.value) : NaN;
      const speed = manualSpeed > 0 ? Math.round(manualSpeed) : baseSpeed + Math.round(Math.random() * 4 - 2);
      DATA.pitchLog.push({ pitcher, type: selectedType, x, y, speed });
      renderDynamic(root);
    });

    root.querySelector("#pitchPitcherFilter").addEventListener("change", (e) => {
      filterPitcher = e.target.value;
      renderDynamic(root);
    });

    root.querySelector("#clearPitchLogBtn").addEventListener("click", () => {
      DATA.pitchLog = DATA.pitchLog.filter((p) => filterPitcher !== "all" && p.pitcher !== filterPitcher);
      renderDynamic(root);
      if (typeof showToast === "function") showToast("Pitch log cleared.");
    });

    renderDynamic(root);
  }

  return { init };
})();

const SprayChart = (() => {
  const VB = 300;
  const HOME = { x: 150, y: 284 };
  const FENCE_RADIUS = 280;
  let selectedType = DATA.hitTypes[0].key;
  let filterBatter = "all";

  const typeInfo = (key) => DATA.hitTypes.find((t) => t.key === key);
  const filteredLog = () => DATA.hitLog.filter((h) => filterBatter === "all" || h.batter === filterBatter);

  function fieldSkeleton() {
    return `
      <svg viewBox="0 0 ${VB} ${VB}" id="sprayFieldSvg" class="field-svg">
        <rect x="0" y="0" width="${VB}" height="${VB}" class="field-sky"></rect>
        <path d="M${HOME.x},${HOME.y} L34,40 Q150,4 266,40 Z" class="field-grass"></path>
        <path d="M${HOME.x},${HOME.y} L34,40" class="field-foul-line"></path>
        <path d="M${HOME.x},${HOME.y} L266,40" class="field-foul-line"></path>
        <path d="M150,4 Q34,36 34,40" class="field-fence" fill="none"></path>
        <path d="M150,4 Q266,36 266,40" class="field-fence" fill="none"></path>
        <polygon points="${HOME.x},${HOME.y} 203,231 ${HOME.x},178 97,231" class="field-infield"></polygon>
        <circle cx="${HOME.x}" cy="${HOME.y}" r="5" class="field-home"></circle>
        <g id="hitPointsLayer"></g>
      </svg>`;
  }

  function pointsMarkup() {
    return filteredLog()
      .map((h) => {
        const info = typeInfo(h.type);
        const dist = Math.round((Math.hypot(h.x - HOME.x, h.y - HOME.y) / FENCE_RADIUS) * 330);
        return `<circle cx="${h.x}" cy="${h.y}" r="6" fill="${info.color}" fill-opacity="0.9" stroke="rgba(0,0,0,0.35)" stroke-width="1"><title>${info.label} · ~${dist} ft</title></circle>`;
      })
      .join("");
  }

  function dynamicMarkup() {
    const log = filteredLog();
    const total = log.length;
    const hrs = log.filter((h) => h.type === "HR").length;
    const avgDist = total
      ? Math.round(log.reduce((sum, h) => sum + (Math.hypot(h.x - HOME.x, h.y - HOME.y) / FENCE_RADIUS) * 330, 0) / total)
      : 0;
    const statsHtml = `
      <div class="tracker-mini-stats">
        <div><strong>${total}</strong><span>Balls in play</span></div>
        <div><strong>${avgDist ? avgDist + " ft" : "–"}</strong><span>Avg. distance</span></div>
        <div><strong>${hrs}</strong><span>Home runs</span></div>
      </div>`;
    const legendHtml = DATA.hitTypes
      .map((t) => `<li><span class="legend-dot" style="background:${t.color}"></span>${t.label} <strong>${log.filter((h) => h.type === t.key).length}</strong></li>`)
      .join("");
    return { statsHtml, legendHtml };
  }

  function renderDynamic(root) {
    root.querySelector("#hitPointsLayer").innerHTML = pointsMarkup();
    const { statsHtml, legendHtml } = dynamicMarkup();
    root.querySelector("#sprayStats").innerHTML = statsHtml;
    root.querySelector("#sprayLegend").innerHTML = legendHtml;
  }

  function init(root) {
    selectedType = DATA.hitTypes[0].key;
    const batterFilterEl = root.querySelector("#sprayBatterFilter");
    filterBatter = batterFilterEl.value || "all";
    root.querySelector("#sprayFieldWrap").innerHTML = fieldSkeleton();

    const chips = root.querySelectorAll(".hit-chip");
    chips.forEach((chip) => {
      chip.style.setProperty("--chip-color", typeInfo(chip.dataset.type).color);
      chip.classList.toggle("chip-selected", chip.dataset.type === selectedType);
      chip.addEventListener("click", () => {
        selectedType = chip.dataset.type;
        chips.forEach((c) => c.classList.toggle("chip-selected", c === chip));
      });
    });

    const svg = root.querySelector("#sprayFieldSvg");
    svg.addEventListener("click", (e) => {
      const rect = svg.getBoundingClientRect();
      const x = Math.max(6, Math.min(VB - 6, ((e.clientX - rect.left) / rect.width) * VB));
      const y = Math.max(6, Math.min(VB - 6, ((e.clientY - rect.top) / rect.height) * VB));
      const batterFilter = root.querySelector("#sprayBatterFilter").value;
      const batter = batterFilter === "all" ? (DATA.hitting[0] ? DATA.hitting[0].name : "Unknown") : batterFilter;
      DATA.hitLog.push({ batter, type: selectedType, x, y });
      renderDynamic(root);
    });

    root.querySelector("#sprayBatterFilter").addEventListener("change", (e) => {
      filterBatter = e.target.value;
      renderDynamic(root);
    });

    root.querySelector("#clearHitLogBtn").addEventListener("click", () => {
      DATA.hitLog = DATA.hitLog.filter((h) => filterBatter !== "all" && h.batter !== filterBatter);
      renderDynamic(root);
      if (typeof showToast === "function") showToast("Spray chart cleared.");
    });

    renderDynamic(root);
  }

  return { init };
})();

/* Seven-slot (expandable) pitch-sequence tracker used by the Live Hitting Tracker.
   Tracks pitch type, ball/strike call, and swing for every pitch of the current
   at-bat, derives the live count, and auto-finalizes on a walk or strikeout. */
const PitchSequence = (() => {
  let slots = [];
  let onAutoFinalize = null;
  let rootEl = null;

  function freshSlots(n = 7) {
    return Array.from({ length: n }, () => ({ type: null, call: null, swung: false }));
  }

  function countSummary() {
    const balls = slots.filter((s) => s.call === "Ball").length;
    const strikes = slots.filter((s) => s.call === "Strike").length;
    const pitches = slots.filter((s) => s.call).length;
    return { balls, strikes, pitches };
  }

  function slotMarkup(slot, i) {
    return `
      <div class="pitch-slot" data-slot="${i}">
        <span class="pitch-slot-num">${i + 1}</span>
        <div class="chip-row pitch-slot-types">
          ${DATA.pitchTypes.map((t) => `<button type="button" class="chip chip-sm pitch-chip${slot.type === t.key ? " chip-selected" : ""}" style="--chip-color:${t.color}" data-slot="${i}" data-type="${t.key}">${t.key}</button>`).join("")}
        </div>
        <div class="chip-row pitch-slot-call">
          <button type="button" class="chip chip-sm call-chip call-ball${slot.call === "Ball" ? " chip-selected" : ""}" data-slot="${i}" data-call="Ball">Ball</button>
          <button type="button" class="chip chip-sm call-chip call-strike${slot.call === "Strike" ? " chip-selected" : ""}" data-slot="${i}" data-call="Strike">Strike</button>
        </div>
        <label class="pitch-slot-swing">
          <input type="checkbox" class="swing-check" data-slot="${i}" ${slot.swung ? "checked" : ""} /> Swung
        </label>
      </div>`;
  }

  function render() {
    rootEl.querySelector("#pitchSeqSlots").innerHTML = slots.map(slotMarkup).join("");
    const { balls, strikes, pitches } = countSummary();
    rootEl.querySelector("#pitchSeqCount").textContent =
      `Count: ${Math.min(balls, 4)}-${Math.min(strikes, 3)} · ${pitches} pitch${pitches === 1 ? "" : "es"}`;
    wireSlotEvents();
  }

  function wireSlotEvents() {
    rootEl.querySelectorAll(".pitch-slot-types .pitch-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        slots[Number(chip.dataset.slot)].type = chip.dataset.type;
        render();
      });
    });
    rootEl.querySelectorAll(".call-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        slots[Number(chip.dataset.slot)].call = chip.dataset.call;
        render();
        checkAutoFinalize();
      });
    });
    rootEl.querySelectorAll(".swing-check").forEach((box) => {
      box.addEventListener("change", () => {
        slots[Number(box.dataset.slot)].swung = box.checked;
      });
    });
  }

  function checkAutoFinalize() {
    const { balls, strikes } = countSummary();
    if (strikes >= 3) {
      if (typeof onAutoFinalize === "function") onAutoFinalize("K");
      reset();
    } else if (balls >= 4) {
      if (typeof onAutoFinalize === "function") onAutoFinalize("BB");
      reset();
    }
  }

  function addSlot() {
    slots.push({ type: null, call: null, swung: false });
    render();
  }

  function reset() {
    slots = freshSlots(7);
    render();
  }

  function init(root, opts = {}) {
    rootEl = root;
    onAutoFinalize = opts.onAutoFinalize || null;
    slots = freshSlots(7);
    root.querySelector("#addPitchSlotBtn").addEventListener("click", addSlot);
    render();
  }

  return { init, reset };
})();

/* Generic toggleable stat leaderboard: fills a <select> from a stat-defs list and
   redraws a bar chart (sorted + scaled so the current leader gets the longest bar)
   whenever the selection changes. Used by the Hitting/Pitching Intelligence pages. */
const StatLeaders = (() => {
  function barWidths(values, lowerIsBetter) {
    const max = Math.max(...values);
    const min = Math.min(...values);
    return values.map((v) => {
      if (lowerIsBetter) {
        const range = max - min;
        return range > 0 ? ((max - v) / range) * 100 : 100;
      }
      return max > 0 ? (v / max) * 100 : 0;
    });
  }

  function init(root, opts) {
    const { selectId, chartId, players, computeFn, defs, barClass } = opts;
    const selectEl = root.querySelector(selectId);
    const chartEl = root.querySelector(chartId);
    selectEl.innerHTML = defs.map((d) => `<option value="${d.key}">${d.label}</option>`).join("");

    function draw() {
      const def = defs.find((d) => d.key === selectEl.value) || defs[0];
      const computed = players.map(computeFn);
      const values = computed.map((p) => Number(p[def.key]) || 0);
      const widths = barWidths(values, def.lowerIsBetter);
      const rows = computed
        .map((p, i) => ({ p, v: values[i], w: widths[i] }))
        .sort((a, b) => (def.lowerIsBetter ? a.v - b.v : b.v - a.v));

      chartEl.innerHTML = rows
        .map(({ p, v, w }) => `
          <div class="bar-row">
            <button type="button" class="player-link bar-label" data-player="${p.name}">${p.name}</button>
            <div class="bar-track"><div class="bar-fill ${barClass || ""}" style="width:${w.toFixed(0)}%"></div></div>
            <span class="bar-value">${def.decimals > 0 ? v.toFixed(def.decimals) : Math.round(v)}</span>
          </div>`)
        .join("");
    }

    selectEl.addEventListener("change", draw);
    draw();
  }

  return { init };
})();
