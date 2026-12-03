import { HOTSPOTS, CLAIMS, PLANS, WASTE_COMPOSITION, RISK_DISTRIBUTION } from "../utils/data.js";
import { tr, fmt } from "./lookup.js";

/* Offline fallback: a rule-based answerer that only uses the site's own content. */

export function normalize(s) {
  return String(s)
    .toLowerCase()
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[إأآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[؟?!.,،؛:;()"'\/]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export const isArabic = (s) => /[\u0600-\u06FF]/.test(s);

function has(text, kw) {
  const k = normalize(kw);
  if (/[a-z]/.test(k)) return new RegExp("(^| )" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(text);
  return text.includes(k);
}
const score = (text, kws) => kws.reduce((s, k) => (has(text, k) ? s + normalize(k).length : s), 0);

const ZONES = {
  "regions.kimaDistrict": ["kima", "كيما"],
  "regions.elSaharyDistrict": ["sahary", "sahari", "السحاري", "صحاري"],
  "regions.highDam": ["high dam", "السد العالي", "سد العالي"],
  "regions.nileWestBank": ["west bank", "الضفه الغربيه"],
  "regions.aswanCorniche": ["corniche", "الكورنيش", "كورنيش"],
  "regions.komOmbo": ["kom ombo", "كوم امبو"],
  "regions.edfu": ["edfu", "ادفو"],
  "regions.aswanIndustrial": ["industrial zone", "المنطقه الصناعيه", "الصناعيه"],
  "regions.wadiAbbad": ["wadi abbad", "وادي العباد", "وادي عباد"],
  "regions.lakeNasser": ["lake nasser", "بحيره ناصر"],
  "regions.heissa": ["heissa", "هيصه"],
  "regions.abuSimbel": ["abu simbel", "ابو سمبل"],
};
const COMPANIES = {
  "companies.recycleNile": ["nile recycling", "النيل لاعاده التدوير"],
  "companies.greenHarvest": ["green harvest", "الحصاد الاخضر"],
  "companies.cairoWaste": ["cairo waste", "حلول القاهره"],
  "companies.deltaMetals": ["delta metals", "الدلتا للمعادن"],
  "companies.ecoConstruct": ["ecoconstruct", "eco construct", "مواد البناء البيئيه"],
  "companies.oasisOrganic": ["oasis organic", "الواحه العضويه"],
  "companies.siwaPlastics": ["siwa", "سيوه"],
  "companies.upperEgypt": ["upper egypt", "مصر العليا"],
};
const WASTES = {
  organic: ["organic", "عضوي"],
  agricultural: ["agricultur", "زراع", "residue", "مخلفات زراعيه"],
  plastic: ["plastic", "بلاستيك"],
  metal: ["metal", "معادن", "معدن"],
  construction: ["construction", "debris", "بناء", "انقاض"],
  mixed: ["mixed", "مختلط"],
};
const RISKS = { critical: ["critical", "حرج", "خطير", "خطيره"], high: ["high risk", "عالي", "عاليه"], medium: ["medium risk", "متوسط"], low: ["low risk", "منخفض"] };

const T = (lang, en, ar) => (lang === "ar" ? ar : en);
const money = (n, lang) => `$${fmt(n, lang)}`;
const ILLU = (lang) => T(lang, "(Illustrative demo data.)", "(بيانات توضيحية للنموذج التجريبي.)");

function describe(h, lang) {
  const z = tr(lang, h.nameKey), w = tr(lang, h.wasteTypeKey), r = tr(lang, "risk." + h.risk), s = tr(lang, "status." + h.status);
  return T(lang,
    `${h.id} · ${z}: ${w}, risk ${r}, status ${s}, about ${fmt(h.volume, lang)} tons, AI confidence ${h.confidence}%, estimated value ${money(h.value, lang)}, detected ${h.detectedAt}.`,
    `${h.id} · ${z}: ${w}، الخطورة ${r}، الحالة ${s}، حوالي ${fmt(h.volume, lang)} طن، ثقة الذكاء الاصطناعي ${h.confidence}%، القيمة التقديرية ${money(h.value, lang)}، تاريخ الاكتشاف ${h.detectedAt}.`);
}
const bullets = (arr) => arr.map((x) => "• " + x).join("\n");

const INTENTS = [
  { id: "greet", kw: ["hello", "hi ", "hey ", "good morning", "السلام", "اهلا", "مرحبا", "هاي", "صباح", "مساء"], w: 1 },
  { id: "thanks", kw: ["thanks", "thank you", "شكرا", "تسلم", "ميرسي"], w: 1 },
  { id: "real", kw: ["real", "fake", "demo", "prototype", "illustrative", "mock", "حقيقي", "حقيقيه", "تجريبي", "توضيحي", "وهمي", "فعلا", "بجد"], w: 1 },
  { id: "what", kw: ["what is", "about", "ecocampus", "platform", "explain", "ايه هو", "ايه هي", "ما هو", "ما هي", "منصه", "فكره", "نبذه", "تعريف", "عن المنصه", "الموقع ده"], w: 1 },
  { id: "how", kw: ["how does", "how it works", "how do", "steps", "pipeline", "process", "كيف", "ازاي", "بيشتغل", "تعمل", "خطوات", "طريقه"], w: 1 },
  { id: "features", kw: ["feature", "capabilit", "what can", "offer", "do you do", "مميزات", "ميزات", "خصائص", "امكانيات", "بيعمل ايه", "تقدم"], w: 1 },
  { id: "satellite", kw: ["satellite", "imagery", "orbit", "revisit", "قمر", "اقمار", "صناعي", "فضاء", "صور"], w: 1 },
  { id: "ai", kw: ["ai ", "artificial", "model", "detection", "detect", "accuracy", "precision", "confidence", "ذكاء", "اكتشاف", "دقه", "نموذج"], w: 1 },
  { id: "classify", kw: ["classif", "categor", "type of waste", "waste types", "تصنيف", "انواع", "فئات"], w: 1 },
  { id: "risk", kw: ["risk", "danger", "urgent", "priorit", "خطر", "خطوره", "اولويه"], w: 1 },
  { id: "map", kw: ["map", "heatmap", "heat map", "layer", "خريطه", "الخريطه", "حراريه"], w: 1 },
  { id: "analytics", kw: ["analytic", "chart", "trend", "insight", "composition", "statistic", "stats", "تحليل", "تحليلات", "رسوم", "احصائيات", "اتجاه", "مخطط"], w: 1 },
  { id: "hotspots", kw: ["hotspot", "site", "detected", "detection", "list", "waste sites", "مواقع", "بؤر", "بؤره", "نقاط", "مكتشف", "المواقع"], w: 1 },
  { id: "claims", kw: ["claim", "marketplace", "recover", "recovery", "مطالب", "مطالبه", "استرداد", "سوق"], w: 1 },
  { id: "partners", kw: ["partner", "recycl", "compan", "organization", "who buys", "farm", "شريك", "شركاء", "شركه", "شركات", "اعاده تدوير", "تدوير", "مزارع", "جهات"], w: 1 },
  { id: "plans", kw: ["plan", "price", "pricing", "cost", "subscription", "subscribe", "tier", "how much", "خطه", "خطط", "سعر", "اسعار", "اشتراك", "باقه", "باقات", "بكام", "تكلفه"], w: 1 },
  { id: "contact", kw: ["contact", "email", "phone", "reach", "demo request", "support", "تواصل", "ايميل", "بريد", "تليفون", "رقم", "اتصال", "دعم"], w: 1 },
  { id: "dashboard", kw: ["dashboard", "page", "settings", "overview", "لوحه", "داشبورد", "صفحات", "اعدادات"], w: 1 },
  { id: "language", kw: ["language", "arabic", "english", "rtl", "لغه", "عربي", "عربى", "انجليزي"], w: 1 },
  { id: "region", kw: ["region", "where", "coverage", "area", "egypt", "nile", "aswan", "منطقه", "فين", "اين", "مصر", "النيل", "اسوان", "تغطيه"], w: 1 },
  { id: "market", kw: ["marketplace", "market", "sell", "seller", "buyer", "buy", "listing", "post a", "السوق", "سوق", "بيع", "بائع", "مشتري", "اعلان", "إعلان", "اشتري", "نشر"], w: 2 },
  { id: "who", kw: ["who are you", "what can you", "help", "انت مين", "مين انت", "تقدر", "مساعده", "ساعدني"], w: 2 },
];

function topCounts(lang) {
  const total = HOTSPOTS.length;
  const vol = HOTSPOTS.reduce((s, h) => s + h.volume, 0);
  const val = HOTSPOTS.reduce((s, h) => s + h.value, 0);
  return { total, vol, val };
}

function answerFor(id, lang, text) {
  switch (id) {
    case "greet":
      return T(lang, "Hello! I can answer questions about EcoCampus AI: how it works, the detected sites, analytics, claims, recycling partners and plans. What would you like to know?", "أهلاً بيك! أقدر أجاوب عن منصة EcoCampus AI: طريقة عملها، المواقع المكتشفة، التحليلات، المطالبات، شركاء إعادة التدوير والخطط. تحب تعرف إيه؟");
    case "thanks":
      return T(lang, "You're welcome! Ask me anything else about the platform.", "العفو! اسألني أي سؤال تاني عن المنصة.");
    case "real":
      return T(lang, "EcoCampus AI is a prototype of a platform concept. Every site, number, claim, company and plan you see is illustrative demo data, not a real measurement. The forms are demos too: nothing is sent or saved. The satellite and AI pipeline is the idea being shown, it is not running live.", "EcoCampus AI نموذج تجريبي لفكرة منصة. كل المواقع والأرقام والمطالبات والشركات والخطط المعروضة بيانات توضيحية وليست قياسات حقيقية. النماذج (الفورم) تجريبية كمان: مفيش حاجة بتتبعت أو بتتحفظ. خط الأقمار الصناعية والذكاء الاصطناعي هو الفكرة المعروضة وليس شغال فعلياً.");
    case "what":
      return T(lang, `EcoCampus AI is a satellite waste-intelligence platform concept. It would use satellite imagery and AI to detect, classify and value waste accumulations in the Nile Valley (the demo focuses on Aswan), then connect each site to recyclers, farms and authorities who can claim and recover it. ${ILLU(lang)}`, `EcoCampus AI فكرة منصة لذكاء النفايات بالأقمار الصناعية. بتستخدم صور الأقمار الصناعية والذكاء الاصطناعي لاكتشاف تجمعات المخلفات وتصنيفها وتقدير قيمتها في وادي النيل (والنموذج مركّز على أسوان)، وبعدين تربط كل موقع بشركات إعادة التدوير والمزارع والجهات اللي تقدر تطالب بيه وتستردّه. ${ILLU(lang)}`);
    case "how":
      return T(lang, "It works in four steps:\n" + bullets([
        "Satellite Capture: high-resolution imagery of a region every 3–5 days.",
        "AI Analysis: in the concept, AI models detect waste accumulation and classify it by material.",
        "Intelligence Map: hotspots with volume, risk and value appear on an interactive satellite map.",
        "Recovery & Claims: recyclers, farmers and authorities claim sites and track recovery.",
      ]), "بيشتغل في أربع خطوات:\n" + bullets([
        "التقاط الأقمار الصناعية: صور عالية الدقة للمنطقة كل 3 إلى 5 أيام.",
        "تحليل الذكاء الاصطناعي: في الفكرة، النماذج بتكتشف تجمعات المخلفات وتصنفها حسب المادة.",
        "خريطة الذكاء: المواقع بحجمها وخطورتها وقيمتها بتظهر على خريطة قمر صناعي تفاعلية.",
        "الاسترداد والمطالبات: شركات التدوير والمزارعون والجهات بيطالبوا بالمواقع ويتابعوا الاسترداد.",
      ]));
    case "features":
      return T(lang, "The site presents eight capabilities:\n" + bullets(["Satellite monitoring", "AI detection", "Waste classification", "Volume and value estimation", "Environmental risk scoring", "Heatmap visualization", "Resource claims marketplace", "Analytics and insights"]), "الموقع بيعرض ثماني إمكانيات:\n" + bullets(["مراقبة بالأقمار الصناعية", "الاكتشاف بالذكاء الاصطناعي", "تصنيف المخلفات", "تقدير الحجم والقيمة", "تقييم الخطورة البيئية", "خريطة حرارية", "سوق مطالبات الموارد", "تحليلات ورؤى"]));
    case "satellite":
      return T(lang, "In the concept, high-resolution satellite imagery covers a region on a 3–5 day revisit cycle. The dashboard's Satellite Map lets you switch between satellite and street layers and show a heatmap or markers. The imagery here is a demo, there is no live satellite feed.", "في الفكرة، صور الأقمار الصناعية عالية الدقة بتغطي المنطقة كل 3 إلى 5 أيام. خريطة القمر الصناعي في لوحة التحكم تقدر تبدّل فيها بين طبقة القمر الصناعي والشوارع وتعرض الخريطة الحرارية أو العلامات. الصور هنا للعرض التجريبي ومفيش بث حي من قمر صناعي.");
    case "ai":
      return T(lang, "In the concept, AI models flag waste accumulations automatically and estimate volume, area and value. The confidence and precision numbers on the site (for example 94.6%) are illustrative, there is no trained model running behind this demo.", "في الفكرة، نماذج الذكاء الاصطناعي بتكتشف تجمعات المخلفات تلقائياً وتقدّر الحجم والمساحة والقيمة. أرقام الثقة والدقة في الموقع (مثل 94.6%) توضيحية، ومفيش نموذج مدرَّب شغال فعلياً وراء هذا العرض.");
    case "classify": {
      const names = ["organic", "agricultural", "plastic", "metal", "construction", "mixed"].map((k) => tr(lang, "waste." + k));
      return T(lang, `Every site is classified into six categories: ${names.join(", ")}.\nEstimated volume per category (tons): ` + WASTE_COMPOSITION.map((w) => `${tr(lang, w.wasteTypeKey)} ${fmt(w.value, lang)}`).join(", ") + ". " + ILLU(lang), `كل موقع بيتصنف في ست فئات: ${names.join("، ")}.\nالحجم التقديري لكل فئة (طن): ` + WASTE_COMPOSITION.map((w) => `${tr(lang, w.wasteTypeKey)} ${fmt(w.value, lang)}`).join("، ") + ". " + ILLU(lang));
    }
    case "risk":
      return T(lang, "Each site gets an environmental risk level (Low, Medium, High, Critical) so authorities can prioritize the most urgent cleanups. Share of sites: " + RISK_DISTRIBUTION.map((r) => `${tr(lang, "risk." + r.riskKey)} ${r.value}%`).join(", ") + ". " + ILLU(lang), "كل موقع بياخد مستوى خطورة بيئية (منخفض، متوسط، عالٍ، حرج) عشان الجهات تبدأ بأكتر الحالات إلحاحاً. نسبة المواقع: " + RISK_DISTRIBUTION.map((r) => `${tr(lang, "risk." + r.riskKey)} ${r.value}%`).join("، ") + ". " + ILLU(lang));
    case "map":
      return T(lang, "The Satellite Map page (Dashboard > Satellite Map) shows detected hotspots as markers colored by category, a volume-weighted heatmap, and a satellite/street layer toggle. Clicking a marker opens its details: volume, confidence, risk, estimated value and detection date.", "صفحة خريطة القمر الصناعي (لوحة التحكم > الخريطة) بتعرض المواقع المكتشفة كعلامات ملونة حسب الفئة، وخريطة حرارية حسب الحجم، وزر للتبديل بين القمر الصناعي والشوارع. ولما تضغط على علامة بتظهر تفاصيلها: الحجم والثقة والخطورة والقيمة التقديرية وتاريخ الاكتشاف.");
    case "analytics":
      return T(lang, "The Analytics page has four charts (detection trend for 7 days, waste composition, risk distribution, monthly recoverable vs claimed value) plus AI insights, for example that agricultural residue peaks about 3 weeks after harvest in the Edfu belt, and that plastic hotspots cluster near the riverbanks. All figures are illustrative.", "صفحة التحليلات فيها أربعة رسوم (اتجاه الاكتشاف لمدة 7 أيام، تركيب المخلفات، توزيع الخطورة، والقيمة القابلة للاسترداد مقابل المطالَب بها شهرياً) وكمان رؤى بالذكاء الاصطناعي، مثلاً إن المخلفات الزراعية بتبلغ ذروتها بعد الحصاد بحوالي 3 أسابيع في الحزام الزراعي بإدفو، وإن بؤر البلاستيك بتتجمع قرب ضفاف النيل. كل الأرقام توضيحية.");
    case "hotspots": {
      const { total, vol, val } = topCounts(lang);
      const crit = HOTSPOTS.filter((h) => h.risk === "critical");
      return T(lang, `The demo lists ${total} hotspots in the Aswan region with about ${fmt(vol, lang)} tons in total and an estimated value of ${money(val, lang)}. Critical ones: ${crit.map((h) => `${h.id} (${tr(lang, h.nameKey)})`).join(", ")}. Ask about a site by ID (e.g. WS-1041) or by zone name. ${ILLU(lang)}`, `العرض التجريبي فيه ${total} موقع في منطقة أسوان بإجمالي حوالي ${fmt(vol, lang)} طن وقيمة تقديرية ${money(val, lang)}. المواقع الحرجة: ${crit.map((h) => `${h.id} (${tr(lang, h.nameKey)})`).join("، ")}. اسألني عن موقع برقمه (مثل WS-1041) أو باسم المنطقة. ${ILLU(lang)}`);
    }
    case "claims": {
      const by = (s) => CLAIMS.filter((c) => c.status === s).length;
      return T(lang, `Claims let recycling companies, farms and authorities claim a detected hotspot and track it: Pending, Verified, Approved or Rejected. The demo has ${CLAIMS.length} claims (${by("approved")} approved, ${by("verified")} verified, ${by("pending")} pending, ${by("rejected")} rejected). The claim form is a demo and submits nothing. ${ILLU(lang)}`, `المطالبات بتخلّي شركات التدوير والمزارع والجهات تطالب بموقع مكتشف وتتابع حالته: قيد الانتظار، تم التحقق، موافق عليها أو مرفوضة. العرض فيه ${CLAIMS.length} مطالبات (${by("approved")} موافق عليها، ${by("verified")} تم التحقق، ${by("pending")} قيد الانتظار، ${by("rejected")} مرفوضة). نموذج المطالبة تجريبي ولا يرسل شيئاً. ${ILLU(lang)}`);
    }
    case "partners": {
      const names = [...new Set(CLAIMS.map((c) => tr(lang, c.companyKey)))];
      return T(lang, `The demo data shows these recovery partners making claims: ${names.join(", ")}. They are example organizations, not real partners. Recyclers, farms and authorities are the intended users of the claims workflow.`, `بيانات العرض فيها الجهات دي بتقدّم مطالبات استرداد: ${names.join("، ")}. دي مؤسسات أمثلة وليست شركاء حقيقيين. شركات التدوير والمزارع والجهات هم المستخدمون المقصودون لنظام المطالبات.`);
    }
    case "plans":
      return T(lang, "Three illustrative plans:\n" + PLANS.map((p) => `• ${tr(lang, p.nameKey)}: ${p.price === 0 ? "free" : "$" + p.price + "/month"} (${p.featureKeys.slice(0, 3).map((k) => tr(lang, k)).join(", ")}…)`).join("\n") + "\nNothing can actually be purchased in the prototype.", "ثلاث خطط توضيحية:\n" + PLANS.map((p) => `• ${tr(lang, p.nameKey)}: ${p.price === 0 ? "مجانية" : "$" + p.price + " شهرياً"} (${p.featureKeys.slice(0, 3).map((k) => tr(lang, k)).join("، ")}…)`).join("\n") + "\nمفيش شراء فعلي في النموذج التجريبي.");
    case "contact":
      return T(lang, `The contact section lists ${tr("en", "contact.values.email")}, ${tr("en", "contact.values.phone")} and "Nile Valley Regional HQ, Egypt". Note: this is a prototype, the contact form does not send or save anything.`, `قسم التواصل بيعرض ${tr("en", "contact.values.email")} و ${tr("en", "contact.values.phone")} و"المقر الإقليمي لوادي النيل، مصر". ملاحظة: ده نموذج تجريبي ونموذج التواصل لا يرسل ولا يحفظ أي شيء.`);
    case "dashboard":
      return T(lang, "The dashboard (Open Dashboard / /dashboard) has seven pages: Overview, Satellite Map, Hotspots, Analytics, Claims, Subscriptions and Settings.", "لوحة التحكم (/dashboard) فيها سبع صفحات: نظرة عامة، خريطة القمر الصناعي، المواقع، التحليلات، المطالبات، الاشتراكات والإعدادات.");
    case "language":
      return T(lang, "The site is fully bilingual: English and Arabic (right-to-left). Use the language toggle in the top bar. I answer in the language you write in.", "الموقع ثنائي اللغة بالكامل: إنجليزي وعربي (من اليمين لليسار). استخدم زر تبديل اللغة في الشريط العلوي. وأنا بجاوب بنفس لغة سؤالك.");
    case "region":
      return T(lang, "The demo focuses on the Nile Valley around Aswan, Egypt: Kima, El-Sahary, the High Dam perimeter, the Nile west bank, the Corniche, Kom Ombo, Edfu, Wadi Abbad, Lake Nasser north, Heissa and the Abu Simbel road. The headline stat is 2,400 km² of monitored area (illustrative).", "العرض التجريبي مركّز على وادي النيل حول أسوان، مصر: كيما، السحاري، محيط السد العالي، الضفة الغربية للنيل، الكورنيش، كوم أمبو، إدفو، وادي العباد، شمال بحيرة ناصر، هيصة وطريق أبو سمبل. والرقم الرئيسي 2,400 كم² منطقة مراقبة (توضيحي).");
    case "market":
      return T(lang, "The Marketplace page (/marketplace) is a demo that links sellers (farmers or anyone with waste) and buyers (recycling companies). Sellers post a listing with material, quantity, zone, price and contact. Buyers search and filter by text, type, material and zone, and send a request. Matching offers and requests of the same material show up automatically. Limits: the 8 Demo listings are examples. Listings tagged Shared come from signed-in users and everyone can see them (contact details only for signed-in users). Posting and sending a request need a free sign-in. Requests are saved and the owner sees them under My requests, but nobody is notified automatically. No payments or identity verification.", "صفحة السوق (/marketplace) عرض تجريبي بيربط البائعين (مزارعين أو أي حد عنده مخلفات) بالمشترين (شركات إعادة التدوير). البائع بينشر إعلان فيه المادة والكمية والمنطقة والسعر ووسيلة التواصل. المشتري بيبحث ويفلتر بالنص والنوع والمادة والمنطقة ويبعت طلب. والعروض والطلبات المتطابقة لنفس المادة بتظهر تلقائياً. حدود: الإعلانات أمثلة، والإعلانات الموسومة \"مشترك\" نشرها مستخدمون مسجّلون وبتظهر للكل (وبيانات التواصل للمسجّلين بس). النشر وإرسال الطلب محتاجين تسجيل دخول مجاني. الطلبات بتتحفظ وصاحب الإعلان يشوفها في \"طلباتي\"، لكن مفيش إشعار تلقائي. ومفيش مدفوعات أو تحقق من الهوية.");
    case "who":
      return T(lang, "I'm the EcoCampus AI assistant. I can explain the platform, how it works, the detected sites (try \"WS-1041\" or \"Kima\"), analytics, claims, recycling partners and plans, using only what the site contains.", "أنا مساعد EcoCampus AI. أقدر أشرح المنصة وطريقة عملها والمواقع المكتشفة (جرّب \"WS-1041\" أو \"كيما\") والتحليلات والمطالبات وشركاء التدوير والخطط، بالاعتماد على محتوى الموقع فقط.");
    default:
      return null;
  }
}

/** Returns { text, lang } for a user message. */
export function localAnswer(input, uiLang) {
  const lang = isArabic(input) ? "ar" : /[a-z]/i.test(input) ? "en" : uiLang;
  const text = normalize(input);

  const wsId = text.match(/ws[- ]?(\d{4})/);
  if (wsId) {
    const h = HOTSPOTS.find((x) => x.id === `WS-${wsId[1]}`);
    return { lang, text: h ? describe(h, lang) + " " + ILLU(lang) : T(lang, `I don't have a site with ID WS-${wsId[1]}. The demo IDs run from WS-1030 to WS-1041.`, `مفيش موقع بالرقم WS-${wsId[1]}. أرقام العرض من WS-1030 إلى WS-1041.`) };
  }
  const clId = text.match(/cl[- ]?(\d{4})/);
  if (clId) {
    const c = CLAIMS.find((x) => x.id === `CL-${clId[1]}`);
    if (!c) return { lang, text: T(lang, `I don't have a claim CL-${clId[1]}. Demo claims run from CL-2205 to CL-2212.`, `مفيش مطالبة CL-${clId[1]}. مطالبات العرض من CL-2205 إلى CL-2212.`) };
    const h = HOTSPOTS.find((x) => x.id === c.hotspotId);
    return { lang, text: T(lang, `${c.id}: ${tr(lang, c.companyKey)} claimed ${c.hotspotId} (${tr(lang, h.nameKey)}), ${fmt(c.volume, lang)} tons, ${money(c.value, lang)}, status ${tr(lang, "dashboard.claims.statuses." + c.status)}, ${c.date}. ${ILLU(lang)}`, `${c.id}: ${tr(lang, c.companyKey)} طالبت بالموقع ${c.hotspotId} (${tr(lang, h.nameKey)})، ${fmt(c.volume, lang)} طن، ${money(c.value, lang)}، الحالة ${tr(lang, "dashboard.claims.statuses." + c.status)}، ${c.date}. ${ILLU(lang)}`) };
  }
  for (const [key, kws] of Object.entries(COMPANIES)) {
    if (kws.some((k) => has(text, k))) {
      const cs = CLAIMS.filter((c) => c.companyKey === key);
      const name = tr(lang, key);
      return { lang, text: cs.length ? T(lang, `${name} (demo organization) has ${cs.length} claim(s):\n` + bullets(cs.map((c) => `${c.id} on ${c.hotspotId}: ${tr(lang, "dashboard.claims.statuses." + c.status)}, ${fmt(c.volume, lang)} tons, ${money(c.value, lang)}`)), `${name} (مؤسسة تجريبية) عندها ${cs.length} مطالبة:\n` + bullets(cs.map((c) => `${c.id} على ${c.hotspotId}: ${tr(lang, "dashboard.claims.statuses." + c.status)}، ${fmt(c.volume, lang)} طن، ${money(c.value, lang)}`))) : T(lang, `${name} is a demo organization with no claims in the data.`, `${name} مؤسسة تجريبية وليس لها مطالبات في البيانات.`) };
    }
  }
  for (const [key, kws] of Object.entries(ZONES)) {
    if (kws.some((k) => has(text, k))) {
      const h = HOTSPOTS.find((x) => x.nameKey === key);
      if (h) return { lang, text: describe(h, lang) + " " + ILLU(lang) };
    }
  }
  const wantList = /(critical|حرج|خطير|خطيره)/.test(text);
  if (wantList) {
    const list = HOTSPOTS.filter((h) => h.risk === "critical");
    return { lang, text: T(lang, "Critical-risk sites in the demo:\n", "المواقع ذات الخطورة الحرجة في العرض:\n") + bullets(list.map((h) => describe(h, lang))) };
  }
  if (/(biggest|largest|most valuable|highest|top|اكبر|اعلي|اغلي)/.test(text) || /(أكبر)/.test(input)) {
    const big = [...HOTSPOTS].sort((a, b) => b.volume - a.volume)[0];
    const val = [...HOTSPOTS].sort((a, b) => b.value - a.value)[0];
    return { lang, text: T(lang, `Largest by volume: ${describe(big, lang)}\nMost valuable: ${describe(val, lang)}`, `الأكبر حجماً: ${describe(big, lang)}\nالأعلى قيمة: ${describe(val, lang)}`) };
  }
  for (const [k, kws] of Object.entries(WASTES)) {
    if (kws.some((w) => has(text, w)) && /(site|hotspot|where|show|list|مواقع|فين|اعرض|بؤر)/.test(text)) {
      const list = HOTSPOTS.filter((h) => h.wasteTypeKey === "waste." + k);
      return { lang, text: T(lang, `Sites classified as ${tr(lang, "waste." + k)}:\n`, `المواقع المصنفة ${tr(lang, "waste." + k)}:\n`) + bullets(list.map((h) => describe(h, lang))) };
    }
  }
  for (const [k, kws] of Object.entries(RISKS)) {
    if (k !== "critical" && kws.some((w) => has(text, w)) && /(site|hotspot|show|list|risk|مواقع|خطر|خطوره)/.test(text)) {
      const list = HOTSPOTS.filter((h) => h.risk === k);
      return { lang, text: T(lang, `${tr(lang, "risk." + k)}-risk sites:\n`, `مواقع الخطورة ${tr(lang, "risk." + k)}:\n`) + bullets(list.map((h) => describe(h, lang))) };
    }
  }
  let best = null, bs = 0;
  for (const it of INTENTS) {
    const s = score(" " + text + " ", it.kw) * it.w;
    if (s > bs) { bs = s; best = it.id; }
  }
  const ans = best ? answerFor(best, lang, text) : null;
  if (ans) return { lang, text: ans };
  return {
    lang,
    text: T(lang, "I don't have that information. I can only answer from what the EcoCampus AI site contains: how it works, detected sites, analytics, claims, recycling partners and plans. Try one of the suggestions below.", "معنديش المعلومة دي. أقدر أجاوب بس من محتوى موقع EcoCampus AI: طريقة العمل، المواقع المكتشفة، التحليلات، المطالبات، شركاء التدوير والخطط. جرّب أحد الاقتراحات تحت."),
  };
}
