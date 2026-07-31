import { Eye, MapPin } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { formatDate } from "../../i18n/dateUtils";
import Badge from "../ui/Badge";

/**
 * Detected hotspots table with badges and a confidence meter.
 * `compact` hides less important columns (used on the overview page).
 */
export default function HotspotsTable({ hotspots, compact = false }) {
  const { t, locale } = useLanguage();

  const COLUMNS = [
    { key: "id", label: t("dashboard.table.id"), cell: "w-20", head: "w-20", compact: false },
    { key: "location", label: t("dashboard.table.location"), cell: "", head: "", compact: false },
    { key: "wasteType", label: t("dashboard.table.wasteType"), cell: "hidden md:table-cell", head: "hidden md:table-cell", compact: false },
    { key: "volume", label: t("dashboard.table.volume"), cell: "hidden lg:table-cell", head: "hidden lg:table-cell", compact: true },
    { key: "confidence", label: t("dashboard.table.confidence"), cell: "", head: "", compact: true },
    { key: "risk", label: t("dashboard.table.risk"), cell: "hidden lg:table-cell", head: "hidden lg:table-cell", compact: true },
    { key: "status", label: t("dashboard.table.status"), cell: "", head: "", compact: false },
    { key: "date", label: t("dashboard.table.date"), cell: "hidden sm:table-cell", head: "hidden sm:table-cell", compact: false },
    { key: "actions", label: t("dashboard.table.actions"), cell: "", head: "", compact: false },
  ];

  const visibleColumns = COLUMNS.filter((col) => !(compact && col.compact));

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-start text-sm">
        <thead>
          <tr className="border-b border-primary/5 text-[11px] uppercase tracking-widest text-slate-400">
            {visibleColumns.map((col) => (
              <th key={col.key} scope="col" className={`px-4 py-3 font-semibold ${col.head}`}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-primary/5">
          {hotspots.map((hotspot) => (
            <tr key={hotspot.id} className="transition-colors duration-150 hover:bg-cream/60">
              <td className={`px-4 py-3.5 font-semibold text-secondary ${visibleColumns[0].cell}`}>
                {hotspot.id}
              </td>
              <td className="px-4 py-3.5">
                <span className="flex items-center gap-1.5 text-primary">
                  <MapPin size={13} className="shrink-0 text-slate-300" aria-hidden="true" />
                  {t(hotspot.nameKey)}
                </span>
              </td>
              <td className="hidden px-4 py-3.5 text-slate-500 md:table-cell">
                {t(hotspot.wasteTypeKey)}
              </td>
              <td className="hidden px-4 py-3.5 text-slate-500 lg:table-cell">
                {hotspot.volume.toLocaleString()} t
              </td>
              <td className="px-4 py-3.5">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                    <span
                      className="block h-full rounded-full bg-accent"
                      style={{ width: `${hotspot.confidence}%` }}
                    />
                  </span>
                  <span className="text-xs font-medium text-slate-500">{hotspot.confidence}%</span>
                </span>
              </td>
              <td className="hidden px-4 py-3.5 lg:table-cell">
                <Badge tone={hotspot.risk} label={t(`risk.${hotspot.risk}`)} />
              </td>
              <td className="px-4 py-3.5">
                <Badge tone={hotspot.status} label={t(`status.${hotspot.status}`)} />
              </td>
              <td className="hidden px-4 py-3.5 text-slate-400 sm:table-cell">
                {formatDate(hotspot.detectedAt, locale)}
              </td>
              <td className="px-4 py-3.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={t("dashboard.table.view") + ` ${hotspot.id}`}
                    title={t("dashboard.table.view")}
                    className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-accent/15 hover:text-secondary"
                  >
                    <Eye size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {hotspots.length === 0 && (
        <div className="grid min-h-40 place-items-center text-center">
          <div>
            <MapPin size={28} className="mx-auto text-slate-300" aria-hidden="true" />
            <p className="mt-2 text-sm font-medium text-primary">{t("dashboard.table.none")}</p>
            <p className="mt-1 text-xs text-slate-400">{t("dashboard.table.noneHint")}</p>
          </div>
        </div>
      )}
    </div>
  );
}
