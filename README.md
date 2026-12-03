# EcoCampus AI

A **prototype** of a satellite waste-intelligence platform, with an English / Arabic (RTL) website, a dashboard, a demo marketplace and an AI chat assistant.

Live demo: https://eco-campus-ai.vercel.app/

> **Read this first.** EcoCampus AI is a concept demo. It does **not** detect waste from satellite images. The hotspots, volumes, confidence scores, KPIs and claims on the dashboard are illustrative sample data. See [What is real and what is illustrative](#what-is-real-and-what-is-illustrative).

## What is real and what is illustrative

| Part | Status |
| --- | --- |
| Website, dashboard UI, EN/AR (RTL) | Real, working code |
| Sign-up / sign-in (email + password) | **Real** (Supabase Auth, free plan). `/dashboard` requires login. Email confirmation is turned off, so emails are not verified |
| Live Sentinel-2 page `/satellite`: latest low-cloud scene (ESA/Copernicus via AWS Earth Search, 10 m), true color, NDVI, NDBI, BSI | **Real** imagery read in the browser, free, no key. Index layers are informational only: a test on 15 OpenStreetMap-mapped Egyptian landfills found no index separated them from their surroundings reliably (best mean AUC 0.58, 0.5 = chance). Not a detector. 10 m pixels cannot show individual waste items; drone-trained YOLOv8/ResNet are not applied to satellite imagery. |
| Weather and air quality widget (top of dashboard): Open-Meteo, Cairo University area | **Real** current data (CC BY 4.0, non-commercial use only). Egypt air quality comes from a ~45 km global model, so it is approximate. Cached 15 min. |
| Map imagery: "Satellite" (Esri) and "NASA daily" (NASA GIBS MODIS Terra true color, about 250 m per pixel) | **Real** imagery. Not high enough resolution to see waste piles |
| Waste hotspots, heatmap, volumes, AI confidence, KPIs, charts, claims, subscriptions, the profile name in the top bar | **Illustrative** sample data. No AI model detects anything |
| Chat assistant | Real LLM answers (Google Gemini free tier) with an offline rule-based fallback ("Basic mode"). Free-tier limits apply and can cause fallback |
| Marketplace | **Prototype.** The 8 seed listings are demo data. Listings posted by signed-in users are stored in Supabase and visible to everyone (contact field only to signed-in users); requests are stored and visible to the sender and the listing owner, with no notifications. No payments, no verification, no shared backend |

A banner on every page repeats that the data is illustrative.

## Features

- Landing page with About, Features, How it works and Contact sections.
- Dashboard: overview KPIs, satellite map, hotspots table, analytics charts, claims, subscriptions, settings (all with sample data).
- Map with Satellite (Esri), NASA daily (NASA GIBS), and Streets layers, heatmap and markers.
- Login page and protected dashboard.
- Marketplace at `/marketplace`: browse, search and filter offers and requests, post a listing, send a request, see automatic matches.
- Chat assistant (bottom corner) that knows the site, dashboard and marketplace, in English and Arabic.

## Tech stack

React 19, Vite 6, Tailwind CSS v4, React Router 7, Recharts, Leaflet + react-leaflet + leaflet.heat, Framer Motion, lucide-react, React Hook Form, `@supabase/supabase-js`. Chat API: a Vercel serverless function (`api/chat.js`) calling the Gemini API.

## Setup

Prerequisites: Node.js 18+.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. The site, map, marketplace and login work locally. The chat falls back to "Basic mode" unless the API route is running with a key (use `vercel dev` with the variable below).

| Command | Description |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |

### Environment variables

Set these in the hosting project (for example Vercel > Settings > Environment Variables). Never commit values.

| Name | Where | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | Server only (Vercel) | Key for the Gemini API used by `api/chat.js`. Without it the chat uses the offline fallback |
| `GEMINI_MODELS` | Server only, optional | Comma-separated model list to try in order. A default list is built in |

The Supabase project URL and publishable (public) key are in `src/auth/supabase.js`. They are meant to be public. To use your own project, replace them. Do not put a Supabase secret or service key in the client.

## Deployment

The repo is connected to Vercel. Every push to `master` deploys. `vercel.json` sets up the API function and single-page-app routing.

## Project structure

```
api/chat.js            # Serverless chat route (Gemini, server-side key)
src/
├── auth/              # Supabase client, AuthContext, RequireAuth
├── chat/              # Chat widget, knowledge base, offline bot
├── components/        # dashboard, sections, layout, ui
├── i18n/              # LanguageContext + EN/AR translations
├── market/            # Marketplace demo seeds
├── pages/             # Landing, dashboard, login, marketplace
├── styles/            # Tailwind v4 theme
└── utils/             # constants, sample data, helpers
```

## Known limits and next steps

- Real waste detection would need high-resolution imagery (for example Sentinel-2 or commercial) and a trained model. Not built.
- Marketplace listings and requests are shared via Supabase with row-level security, but there is no verification, notification or payment. The 8 seed listings are demo data.
- Chat depends on a free-tier API with rate limits.
- Email confirmation is off; turn it on (with a proper email sender) before real use.

See [Releases](https://github.com/sara-assistant-eg/EcoCampus-AI/releases) for the changelog.

## License

[MIT](LICENSE) © 2026 EcoCampus AI
