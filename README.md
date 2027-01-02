# Bellan Digital

## Ahead in the Count

A concept recreation of a baseball performance-intelligence platform, plus a marketing landing page for it. No real company information is represented — these are design concepts only.

- 📣 **Site:** https://nickgiangregorio.github.io/Bellan-Digital/ — the marketing/landing page.
- 🔒 **App dashboard:** https://nickgiangregorio.github.io/Bellan-Digital/app/ — sits behind a cosmetic "access gate" (pricing page + unlock form). Entering any access code/email or clicking "Start free trial" unlocks the dashboard for that browser.

The whole thing is one static HTML/CSS/JS site (no build step, no backend), automatically deployed to GitHub Pages on every push to `main` via [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml).

### Structure

- [`index.html`](index.html) / [`assets/`](assets) — the marketing landing page (root of the site).
- [`app/index.html`](app/index.html) — the "paywall" access gate in front of the dashboard (pricing tiers + unlock form).
- [`app/dashboard.html`](app/dashboard.html) / [`app/assets/`](app/assets) — the actual dashboard app. It redirects back to the gate if it hasn't been unlocked, and "Sign out" re-locks it.

⚠️ The gate is a client-side demo only — it stores an "unlocked" flag in the browser's `localStorage` and is not real authentication or billing (anyone can bypass it via dev tools). It exists purely to simulate a gated/premium product experience for this concept.

### Dashboard highlights

All "intelligence" below is computed client-side from mock data in [`app/assets/data.js`](app/assets/data.js) — there's no backend or live model behind it.

- **Command palette** (search button or `Ctrl/Cmd+K`) for jumping to any view or player.
- **Notifications** panel with rule-based alerts (streaks, workload flags, upcoming games).
- **Player profiles** — click any player name anywhere in the app for a combined hitting/pitching breakdown.
- **Agent chat** — a lightweight, illustrative chat modal with canned coaching-style replies.
- **Add Player** modal that writes into the in-memory roster and re-renders live.
- **Settings** (team name, head coach, home field) persisted to `localStorage` and reflected in the sidebar instantly.
- **Report Center** — one-click printable Team/Opponent/Player/Compliance reports via the browser's print dialog.

### Landing page highlights

- **Comparison** (`#compare`) and **testimonials** (`#testimonials`) sections to make the product's value concrete.
- Open Graph/Twitter meta tags with a generated preview image ([`assets/og-preview.svg`](assets/og-preview.svg)).
- Accessible mobile nav drawer (`aria-expanded`, Escape-to-close, focus return).

