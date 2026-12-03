import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Satellite, Info, AlertTriangle, ExternalLink } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useLanguage } from "../i18n/LanguageContext";
import { AREAS, aoiBbox, findScene, buildLayers } from "../satellite/sentinel";

const T = {
  en: {
    eyebrow: "Live Sentinel-2 · real satellite data", title: "Real satellite imagery, live from ESA Sentinel-2",
    sub: "Pick an area. The page finds the latest low-cloud Sentinel-2 scene and reads the pixels directly in your browser. Free, no account.",
    real: "Real data: Sentinel-2 L2A (ESA/Copernicus via AWS Earth Search), 10 m.",
    limits: "Limits: 10 m pixels cannot show individual waste items. The index layers below are informational only. The YOLOv8 and ResNet models are drone-trained and are not applied to satellite imagery. The dashboard figures elsewhere on this site stay illustrative.",
    area: "Area", layer: "Layer", opacity: "Opacity",
    layers: { truecolor: "True color", ndvi: "Vegetation (NDVI)", bsi: "Built-up / bare-soil contrast (BSI)", ndbi: "Built-up index (NDBI)" },
    expLabel: "Experimental, unvalidated. Tested on 15 OpenStreetMap-mapped landfills in Egypt: no index separated them from their surroundings reliably (best mean AUC 0.58, where 0.5 is chance). Not a detector. Indicates nothing about waste.",
    expRule: "",
    scene: "Scene", date: "Acquired", cloud: "Tile cloud cover", cloudNote: "Cloud cover is for the whole tile, so this view can still contain cloud (cloud and shadow pixels are left transparent in the index layers).",
    loading: (s) => `Loading real Sentinel-2 data (${s})... this can take 10 to 30 seconds.`,
    err: "Could not load Sentinel-2 data right now (the free public data service did not answer). Please try again later.",
    credit: "Contains modified Copernicus Sentinel data. Imagery via AWS Earth Search (Element 84), basemap © OpenStreetMap contributors.",
    legendNdvi: "Blue/tan: water or bare. Green: vegetation.", legendBsi: "BSI = ((B11+B04)-(B08+B02))/((B11+B04)+(B08+B02)). Warmer color: more bare-soil or built-up signature. Informational only.", legendNdbi: "NDBI = (B11-B08)/(B11+B08). Warmer color: more built-up signature. Informational only.",
    view: "View scene on Earth Search",
  },
  ar: {
    eyebrow: "Sentinel-2 مباشر · بيانات أقمار صناعية حقيقية", title: "صور أقمار صناعية حقيقية مباشرة من ESA Sentinel-2",
    sub: "اختر منطقة. الصفحة تجد أحدث مشهد Sentinel-2 قليل السحب وتقرأ البكسلات مباشرة داخل متصفحك. مجاني وبدون حساب.",
    real: "بيانات حقيقية: Sentinel-2 L2A (من ESA/Copernicus عبر AWS Earth Search)، دقة 10 م.",
    limits: "حدود: بكسل 10 م لا يُظهر عناصر المخلفات الفردية. طبقات المؤشرات للمعلومات فقط. نماذج YOLOv8 وResNet مدرَّبة على صور طائرات مسيّرة ولا تُطبَّق على صور الأقمار. أرقام لوحة التحكم في باقي الموقع تظل توضيحية.",
    area: "المنطقة", layer: "الطبقة", opacity: "الشفافية",
    layers: { truecolor: "ألوان حقيقية", ndvi: "الغطاء النباتي (NDVI)", bsi: "تباين المباني / التربة العارية (BSI)", ndbi: "مؤشر المباني (NDBI)" },
    expLabel: "تجريبي وغير مُتحقَّق منه. اختبرناه على 15 مكب نفايات في مصر مرسومة على OpenStreetMap: لا يوجد مؤشر فصلها عن محيطها بشكل موثوق (أفضل متوسط AUC هو 0.58، حيث 0.5 يعني الصدفة). ليس أداة اكتشاف. لا يدل على شيء عن المخلفات.",
    expRule: "",
    scene: "المشهد", date: "تاريخ الالتقاط", cloud: "السحب في المربع كله", cloudNote: "نسبة السحب للمربع بالكامل، فقد يحتوي هذا العرض على سحب (بكسلات السحب والظل شفافة في طبقات المؤشرات).",
    loading: (s) => `جارٍ تحميل بيانات Sentinel-2 الحقيقية (${s})... قد يستغرق 10 إلى 30 ثانية.`,
    err: "تعذر تحميل بيانات Sentinel-2 الآن (خدمة البيانات العامة المجانية لم تستجب). حاول لاحقاً.",
    credit: "يحتوي على بيانات Copernicus Sentinel معدّلة. الصور عبر AWS Earth Search (Element 84)، الخريطة الأساسية © مساهمو OpenStreetMap.",
    legendNdvi: "أزرق/بيج: ماء أو أرض عارية. أخضر: نبات.", legendBsi: "BSI = ((B11+B04)-(B08+B02))/((B11+B04)+(B08+B02)). لون أدفأ: توقيع أكثر لتربة عارية أو مبانٍ. للمعلومات فقط.", legendNdbi: "NDBI = (B11-B08)/(B11+B08). لون أدفأ: توقيع أكثر للمباني. للمعلومات فقط.",
    view: "عرض المشهد على Earth Search",
  },
};

export default function SatellitePage() {
  const { lang, dir } = useLanguage();
  const u = T[lang], ar = lang === "ar";
  const mapEl = useRef(null), map = useRef(null), overlay = useRef(null), baseRef = useRef(null);
  const [areaId, setAreaId] = useState("aswan");
  const [layer, setLayer] = useState("truecolor");
  const [opacity, setOpacity] = useState(1);
  const [status, setStatus] = useState({ s: "loading", step: "scene search" });
  const [scene, setScene] = useState(null);
  const [urls, setUrls] = useState(null);

  useEffect(() => { document.title = "EcoCampus AI · Live Sentinel-2"; }, []);
  useEffect(() => {
    map.current = L.map(mapEl.current, { zoomControl: true }).setView([24.09, 32.9], 12);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap" }).addTo(map.current);
    return () => map.current.remove();
  }, []);

  useEffect(() => {
    let dead = false;
    const area = AREAS.find((a) => a.id === areaId);
    setStatus({ s: "loading", step: "scene search" }); setScene(null); setUrls(null);
    const b = aoiBbox(area);
    map.current.fitBounds([[b[1], b[0]], [b[3], b[2]]]);
    (async () => {
      try {
        const sc = await findScene(area);
        if (dead) return;
        setScene(sc); setStatus({ s: "loading", step: "pixels" });
        const out = await buildLayers(sc, area);
        if (dead) return;
        const res = {};
        for (const k of Object.keys(out.layers)) {
          const c = document.createElement("canvas"); c.width = out.W; c.height = out.H;
          c.getContext("2d").putImageData(new ImageData(out.layers[k], out.W, out.H), 0, 0);
          res[k] = c.toDataURL("image/png");
        }
        setUrls({ res, bounds: [[out.bbox[1], out.bbox[0]], [out.bbox[3], out.bbox[2]]] });
        setStatus({ s: "ok" });
      } catch (e) { console.error(e); if (!dead) setStatus({ s: "error" }); }
    })();
    return () => { dead = true; };
  }, [areaId]);

  useEffect(() => {
    if (overlay.current) { overlay.current.remove(); overlay.current = null; }
    if (!urls) return;
    overlay.current = L.imageOverlay(urls.res[layer], urls.bounds, { opacity, interactive: false }).addTo(map.current);
  }, [urls, layer]);
  useEffect(() => { if (urls) { map.current.invalidateSize(); map.current.fitBounds(urls.bounds); } }, [urls]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { overlay.current?.setOpacity(opacity); }, [opacity]);

  const sel = "w-full rounded-xl border border-primary/15 bg-white px-3.5 py-2.5 text-sm text-primary outline-none focus:border-accent";
  return (
    <div className="bg-cream" dir={dir}>
      <Navbar />
      <header className="bg-gradient-to-br from-primary-dark via-primary to-secondary px-4 pb-14 pt-32 text-white sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-light"><Satellite size={14} />{u.eyebrow}</span>
          <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{u.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/75">{u.sub}</p>
        </div>
      </header>
      <main className="mx-auto max-w-5xl space-y-5 px-4 pb-28 pt-8 sm:px-6">
        <div role="note" className="flex items-start gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"><Info size={18} className="mt-0.5 shrink-0" /><p className="font-semibold">{u.real}</p></div>
        <div role="note" className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900"><AlertTriangle size={18} className="mt-0.5 shrink-0" /><p>{u.limits}</p></div>

        <section className="grid gap-3 rounded-2xl bg-white p-4 shadow-soft sm:grid-cols-3">
          <label className="text-xs font-semibold text-primary/70">{u.area}
            <select value={areaId} onChange={(e) => setAreaId(e.target.value)} className={`${sel} mt-1.5`}>{AREAS.map((a) => <option key={a.id} value={a.id}>{ar ? a.ar : a.en}</option>)}</select></label>
          <label className="text-xs font-semibold text-primary/70">{u.layer}
            <select value={layer} onChange={(e) => setLayer(e.target.value)} className={`${sel} mt-1.5`}>{Object.keys(u.layers).map((k) => <option key={k} value={k}>{u.layers[k]}</option>)}</select></label>
          <label className="text-xs font-semibold text-primary/70">{u.opacity}
            <input type="range" min="0.2" max="1" step="0.05" value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="mt-3.5 w-full" /></label>
        </section>

        {(layer === "bsi" || layer === "ndbi") && (
          <div role="note" className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <p className="font-semibold">{u.expLabel}</p>
          </div>
        )}

        <div className="relative overflow-hidden rounded-2xl shadow-soft">
          <div ref={mapEl} className="h-[420px] w-full sm:h-[520px]" dir="ltr" aria-label="Sentinel-2 map" />
          {status.s === "loading" && <div className="absolute inset-x-0 top-0 z-[500] bg-white/90 px-4 py-2 text-center text-sm text-primary" aria-live="polite">{u.loading(status.step)}</div>}
          {status.s === "error" && <div role="alert" className="absolute inset-x-0 top-0 z-[500] bg-red-50 px-4 py-2 text-center text-sm text-red-700">{u.err}</div>}
        </div>
        <p className="text-xs text-primary/70">{layer === "ndvi" ? u.legendNdvi : layer === "bsi" ? u.legendBsi : layer === "ndbi" ? u.legendNdbi : ""}</p>

        {scene && (
          <section className="rounded-2xl bg-white p-5 text-sm text-primary shadow-soft">
            <dl className="grid gap-3 sm:grid-cols-3">
              <div><dt className="text-xs text-primary/60">{u.scene}</dt><dd className="break-all font-semibold" dir="ltr">{scene.id}</dd></div>
              <div><dt className="text-xs text-primary/60">{u.date}</dt><dd className="font-semibold" dir="ltr">{scene.datetime.slice(0, 16).replace("T", " ")} UTC</dd></div>
              <div><dt className="text-xs text-primary/60">{u.cloud}</dt><dd className="font-semibold">{Number(scene.cloud).toFixed(1)}%</dd></div>
            </dl>
            <p className="mt-3 text-xs text-primary/60">{u.cloudNote}</p>
          </section>
        )}
        <p className="text-xs text-primary/60">{u.credit}</p>
      </main>
      <Footer />
    </div>
  );
}
