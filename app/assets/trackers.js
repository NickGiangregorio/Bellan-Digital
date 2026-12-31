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
    filterPitcher = "all";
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
      DATA.pitchLog.push({ pitcher, type: selectedType, x, y, speed: baseSpeed + Math.round(Math.random() * 4 - 2) });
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
    filterBatter = "all";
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
