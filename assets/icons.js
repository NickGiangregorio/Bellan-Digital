/* Minimal hand-drawn icon set (24x24, stroke-based). No external dependency. */
const ICONS = {
  zap: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
  activity: '<path d="M3 12h4l2.5 7L14 5l2.5 7H21"/>',
  'bar-chart': '<path d="M4 20V10"/><path d="M12 20V4"/><path d="M20 20v-7"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.5-4.5"/>',
  cpu: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 1v2M15 1v2M9 21v2M15 21v2M1 9h2M1 15h2M21 9h2M21 15h2"/>',
  file: '<path d="M6 2.5h8l5 5V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1z"/><path d="M14 2.5V8h5"/>',
  shield: '<path d="M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6z"/>',
  check: '<path d="M4 12l6 6L20 6"/>',
  'arrow-right': '<path d="M4 12h16"/><path d="M14 6l6 6-6 6"/>',
  'arrow-up-right': '<path d="M6 18 18 6"/><path d="M8 6h10v10"/>',
  play: '<circle cx="12" cy="12" r="9.2"/><path d="M10 8.5l6 3.5-6 3.5z" fill="currentColor" stroke="none"/>',
  mail: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M3 6.5l9 6.5 9-6.5"/>',
  'chevron-down': '<path d="M5 8l7 7 7-7"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.1 6.6-5.8-3.1-5.8 3.1 1.1-6.6-4.8-4.6 6.6-.9z"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14c2.8.3 5 2.6 5 6"/>',
  'trending-up': '<path d="M3 17l6-6 4 4 8-9"/><path d="M14 6h7v7"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="0.8" fill="currentColor"/>',
  menu: '<path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/>',
  x: '<path d="M5 5l14 14"/><path d="M19 5L5 19"/>',
  flag: '<path d="M5 3v18"/><path d="M5 4h13l-3 4.5L18 13H5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  send: '<path d="M3 11l18-8-8 18-2-8z"/>',
  quote: '<path d="M7 7c-2.5 1.5-4 3.8-4 6.5 0 2.5 1.8 4.5 4.2 4.5 2 0 3.5-1.5 3.5-3.4 0-1.8-1.3-3.2-3-3.2-.3 0-.6 0-.8.1.2-1.8 1.6-3.4 3.6-4.3z"/><path d="M17 7c-2.5 1.5-4 3.8-4 6.5 0 2.5 1.8 4.5 4.2 4.5 2 0 3.5-1.5 3.5-3.4 0-1.8-1.3-3.2-3-3.2-.3 0-.6 0-.8.1.2-1.8 1.6-3.4 3.6-4.3z"/>',
};

function renderIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    const name = el.getAttribute('data-icon');
    if (!ICONS[name]) return;
    el.innerHTML = '';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.classList.add('icon-svg');
    svg.innerHTML = ICONS[name];
    el.replaceWith(svg);
    svg.setAttribute('data-icon', name);
  });
}
