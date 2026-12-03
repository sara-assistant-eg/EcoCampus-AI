/** Demo marketplace listings. Every seed listing is an illustrative example, not a real offer. */
export const WASTE_KEYS = ["organic", "agricultural", "plastic", "metal", "construction", "mixed"];
export const ZONE_KEYS = [
  "kimaDistrict", "elSaharyDistrict", "highDam", "nileWestBank", "aswanCorniche", "komOmbo",
  "edfu", "aswanIndustrial", "wadiAbbad", "lakeNasser", "heissa", "abuSimbel",
];

export const SEED_LISTINGS = [
  { id: "D-101", kind: "sell", waste: "agricultural", zone: "edfu", qty: 120, price: 15, party: { en: "Demo Farm A", ar: "مزرعة تجريبية أ" },
    title: { en: "Rice straw after harvest", ar: "قش أرز بعد الحصاد" },
    desc: { en: "Loose straw stacked at the field edge, ready for pickup by truck.", ar: "قش مكدّس على حافة الحقل وجاهز للتحميل بالشاحنات." }, date: "2026-07-30" },
  { id: "D-102", kind: "sell", waste: "plastic", zone: "nileWestBank", qty: 18, price: 210, party: { en: "Demo Collection Point", ar: "نقطة تجميع تجريبية" },
    title: { en: "Baled PET bottles", ar: "زجاجات PET مكبوسة" },
    desc: { en: "Sorted and baled, clean, stored under cover.", ar: "مفروزة ومكبوسة ونظيفة ومخزنة تحت سقف." }, date: "2026-07-29" },
  { id: "D-103", kind: "sell", waste: "metal", zone: "aswanIndustrial", qty: 40, price: 260, party: { en: "Demo Scrap Yard", ar: "ساحة خردة تجريبية" },
    title: { en: "Mixed scrap steel", ar: "خردة حديد مخلوطة" },
    desc: { en: "Offcuts and structural steel, mixed grades.", ar: "قصاصات وحديد إنشائي بدرجات مختلفة." }, date: "2026-07-29" },
  { id: "D-104", kind: "sell", waste: "construction", zone: "highDam", qty: 300, price: 6, party: { en: "Demo Contractor", ar: "مقاول تجريبي" },
    title: { en: "Crushed concrete", ar: "خرسانة مكسّرة" },
    desc: { en: "Crushed to 0-40 mm, suitable for road base.", ar: "مكسّرة بمقاس 0-40 مم وتصلح لأساس الطرق." }, date: "2026-07-28" },
  { id: "D-105", kind: "sell", waste: "organic", zone: "komOmbo", qty: 80, price: null, party: { en: "Demo Sugar Mill", ar: "مصنع سكر تجريبي" },
    title: { en: "Sugarcane bagasse", ar: "مصاصة قصب السكر" },
    desc: { en: "Available weekly during the season. Price is negotiable.", ar: "متاحة أسبوعياً خلال الموسم. السعر قابل للتفاوض." }, date: "2026-07-27" },
  { id: "D-201", kind: "buy", waste: "plastic", zone: "aswanCorniche", qty: 25, price: 190, party: { en: "Demo Recycler B", ar: "شركة تدوير تجريبية ب" },
    title: { en: "Looking for PET and HDPE", ar: "مطلوب PET وHDPE" },
    desc: { en: "Will collect from the seller. Clean, sorted material preferred.", ar: "نستلم من البائع. نفضّل مواد نظيفة ومفروزة." }, date: "2026-07-30" },
  { id: "D-202", kind: "buy", waste: "agricultural", zone: "aswanCorniche", qty: 100, price: 12, party: { en: "Demo Compost Plant", ar: "مصنع سماد تجريبي" },
    title: { en: "Crop residue for compost", ar: "مخلفات محاصيل لإنتاج السماد" },
    desc: { en: "Need steady supply, weekly delivery to our site.", ar: "نحتاج إمداداً منتظماً وتسليماً أسبوعياً إلى موقعنا." }, date: "2026-07-29" },
  { id: "D-203", kind: "buy", waste: "metal", zone: "aswanIndustrial", qty: 10, price: 240, party: { en: "Demo Smelter", ar: "مسبك تجريبي" },
    title: { en: "Buying scrap metal", ar: "شراء خردة معادن" },
    desc: { en: "Any quantity above 10 t. Pickup within 3 days.", ar: "أي كمية فوق 10 طن. الاستلام خلال 3 أيام." }, date: "2026-07-28" },
];

export const LS_LISTINGS = "ecocampus-market-listings";
export const LS_REQUESTS = "ecocampus-market-requests";

export function loadLocal(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
}
export function saveLocal(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}
