# Smart Agriculture Dashboard

A single-page NB-IoT Precision Agriculture monitoring dashboard, built as a
university capstone project. React 19 + Vite + Tailwind CSS + shadcn-style
primitives + Recharts + Framer Motion + Lucide icons. No backend — all data
is simulated locally.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## What's inside

- **Header** — logo, title, live clock, and a live/paused connection badge.
- **Overview cards** — Temperature, Humidity, Soil Moisture, Soil pH, each
  with a mini sparkline and short-term trend.
- **History charts** — gradient area charts for all four metrics, built with
  Recharts, updating on the same interval as the cards.
- **Recent sensor readings** — a live-scrolling table with color-coded status.
- **Device status** — signal strength, battery, firmware, connection type.
- **Weather summary** — a small ambient-conditions widget.
- **Alerts** — prioritized notification cards (critical / warning / normal).

## Simulated data

`src/hooks/useSensorSimulation.js` nudges each metric slightly every 4
seconds within realistic agricultural ranges (see `src/data/mockData.js`),
so charts and the live table move the way a real NB-IoT field node would —
small drifts, not random jumps.

## Project structure

```
src/
  components/   UI building blocks (cards, charts, table, panels)
  data/         Mock data + sensor operating ranges
  hooks/        useSensorSimulation — the live-data engine
  pages/        Dashboard.jsx — composes the full page
  utils/        Small formatting/status helpers
```
