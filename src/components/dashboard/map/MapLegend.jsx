import { useLanguage } from "../../../i18n/LanguageContext";
import { STATUS_COLORS } from "../../../utils/data";

const ITEMS = [
  { status: "detected" },
  { status: "under-review" },
  { status: "claimed" },
  { status: "recovered" },
  { status: "monitoring" },
];

/** Floating legend showing what each hotspot status color means. */
export default function MapLegend({ className = "" }) {
  const { t } = useLanguage();

  return (
    <div
      className={`pointer-events-none rounded-2xl border border-primary/5 bg-white/90 p-3 shadow-soft backdrop-blur-md ${className}`}
      aria-label={t("dashboard.map.status")}
    >
      <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        {t("dashboard.map.status")}
      </p>
      <ul className="mt-2 space-y-1.5">
        {ITEMS.map((item) => (
          <li key={item.status} className="flex items-center gap-2 text-xs text-slate-600">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: STATUS_COLORS[item.status] }}
              aria-hidden="true"
            />
            {t(`status.${item.status}`)}
          </li>
        ))}
      </ul>
    </div>
  );
}
