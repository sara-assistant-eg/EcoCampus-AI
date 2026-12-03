import {
  HOTSPOTS, CLAIMS, PLANS, WASTE_COMPOSITION, RISK_DISTRIBUTION,
  DETECTION_TREND, INSIGHTS,
} from "../utils/data.js";
import { tr } from "./lookup.js";

const en = (k) => tr("en", k);

/** Builds the plain-text knowledge sheet the AI model answers from (generated from the site's own data). */
export function buildContext() {
  const L = [];
  L.push("# EcoCampus AI: facts from the website itself");
  L.push(
    "EcoCampus AI is a PROTOTYPE of a platform concept. It shows how satellite imagery and AI models could detect, classify and value waste accumulations, and connect them to recovery claims by recycling companies, farms and authorities. All figures, sites, claims, companies and people on the site are ILLUSTRATIVE demo data, not real measurements. The contact form and claim form are demos and send/save nothing. The satellite pipeline and AI detection are a concept; there is no live satellite feed or trained model behind the demo."
  );
  L.push(`Tagline: ${en("hero.title1")}, ${en("hero.title2")}. Region shown: Nile Valley / Aswan, Egypt.`);
  L.push("\n## About");
  for (const k of ["mission", "vision", "technology", "impact"]) {
    L.push(`- ${en(`about.items.${k}.title`)}: ${en(`about.items.${k}.text`)}`);
  }
  L.push("\n## How it works (4 steps)");
  for (const k of ["capture", "analyze", "map", "claim"]) {
    L.push(`- ${en(`pipeline.steps.${k}.title`)}: ${en(`pipeline.steps.${k}.text`)}`);
  }
  L.push("\n## Features (8)");
  for (const k of ["satelliteMonitoring","aiDetection","classification","estimation","riskScoring","heatmap","claims","analytics"]) {
    L.push(`- ${en(`features.items.${k}.title`)}: ${en(`features.items.${k}.text`)}`);
  }
  L.push("\n## Dashboard pages (/dashboard)");
  L.push("Overview (KPIs and latest detections), Satellite Map (satellite/street layers, heatmap, markers), Hotspots (searchable, filterable table), Analytics (charts and AI insights), Claims (claims table and a demo claim form), Subscriptions (plans), Settings (profile, organization, notification toggles, reset demo data). The site is bilingual English/Arabic (RTL) with a language toggle.");
  L.push("\n## Live weather widget (top of /dashboard) - REAL DATA");
  L.push("Shows current temperature, conditions, humidity, wind, PM2.5 and PM10 for the Cairo University area in Cairo, from Open-Meteo.com (CC BY 4.0, non-commercial use only). It is real data, separate from the illustrative demo figures. Air quality in Egypt comes from a global model at about 45 km resolution, so it is approximate and not a local station reading. Responses are cached for 15 minutes.");
  L.push("\n## AI model page (/yolo) - WEAK DEMO MODEL");
  L.push("A page where you upload a drone or aerial photo and a YOLOv8n waste-detection model runs entirely in your browser (nothing is uploaded). The model was trained on public drone imagery (INS Waste-Dumpsites-DroneImagery, CC-BY-4.0), is not satellite and not Egypt. Held-out test: precision 32%, recall 36%, mAP50 23%. It finds some piles and misses many, so it is a prototype demo only and not used for the dashboard figures.");
  L.push("\n## Live Sentinel-2 page (/satellite) - REAL satellite data, informational index layers");
  L.push("Finds the latest low-cloud Sentinel-2 L2A scene (ESA/Copernicus via AWS Earth Search, 10 m, free, no key) for a chosen area (Aswan, Kima, Kom Ombo, Edfu, Cairo University) and reads the real pixels in the browser: true color, NDVI, NDBI, BSI. It shows scene id, date and tile cloud cover. Index layers (NDVI, NDBI, BSI) are informational only. A test on 15 OpenStreetMap-mapped landfills in Egypt found no index separated them from their surroundings reliably (best mean AUC 0.58, where 0.5 is chance), so none is a waste detector and none indicates anything about waste. 10 m pixels cannot show individual waste items. YOLOv8 and ResNet are drone-trained and are NOT applied to satellite imagery. Dashboard figures remain illustrative.");
  L.push("\n## Marketplace page (/marketplace) - DEMO");
  L.push("A prototype marketplace that links sellers (a farmer or anyone with waste) and buyers (recycling companies). A seller posts a listing: type (for sale or wanted), material (organic, agricultural, plastic, metal, construction, mixed), zone, quantity in tons, optional price per ton (empty means negotiable), title, name, contact and details. A buyer can search and filter listings by text, listing type, material and zone and use 'Contact / request' to send a request. When a listing is posted it shows matching opposite-side listings of the same material automatically. IMPORTANT LIMITS: the 8 listings tagged Demo are examples. Listings tagged Shared were posted by signed-in users, are stored in a shared database and are visible to everyone, but the contact field is visible only to signed-in users. Posting a listing and sending a request require signing in (free account). Requests are stored in the database and the listing owner can see them under 'My requests', but nobody is notified automatically. There is no identity verification, no ratings and no payments.");
  L.push("\n## Hotspots (illustrative). Volume in tons, value in USD");
  for (const h of HOTSPOTS) {
    L.push(`- ${h.id} | ${en(h.nameKey)} [Arabic: ${tr("ar", h.nameKey)}] | ${en(h.wasteTypeKey)} [${tr("ar", h.wasteTypeKey)}] | risk ${en("risk." + h.risk)} | status ${en("status." + h.status)} | ${h.volume} t | AI confidence ${h.confidence}% (illustrative) | est. value $${h.value} | detected ${h.detectedAt}`);
  }
  L.push("\n## Recovery claims (illustrative). Claimed by recycling/recovery organizations");
  for (const c of CLAIMS) {
    const h = HOTSPOTS.find((x) => x.id === c.hotspotId);
    L.push(`- ${c.id} | hotspot ${c.hotspotId} (${h ? en(h.nameKey) : ""}) | ${en(c.companyKey)} [Arabic: ${tr("ar", c.companyKey)}] | ${en("dashboard.claims.statuses." + c.status)} | ${c.volume} t | $${c.value} | ${c.date}`);
  }
  L.push("Partner organizations appearing in the demo data: " + [...new Set(CLAIMS.map((c) => en(c.companyKey)))].join(", ") + ".");
  L.push("\n## Waste composition (tons): " + WASTE_COMPOSITION.map((w) => `${en(w.wasteTypeKey)} ${w.value}`).join(", "));
  L.push("Risk distribution (% of sites): " + RISK_DISTRIBUTION.map((r) => `${en("risk." + r.riskKey)} ${r.value}%`).join(", "));
  L.push("Detections last 7 days (detected/recovered): " + DETECTION_TREND.map((d) => `${d.dayKey} ${d.detected}/${d.recovered}`).join(", "));
  L.push("Headline demo stats: 1,284+ illustrative sites, 2,400 km2 monitored area, $2.4M recoverable value, 94.6% illustrative precision.");
  L.push("\n## AI insights shown on the Analytics page");
  for (const i of INSIGHTS) L.push(`- ${tr("en", i.titleKey)}: ${tr("en", i.textKey)}`);
  L.push("\n## Subscription plans (illustrative, nothing can be bought)");
  for (const p of PLANS) {
    L.push(`- ${en(p.nameKey)}: $${p.price}/month${p.popular ? " (most popular)" : ""}: ${p.featureKeys.map(en).join("; ")}`);
  }
  L.push("\n## Contact details shown on the site");
  L.push(`Email ${en("contact.values.email")}, phone ${en("contact.values.phone")}, ${en("contact.values.address")}, response time ${en("contact.values.response")}. The contact form is a demo: nothing is sent.`);
  return L.join("\n");
}
