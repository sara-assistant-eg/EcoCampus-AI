import { useMemo, useState } from "react";
import { Download, Radar, Search } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import HotspotsTable from "../../components/dashboard/HotspotsTable";
import Badge from "../../components/ui/Badge";
import { HOTSPOTS } from "../../utils/data";

const FILTERS = [
  { key: "all" },
  { key: "detected" },
  { key: "under-review" },
  { key: "claimed" },
  { key: "recovered" },
  { key: "monitoring" },
];

/** Full hotspots page with search and status filtering. */
export default function HotspotsPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOTSPOTS.filter((hotspot) => {
      const matchesQuery =
        !q ||
        hotspot.id.toLowerCase().includes(q) ||
        t(hotspot.nameKey).toLowerCase().includes(q) ||
        t(hotspot.wasteTypeKey).toLowerCase().includes(q);
      const matchesFilter = filter === "all" || hotspot.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [query, filter, t]);

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative flex-1 basis-64">
          <Search
            size={16}
            className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("dashboard.hotspots.searchPh")}
            aria-label={t("dashboard.hotspots.searchPh")}
            className="w-full rounded-xl border border-primary/10 bg-white py-3 ps-10 pe-4 text-sm text-primary placeholder:text-slate-400 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </label>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm font-medium text-primary transition-all hover:-translate-y-0.5 hover:shadow-soft"
        >
          <Download size={16} className="text-secondary" aria-hidden="true" />
          {t("dashboard.hotspots.export")}
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-secondary to-accent px-5 py-3 text-sm font-medium text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-glow"
        >
          <Radar size={16} aria-hidden="true" />
          {t("dashboard.hotspots.scan")}
        </button>
      </div>

      {/* Status filter chips */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("dashboard.table.status")}>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
              filter === f.key
                ? "bg-primary text-white shadow-soft"
                : "border border-primary/10 bg-white text-slate-500 hover:border-accent hover:text-secondary"
            }`}
          >
            {f.key === "all" ? t("dashboard.hotspots.all") : t(`status.${f.key}`)}
            {f.key !== "all" && (
              <span className="ms-1.5 opacity-70">
                {HOTSPOTS.filter((h) => h.status === f.key).length}
              </span>
            )}
          </button>
        ))}
        <span className="ms-auto hidden text-xs text-slate-400 sm:block">
          {t("dashboard.hotspots.showing")} {filtered.length} {t("dashboard.hotspots.of")}{" "}
          {HOTSPOTS.length} {t("dashboard.hotspots.results")}
        </span>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-primary/5 bg-white p-2 shadow-soft">
        <HotspotsTable hotspots={filtered} />
      </div>

      {/* Footer meta */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>
          {t("dashboard.hotspots.showing")}{" "}
          <span className="font-semibold text-primary">{filtered.length}</span>{" "}
          {t("dashboard.hotspots.results")}
        </span>
        <Badge tone="detected" label={t("dashboard.hotspots.synced")} />
      </div>
    </div>
  );
}
