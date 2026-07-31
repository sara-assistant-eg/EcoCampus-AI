/**
 * Dummy data powering the EcoCampus AI dashboard.
 * All user-visible strings are translation keys (resolved via `t()`);
 * coordinates are real places around Aswan, Egypt (24.0889° N, 32.8998° E).
 */

/** AI-detected waste hotspots from satellite imagery, ordered newest first. */
export const HOTSPOTS = [
  {
    id: "WS-1041",
    nameKey: "regions.kimaDistrict",
    coords: [24.1135, 32.908],
    wasteTypeKey: "waste.metal",
    risk: "critical",
    status: "under-review",
    volume: 2400,
    area: 18500,
    confidence: 96,
    value: 486000,
    detectedAt: "2026-07-30",
    imageKey: "images.kima",
  },
  {
    id: "WS-1040",
    nameKey: "regions.elSaharyDistrict",
    coords: [24.0955, 32.8885],
    wasteTypeKey: "waste.mixed",
    risk: "high",
    status: "detected",
    volume: 1120,
    area: 9200,
    confidence: 93,
    value: 142000,
    detectedAt: "2026-07-30",
    imageKey: "images.sahary",
  },
  {
    id: "WS-1039",
    nameKey: "regions.highDam",
    coords: [23.971, 32.877],
    wasteTypeKey: "waste.construction",
    risk: "low",
    status: "monitoring",
    volume: 480,
    area: 6100,
    confidence: 88,
    value: 61500,
    detectedAt: "2026-07-29",
    imageKey: "images.dam",
  },
  {
    id: "WS-1038",
    nameKey: "regions.nileWestBank",
    coords: [24.078, 32.872],
    wasteTypeKey: "waste.plastic",
    risk: "high",
    status: "under-review",
    volume: 860,
    area: 7800,
    confidence: 94,
    value: 172000,
    detectedAt: "2026-07-29",
    imageKey: "images.westBank",
  },
  {
    id: "WS-1037",
    nameKey: "regions.aswanCorniche",
    coords: [24.0889, 32.8998],
    wasteTypeKey: "waste.organic",
    risk: "medium",
    status: "claimed",
    volume: 320,
    area: 3400,
    confidence: 91,
    value: 28800,
    detectedAt: "2026-07-28",
    imageKey: "images.corniche",
  },
  {
    id: "WS-1036",
    nameKey: "regions.komOmbo",
    coords: [24.472, 32.947],
    wasteTypeKey: "waste.agricultural",
    risk: "medium",
    status: "claimed",
    volume: 2150,
    area: 24000,
    confidence: 97,
    value: 129000,
    detectedAt: "2026-07-28",
    imageKey: "images.komOmbo",
  },
  {
    id: "WS-1035",
    nameKey: "regions.edfu",
    coords: [24.978, 32.873],
    wasteTypeKey: "waste.agricultural",
    risk: "high",
    status: "detected",
    volume: 1680,
    area: 19500,
    confidence: 95,
    value: 100800,
    detectedAt: "2026-07-27",
    imageKey: "images.edfu",
  },
  {
    id: "WS-1034",
    nameKey: "regions.aswanIndustrial",
    coords: [24.129, 32.921],
    wasteTypeKey: "waste.metal",
    risk: "critical",
    status: "detected",
    volume: 3100,
    area: 26000,
    confidence: 96,
    value: 620000,
    detectedAt: "2026-07-27",
    imageKey: "images.industrial",
  },
  {
    id: "WS-1033",
    nameKey: "regions.wadiAbbad",
    coords: [24.43, 33.22],
    wasteTypeKey: "waste.construction",
    risk: "medium",
    status: "monitoring",
    volume: 720,
    area: 8900,
    confidence: 87,
    value: 92000,
    detectedAt: "2026-07-26",
    imageKey: "images.wadi",
  },
  {
    id: "WS-1032",
    nameKey: "regions.lakeNasser",
    coords: [24.05, 32.99],
    wasteTypeKey: "waste.plastic",
    risk: "high",
    status: "recovered",
    volume: 540,
    area: 5200,
    confidence: 92,
    value: 108000,
    detectedAt: "2026-07-25",
    imageKey: "images.lake",
  },
  {
    id: "WS-1031",
    nameKey: "regions.heissa",
    coords: [24.175, 32.845],
    wasteTypeKey: "waste.mixed",
    risk: "low",
    status: "recovered",
    volume: 260,
    area: 2700,
    confidence: 85,
    value: 33000,
    detectedAt: "2026-07-24",
    imageKey: "images.heissa",
  },
  {
    id: "WS-1030",
    nameKey: "regions.abuSimbel",
    coords: [22.345, 31.61],
    wasteTypeKey: "waste.organic",
    risk: "low",
    status: "recovered",
    volume: 190,
    area: 1900,
    confidence: 84,
    value: 17100,
    detectedAt: "2026-07-23",
    imageKey: "images.abuSimbel",
  },
];

/** Recovery claims submitted against hotspots by partner organizations. */
export const CLAIMS = [
  { id: "CL-2212", hotspotId: "WS-1036", companyKey: "companies.greenHarvest", status: "approved", volume: 1950, value: 117000, date: "2026-07-28" },
  { id: "CL-2211", hotspotId: "WS-1037", companyKey: "companies.oasisOrganic", status: "verified", volume: 300, value: 27000, date: "2026-07-29" },
  { id: "CL-2210", hotspotId: "WS-1034", companyKey: "companies.deltaMetals", status: "pending", volume: 2800, value: 560000, date: "2026-07-30" },
  { id: "CL-2209", hotspotId: "WS-1041", companyKey: "companies.upperEgypt", status: "pending", volume: 2200, value: 445000, date: "2026-07-30" },
  { id: "CL-2208", hotspotId: "WS-1035", companyKey: "companies.greenHarvest", status: "rejected", volume: 1500, value: 90000, date: "2026-07-25" },
  { id: "CL-2207", hotspotId: "WS-1032", companyKey: "companies.siwaPlastics", status: "approved", volume: 480, value: 96000, date: "2026-07-22" },
  { id: "CL-2206", hotspotId: "WS-1031", companyKey: "companies.cairoWaste", status: "approved", volume: 220, value: 28000, date: "2026-07-20" },
  { id: "CL-2205", hotspotId: "WS-1030", companyKey: "companies.oasisOrganic", status: "verified", volume: 150, value: 13500, date: "2026-07-18" },
];

/** Daily detection counts across the last 7 days. */
export const DETECTION_TREND = [
  { dayKey: "mon", detected: 38, recovered: 21 },
  { dayKey: "tue", detected: 44, recovered: 26 },
  { dayKey: "wed", detected: 41, recovered: 24 },
  { dayKey: "thu", detected: 52, recovered: 31 },
  { dayKey: "fri", detected: 58, recovered: 34 },
  { dayKey: "sat", detected: 49, recovered: 29 },
  { dayKey: "sun", detected: 43, recovered: 27 },
];

/** Estimated volume in tons per waste category. */
export const WASTE_COMPOSITION = [
  { wasteTypeKey: "waste.organic", value: 3240 },
  { wasteTypeKey: "waste.agricultural", value: 4510 },
  { wasteTypeKey: "waste.plastic", value: 1640 },
  { wasteTypeKey: "waste.metal", value: 5960 },
  { wasteTypeKey: "waste.construction", value: 1310 },
  { wasteTypeKey: "waste.mixed", value: 1980 },
];

/** Share of sites by environmental risk level. */
export const RISK_DISTRIBUTION = [
  { riskKey: "low", value: 24 },
  { riskKey: "medium", value: 38 },
  { riskKey: "high", value: 27 },
  { riskKey: "critical", value: 11 },
];

/** Estimated recoverable value (k$) vs. claimed value (k$), 2026. */
export const MONTHLY_VALUE = [
  { monthKey: "jan", value: 180, claimed: 60 },
  { monthKey: "feb", value: 210, claimed: 75 },
  { monthKey: "mar", value: 240, claimed: 90 },
  { monthKey: "apr", value: 275, claimed: 105 },
  { monthKey: "may", value: 310, claimed: 130 },
  { monthKey: "jun", value: 340, claimed: 150 },
  { monthKey: "jul", value: 380, claimed: 170 },
  { monthKey: "aug", value: 415, claimed: 190 },
  { monthKey: "sep", value: 395, claimed: 180 },
  { monthKey: "oct", value: 430, claimed: 210 },
  { monthKey: "nov", value: 460, claimed: 235 },
  { monthKey: "dec", value: 505, claimed: 270 },
];

/** Subscription plans offered on the dashboard. */
export const PLANS = [
  {
    id: "explorer",
    nameKey: "dashboard.subs.plans.explorer",
    price: 0,
    featureKeys: [
      "dashboard.subs.features.basicMap",
      "dashboard.subs.features.weeklyScan",
      "dashboard.subs.features.oneUser",
      "dashboard.subs.features.twoClaims",
      "dashboard.subs.features.communitySupport",
    ],
  },
  {
    id: "professional",
    nameKey: "dashboard.subs.plans.professional",
    price: 249,
    popular: true,
    featureKeys: [
      "dashboard.subs.features.realtime",
      "dashboard.subs.features.allLayers",
      "dashboard.subs.features.fiveUsers",
      "dashboard.subs.features.unlimitedClaims",
      "dashboard.subs.features.apiAccess",
      "dashboard.subs.features.prioritySupport",
    ],
  },
  {
    id: "enterprise",
    nameKey: "dashboard.subs.plans.enterprise",
    price: 999,
    featureKeys: [
      "dashboard.subs.features.dailyScan",
      "dashboard.subs.features.customArea",
      "dashboard.subs.features.unlimitedUsers",
      "dashboard.subs.features.historical",
      "dashboard.subs.features.dedicated",
      "dashboard.subs.features.sla",
    ],
  },
];

export const NOTIFICATIONS = [
  { id: 1, titleKey: "dashboard.notifs.detection", timeKey: "time.mins5", unread: true },
  { id: 2, titleKey: "dashboard.notifs.risk", timeKey: "time.hour1", unread: true },
  { id: 3, titleKey: "dashboard.notifs.digest", timeKey: "time.yesterday", unread: false },
];

export const INSIGHTS = [
  { titleKey: "dashboard.analytics.insightsItems.agricultureBelt.title", textKey: "dashboard.analytics.insightsItems.agricultureBelt.text" },
  { titleKey: "dashboard.analytics.insightsItems.plasticBanks.title", textKey: "dashboard.analytics.insightsItems.plasticBanks.text" },
  { titleKey: "dashboard.analytics.insightsItems.construction.title", textKey: "dashboard.analytics.insightsItems.construction.text" },
  { titleKey: "dashboard.analytics.insightsItems.informalDumps.title", textKey: "dashboard.analytics.insightsItems.informalDumps.text" },
];

/** Color per hotspot status, shared by badges, map pins and legends. */
export const STATUS_COLORS = {
  detected: "#0ea5e9",
  "under-review": "#f59e0b",
  claimed: "#8b5cf6",
  recovered: "#10b981",
  monitoring: "#64748b",
};

/** Color per waste category, used in charts and map markers. */
export const WASTE_TYPE_COLORS = {
  organic: "#7cb98d",
  agricultural: "#e3c567",
  plastic: "#629fad",
  metal: "#94a3b8",
  construction: "#f59e0b",
  mixed: "#c084fc",
};

/** Color per environmental risk level. */
export const RISK_COLORS = {
  low: "#10b981",
  medium: "#f59e0b",
  high: "#f97316",
  critical: "#ef4444",
};
