import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Handshake, Plus, Search, X } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { StatCard } from "../../components/dashboard/OverviewCards";
import Badge from "../../components/ui/Badge";
import { formatDate } from "../../i18n/dateUtils";
import { CLAIMS, HOTSPOTS } from "../../utils/data";

/* Map claim statuses to Badge tones */
const CLAIM_TONES = {
  pending: "under-review",
  verified: "detected",
  approved: "recovered",
  rejected: "critical",
};

const FILTERS = ["all", "pending", "verified", "approved", "rejected"];

const inputCls =
  "w-full rounded-xl border border-primary/10 bg-cream-light/60 px-4 py-3 text-sm text-primary placeholder:text-slate-400 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

/** Claims page — KPIs, claims table and a submit-claim modal. */
export default function ClaimsPage() {
  const { t, locale } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const kpis = [
    { labelKey: "dashboard.claims.total", value: 8, icon: Handshake, tint: "bg-secondary/10 text-secondary", trend: "+2", up: true },
    { labelKey: "dashboard.claims.active", value: 4, icon: Search, tint: "bg-amber-100 text-amber-600", trend: "+1", up: true },
    { labelKey: "dashboard.claims.approved", value: 3, icon: CheckCircle2, tint: "bg-emerald-100 text-emerald-600", trend: "+1", up: true },
    { labelKey: "dashboard.claims.value", value: 1.3, prefix: "$", suffix: "M", decimals: 1, icon: Handshake, tint: "bg-blue-100 text-blue-600", trend: "+12%", up: true },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLAIMS.filter((claim) => {
      const hotspot = HOTSPOTS.find((h) => h.id === claim.hotspotId);
      const matchesQuery =
        !q ||
        claim.id.toLowerCase().includes(q) ||
        (hotspot && t(hotspot.nameKey).toLowerCase().includes(q));
      const matchesFilter = filter === "all" || claim.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [query, filter, t]);

  const hotspotLabel = (claim) => {
    const hotspot = HOTSPOTS.find((h) => h.id === claim.hotspotId);
    return hotspot ? t(hotspot.nameKey) : claim.hotspotId;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setModalOpen(false);
      setSubmitted(false);
    }, 2600);
  };

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <StatCard key={kpi.labelKey} {...kpi} />
        ))}
      </div>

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
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-secondary to-accent px-5 py-3 text-sm font-medium text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-glow"
        >
          <Plus size={16} aria-hidden="true" />
          {t("dashboard.claims.submit")}
        </button>
      </div>

      {/* Status filter chips */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("dashboard.table.status")}>
        {FILTERS.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            aria-pressed={filter === key}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
              filter === key
                ? "bg-primary text-white shadow-soft"
                : "border border-primary/10 bg-white text-slate-500 hover:border-accent hover:text-secondary"
            }`}
          >
            {key === "all" ? t("dashboard.claims.filters.all") : t(`dashboard.claims.filters.${key}`)}
            {key !== "all" && (
              <span className="ms-1.5 opacity-70">
                {CLAIMS.filter((c) => c.status === key).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Claims table */}
      <div className="overflow-x-auto rounded-2xl border border-primary/5 bg-white p-2 shadow-soft">
        <table className="w-full min-w-[680px] text-start text-sm">
          <thead>
            <tr className="border-b border-primary/5 text-[11px] uppercase tracking-widest text-slate-400">
              {["id", "hotspot", "claimedBy", "volume", "value", "status", "date"].map((col) => (
                <th key={col} scope="col" className="px-4 py-3 font-semibold">
                  {t(`dashboard.claims.table.${col}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/5">
            {filtered.map((claim) => (
              <tr key={claim.id} className="transition-colors duration-150 hover:bg-cream/60">
                <td className="px-4 py-3.5 font-semibold text-secondary">{claim.id}</td>
                <td className="px-4 py-3.5 text-primary">{hotspotLabel(claim)}</td>
                <td className="px-4 py-3.5 text-slate-500">{t(claim.companyKey)}</td>
                <td className="px-4 py-3.5 text-slate-500">{claim.volume.toLocaleString()} t</td>
                <td className="px-4 py-3.5 font-medium text-primary">
                  ${(claim.value / 1000).toFixed(1)}k
                </td>
                <td className="px-4 py-3.5">
                  <Badge tone={CLAIM_TONES[claim.status]} label={t(`dashboard.claims.statuses.${claim.status}`)} />
                </td>
                <td className="px-4 py-3.5 text-slate-400">{formatDate(claim.date, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="grid min-h-40 place-items-center text-center">
            <div>
              <Handshake size={28} className="mx-auto text-slate-300" aria-hidden="true" />
              <p className="mt-2 text-sm font-medium text-primary">{t("dashboard.claims.noClaims")}</p>
              <p className="mt-1 text-xs text-slate-400">{t("dashboard.claims.noClaimsHint")}</p>
            </div>
          </div>
        )}
      </div>

      {/* Submit claim modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-primary-dark/60 p-4 backdrop-blur-sm"
            onClick={() => !submitted && setModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={t("dashboard.claims.form.title")}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-md rounded-3xl bg-white p-6 shadow-card sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {submitted ? (
                <div className="grid place-items-center py-10 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                    <CheckCircle2 size={32} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-primary">
                    {t("dashboard.claims.form.success")}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">{t("dashboard.claims.form.successSub")}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-primary">
                      {t("dashboard.claims.form.title")}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      aria-label={t("dashboard.claims.form.cancel")}
                      className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-cream hover:text-primary"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label htmlFor="claimHotspot" className="mb-1.5 block text-sm font-medium text-primary">
                        {t("dashboard.claims.form.hotspot")}
                      </label>
                      <select id="claimHotspot" className={inputCls} defaultValue="">
                        <option value="" disabled>
                          {t("dashboard.map.locations")}
                        </option>
                        {HOTSPOTS.filter((h) => h.status === "detected" || h.status === "under-review").map((h) => (
                          <option key={h.id} value={h.id}>
                            {h.id} — {t(h.nameKey)} ({h.volume.toLocaleString()} t)
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="claimCompany" className="mb-1.5 block text-sm font-medium text-primary">
                        {t("dashboard.claims.form.company")}
                      </label>
                      <select id="claimCompany" className={inputCls} defaultValue="companies.greenHarvest">
                        {["companies.recycleNile", "companies.greenHarvest", "companies.cairoWaste", "companies.deltaMetals", "companies.oasisOrganic", "companies.siwaPlastics", "companies.upperEgypt"].map((key) => (
                          <option key={key} value={key}>
                            {t(key)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="claimVolume" className="mb-1.5 block text-sm font-medium text-primary">
                        {t("dashboard.claims.form.volume")}
                      </label>
                      <input id="claimVolume" type="number" min="1" className={inputCls} defaultValue={200} />
                    </div>
                    <div>
                      <label htmlFor="claimNote" className="mb-1.5 block text-sm font-medium text-primary">
                        {t("dashboard.claims.form.note")}
                      </label>
                      <textarea id="claimNote" rows={3} className={`${inputCls} resize-none`} />
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="rounded-xl border border-primary/10 px-5 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-cream"
                    >
                      {t("dashboard.claims.form.cancel")}
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-secondary to-accent px-5 py-2.5 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
                    >
                      <Plus size={15} aria-hidden="true" />
                      {t("dashboard.claims.form.submit")}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
