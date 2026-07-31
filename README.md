# EcoCampus AI

Satellite-powered waste intelligence platform. EcoCampus AI uses satellite imagery and AI detection to map illegal waste hotspots, estimate their volume and environmental impact, and connect cleanup partners to verified claims — with a bilingual (English / Arabic, RTL) dashboard.

## Features

- **Satellite waste detection** — hotspots detected from orbital imagery with volume, confidence, and risk scoring
- **Interactive map** — satellite / street layer toggle, volume-weighted heatmap, category-colored markers with popup details
- **Analytics** — detection trends, waste composition, risk distribution, and monthly recovery value charts
- **Claims workflow** — submit and track cleanup claims against hotspots (under review → claimed → recovered)
- **Subscriptions** — tiered plans (Starter / Professional / Enterprise)
- **Bilingual UI** — full English and Arabic (RTL) translations with Cairo typeface

## Tech Stack

- [React 19](https://react.dev) + [Vite 6](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [React Router 7](https://reactrouter.com)
- [Recharts](https://recharts.org) — analytics charts
- [Leaflet](https://leafletjs.com) + [react-leaflet](https://react-leaflet.js.org) + [leaflet.heat](https://github.com/Leaflet/Leaflet.heat) — map, markers, heatmap
- [Framer Motion](https://www.framer.com/motion/) — animations
- [lucide-react](https://lucide.dev) — icons
- [React Hook Form](https://react-hook-form.com) — forms

## Getting Started

Prerequisites: Node.js 18+ (npm).

```bash
npm install
npm run dev
```

Open the dev server URL (default `http://localhost:5173`).

### Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the Vite dev server         |
| `npm run build`   | Production build to `dist/`       |
| `npm run preview` | Preview the production build      |

## Project Structure

```
src/
├── components/
│   ├── dashboard/        # Sidebar, TopNav, KPIs, hotspots table, map, charts
│   ├── sections/         # Landing page sections (Hero, Features, Pipeline, …)
│   └── ui/               # Badge, Card, Logo, buttons, inputs, modal
├── i18n/                 # LanguageContext + EN/AR translations
├── pages/                # Landing + dashboard pages
├── styles/               # Tailwind v4 theme
└── utils/                # constants, mock data, date helpers, hooks
```

## License

[MIT](LICENSE) © 2026 EcoCampus AI
