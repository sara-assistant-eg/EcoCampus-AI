import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import WasteMap from "../../components/dashboard/map/WasteMap";
import Badge from "../../components/ui/Badge";
import useMediaQuery from "../../hooks/useMediaQuery";
import { HOTSPOTS, WASTE_TYPE_COLORS } from "../../utils/data";

/**
 * Full-page satellite map with a searchable hotspot list panel.
 * Selecting a hotspot flies the map to its marker.
 */
export default function MapPage() {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState(null);
  const [query, setQuery] = useState("");
  const isMobile = useMediaQuery("(max-width: 1024px)");

  const hotspots = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HOTSPOTS;
    return HOTSPOTS.filter(
      (h) =>
        h.id.toLowerCase().includes(q) ||
        t(h.nameKey).toLowerCase().includes(q) ||
        t(h.wasteTypeKey).toLowerCase().includes(q)
    );
  }, [query, t]);

  const selected = HOTSPOTS.find((loc) => loc.id === selectedId) ?? null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Hotspot list */}
      <section aria-label={t("dashboard.map.locations")} className="lg:order-first">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-primary sm:text-base">
            {t("dashboard.map.locations")}
          </h2>
          <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-secondary">
            {HOTSPOTS.length} {t("dashboard.map.active")}
          </span>
        </div>

        <label className="relative mb-3 block">
          <Search
            size={15}
            className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("dashboard.hotspots.searchPh")}
            aria-label={t("dashboard.hotspots.searchPh")}
            className="w-full rounded-xl border border-primary/10 bg-white py-2.5 ps-9 pe-4 text-sm text-primary placeholder:text-slate-400 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </label>

        <div className="max-h-[70vh] space-y-3 overflow-y-auto pe-1">
          {hotspots.map((loc) => {
            const active = loc.id === selectedId;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setSelectedId(active ? null : loc.id)}
                aria-pressed={active}
                className={`w-full rounded-2xl border bg-white p-4 text-start shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card ${
                  active ? "border-accent ring-2 ring-accent/30" : "border-primary/5"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                    <MapPin size={14} className="shrink-0 text-accent-dark" aria-hidden="true" />
                    {t(loc.nameKey)}
                  </p>
                  <Badge tone={loc.status} label={t(`status.${loc.status}`)} />
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold text-white"
                    style={{ backgroundColor: WASTE_TYPE_COLORS[loc.wasteTypeKey] }}
                  >
                    {t(loc.wasteTypeKey)}
                  </span>
                  <span className="text-slate-400">
                    {loc.volume.toLocaleString()} t · {loc.confidence}%
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="text-secondary">{active ? t("dashboard.map.focused") : t("dashboard.map.viewOn")}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Map */}
      <section aria-label={t("dashboard.map.title")} className="lg:col-span-2">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-primary sm:text-base">
            {t("dashboard.map.title")}
          </h2>
          {selected && (
            <span className="flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-white">
              <MapPin size={12} className="text-accent-light" aria-hidden="true" />
              {t(selected.nameKey)}
            </span>
          )}
        </div>
        <WasteMap
          locations={HOTSPOTS}
          selectedId={selectedId}
          onSelect={setSelectedId}
          className={isMobile ? "h-[440px]" : "h-[calc(100vh-10.5rem)]"}
        />
      </section>
    </div>
  );
}
