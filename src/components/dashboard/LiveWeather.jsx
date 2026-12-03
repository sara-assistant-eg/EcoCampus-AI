import { useEffect, useState } from "react";
import { CloudSun, ExternalLink, Wind, Droplets, Thermometer } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

// Cairo University area, Giza (approximate campus location)
const LAT = 30.03, LON = 31.21;
const WX = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=Africa%2FCairo`;
const AQ = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${LAT}&longitude=${LON}&current=pm10,pm2_5&timezone=Africa%2FCairo`;
const KEY = "ecocampus-openmeteo-v1";
const TTL = 15 * 60 * 1000;

const CODES = [
  [[0], "Clear sky", "سماء صافية"], [[1, 2], "Mostly clear", "غائم جزئياً"], [[3], "Overcast", "غائم"],
  [[45, 48], "Fog", "ضباب"], [[51, 53, 55, 56, 57], "Drizzle", "رذاذ"], [[61, 63, 65, 66, 67, 80, 81, 82], "Rain", "مطر"],
  [[71, 73, 75, 77, 85, 86], "Snow", "ثلج"], [[95, 96, 99], "Thunderstorm", "عاصفة رعدية"],
];
const desc = (c, ar) => { const r = CODES.find(([k]) => k.includes(c)); return r ? (ar ? r[2] : r[1]) : (ar ? "غير معروف" : "Unknown"); };

async function getJson(url) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 10000);
  try {
    const r = await fetch(url, { signal: ctl.signal });
    if (!r.ok) throw new Error("HTTP " + r.status);
    return await r.json();
  } finally { clearTimeout(timer); }
}

export default function LiveWeather() {
  const { lang, locale } = useLanguage();
  const ar = lang === "ar";
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    let dead = false;
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(KEY)); } catch { /* ignore */ }
    if (cached && Date.now() - cached.at < TTL) { setState({ status: "ok", ...cached }); return; }
    Promise.allSettled([getJson(WX), getJson(AQ)]).then(([w, a]) => {
      if (dead) return;
      const wx = w.status === "fulfilled" ? w.value.current : null;
      const aq = a.status === "fulfilled" ? a.value.current : null;
      if (!wx && !aq) {
        if (cached) return setState({ status: "stale", ...cached });
        return setState({ status: "error" });
      }
      const data = { at: Date.now(), wx, aq };
      try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* ignore */ }
      setState({ status: "ok", ...data });
    });
    return () => { dead = true; };
  }, []);

  const n = (v, d = 0) => (v == null ? "-" : Number(v).toLocaleString(locale, { maximumFractionDigits: d }));
  const { wx, aq, status, at } = state;
  return (
    <section aria-label={ar ? "الطقس وجودة الهواء" : "Weather and air quality"} className="rounded-2xl bg-white p-5 shadow-soft">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-primary sm:text-base">
          <CloudSun size={18} className="text-accent-dark" aria-hidden="true" />
          {ar ? "الطقس وجودة الهواء الآن · القاهرة (منطقة جامعة القاهرة)" : "Weather and air quality now · Cairo (Cairo University area)"}
        </h2>
        <span className="ms-auto rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase text-emerald-800">{ar ? "بيانات حقيقية" : "Real data"}</span>
      </div>
      {status === "loading" && <p className="mt-4 text-sm text-primary/60">{ar ? "جارٍ التحميل..." : "Loading..."}</p>}
      {status === "error" && (
        <p role="alert" className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
          {ar ? "تعذر تحميل بيانات الطقس وجودة الهواء من Open-Meteo حالياً. حاول مرة أخرى لاحقاً. باقي الأرقام في لوحة التحكم تجريبية." : "Could not load live weather and air-quality data from Open-Meteo right now. Please try again later. The other figures on this dashboard are illustrative."}
        </p>
      )}
      {(status === "ok" || status === "stale") && (
        <>
          {status === "stale" && <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">{ar ? "تعذر التحديث. هذه آخر قيم محفوظة." : "Could not refresh. Showing the last saved values."}</p>}
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm text-primary md:grid-cols-3 lg:grid-cols-6">
            <div><dt className="flex items-center gap-1 text-xs text-primary/60"><Thermometer size={13} />{ar ? "الحرارة" : "Temperature"}</dt><dd className="text-lg font-bold">{wx ? `${n(wx.temperature_2m, 1)} °C` : "-"}</dd><dd className="text-xs text-primary/60">{wx ? `${ar ? "المحسوسة" : "Feels like"} ${n(wx.apparent_temperature, 1)} °C` : ""}</dd></div>
            <div><dt className="text-xs text-primary/60">{ar ? "الحالة" : "Conditions"}</dt><dd className="text-lg font-bold">{wx ? desc(wx.weather_code, ar) : "-"}</dd></div>
            <div><dt className="flex items-center gap-1 text-xs text-primary/60"><Droplets size={13} />{ar ? "الرطوبة" : "Humidity"}</dt><dd className="text-lg font-bold">{wx ? `${n(wx.relative_humidity_2m)}%` : "-"}</dd></div>
            <div><dt className="flex items-center gap-1 text-xs text-primary/60"><Wind size={13} />{ar ? "الرياح" : "Wind"}</dt><dd className="text-lg font-bold">{wx ? `${n(wx.wind_speed_10m, 1)} km/h` : "-"}</dd></div>
            <div><dt className="text-xs text-primary/60">PM2.5</dt><dd className="text-lg font-bold" dir="ltr">{aq ? `${n(aq.pm2_5, 1)} µg/m³` : "-"}</dd></div>
            <div><dt className="text-xs text-primary/60">PM10</dt><dd className="text-lg font-bold" dir="ltr">{aq ? `${n(aq.pm10, 1)} µg/m³` : "-"}</dd></div>
          </dl>
          <p className="mt-3 text-xs text-primary/60">
            {ar ? "جودة الهواء في مصر تأتي من نموذج عالمي بدقة نحو 45 كم، لذا القيم تقريبية وليست قياس محطة محلية. " : "Air quality for Egypt comes from a global model at about 45 km resolution, so values are approximate, not a local station reading. "}
            {at ? (ar ? "آخر تحديث: " : "Updated: ") + new Date(at).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }) + (ar ? " (تُحفظ 15 دقيقة)" : " (cached 15 min)") : ""}
          </p>
        </>
      )}
      <p className="mt-2 text-xs text-primary/60">
        {ar ? "بيانات الطقس وجودة الهواء من " : "Weather and air-quality data by "}
        <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 font-medium text-secondary underline">Open-Meteo.com<ExternalLink size={11} /></a>
        {ar ? "، ترخيص CC BY 4.0. للاستخدام غير التجاري فقط." : ", licensed CC BY 4.0. Non-commercial use only."}
      </p>
    </section>
  );
}
