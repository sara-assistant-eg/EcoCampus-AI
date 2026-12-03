/**
 * Static content for the EcoCampus AI landing page.
 * All user-facing strings are translation keys resolved through `t()`.
 * Icon keys are mapped to lucide-react components inside the sections.
 */

export const NAV_LINKS = [
  { key: "home", labelKey: "nav.home", href: "/", external: false },
  { key: "about", labelKey: "nav.about", href: "#about" },
  { key: "features", labelKey: "nav.features", href: "#features" },
  { key: "dashboard", labelKey: "nav.dashboard", href: "/dashboard", external: false },
  { key: "marketplace", labelKey: "nav.marketplace", href: "/marketplace", external: true },
  { key: "yolo", labelKey: "nav.yolo", href: "/yolo", external: true },
  { key: "satellite", labelKey: "nav.satellite", href: "/satellite", external: true },
  { key: "contact", labelKey: "nav.contact", href: "#contact" },
];

export const HERO_STATS = [
  { value: "1,284+", labelKey: "hero.stats.sites" },
  { value: "2,400 km²", labelKey: "hero.stats.coverage" },
  { value: "$2.4M", labelKey: "hero.stats.value" },
  { value: "94.6%", labelKey: "hero.stats.accuracy" },
];

export const ABOUT_ITEMS = [
  { icon: "Target", titleKey: "about.items.mission.title", textKey: "about.items.mission.text" },
  { icon: "Eye", titleKey: "about.items.vision.title", textKey: "about.items.vision.text" },
  { icon: "Satellite", titleKey: "about.items.technology.title", textKey: "about.items.technology.text" },
  { icon: "Leaf", titleKey: "about.items.impact.title", textKey: "about.items.impact.text" },
];

export const FEATURES = [
  { icon: "Satellite", titleKey: "features.items.satelliteMonitoring.title", textKey: "features.items.satelliteMonitoring.text" },
  { icon: "ScanSearch", titleKey: "features.items.aiDetection.title", textKey: "features.items.aiDetection.text" },
  { icon: "Layers", titleKey: "features.items.classification.title", textKey: "features.items.classification.text" },
  { icon: "Ruler", titleKey: "features.items.estimation.title", textKey: "features.items.estimation.text" },
  { icon: "AlertTriangle", titleKey: "features.items.riskScoring.title", textKey: "features.items.riskScoring.text" },
  { icon: "Flame", titleKey: "features.items.heatmap.title", textKey: "features.items.heatmap.text" },
  { icon: "Handshake", titleKey: "features.items.claims.title", textKey: "features.items.claims.text" },
  { icon: "BarChart3", titleKey: "features.items.analytics.title", textKey: "features.items.analytics.text" },
];

export const FOOTER_LINKS = [
  {
    titleKey: "footer.quickLinks",
    links: [
      { labelKey: "footer.quick.home", href: "/" },
      { labelKey: "footer.quick.about", href: "#about" },
      { labelKey: "footer.quick.features", href: "#features" },
      { labelKey: "footer.quick.dashboard", href: "/dashboard" },
      { labelKey: "footer.quick.yolo", href: "/yolo" },
      { labelKey: "footer.quick.satellite", href: "/satellite" },
      { labelKey: "footer.quick.contact", href: "#contact" },
    ],
  },
  {
    titleKey: "footer.resources",
    links: [
      { labelKey: "footer.resourcesLinks.docs", href: "#" },
      { labelKey: "footer.resourcesLinks.api", href: "#" },
      { labelKey: "footer.resourcesLinks.report", href: "#" },
      { labelKey: "footer.resourcesLinks.careers", href: "#" },
      { labelKey: "footer.resourcesLinks.support", href: "#" },
    ],
  },
];

export const SOCIALS = [
  { icon: "Linkedin", label: "LinkedIn", href: "#" },
  { icon: "Twitter", label: "Twitter / X", href: "#" },
  { icon: "Facebook", label: "Facebook", href: "#" },
  { icon: "Instagram", label: "Instagram", href: "#" },
];
