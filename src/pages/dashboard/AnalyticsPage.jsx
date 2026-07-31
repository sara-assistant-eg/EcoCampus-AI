import { CircleDollarSign, Lightbulb, Radar, ShieldCheck, TrendingUp } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { StatCard } from "../../components/dashboard/OverviewCards";
import DetectionTrendChart from "../../components/dashboard/charts/DetectionTrendChart";
import WasteCompositionChart from "../../components/dashboard/charts/WasteCompositionChart";
import RiskDistributionChart from "../../components/dashboard/charts/RiskDistributionChart";
import ValueTrendChart from "../../components/dashboard/charts/ValueTrendChart";
import { INSIGHTS } from "../../utils/data";

/** Analytics page — KPIs, full chart suite and AI insights. */
export default function AnalyticsPage() {
  const { t } = useLanguage();

  const kpis = [
    { labelKey: "dashboard.analytics.sitesWeek", value: 325, icon: Radar, tint: "bg-secondary/10 text-secondary", trend: "+8.2%", up: true },
    { labelKey: "dashboard.analytics.coverage", value: 2400, suffix: " km²", icon: TrendingUp, tint: "bg-accent/15 text-accent-dark", trend: "+12%", up: true },
    { labelKey: "dashboard.analytics.avgConfidence", value: 94.6, suffix: "%", decimals: 1, icon: ShieldCheck, tint: "bg-emerald-100 text-emerald-600", trend: "+1.2%", up: true },
    { labelKey: "dashboard.analytics.recoveryRate", value: 71.4, suffix: "%", decimals: 1, icon: CircleDollarSign, tint: "bg-blue-100 text-blue-600", trend: "+3.1%", up: true },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <StatCard key={kpi.labelKey} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DetectionTrendChart />
        <WasteCompositionChart />
        <ValueTrendChart />
        <RiskDistributionChart />
      </div>

      {/* AI insights */}
      <section
        aria-label={t("dashboard.analytics.insights")}
        className="rounded-2xl border border-accent/20 bg-gradient-to-br from-white to-cream-light p-6 shadow-soft sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white">
            <Lightbulb size={18} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-primary sm:text-base">
              {t("dashboard.analytics.insights")}
            </h2>
            <p className="text-xs text-slate-400">{t("dashboard.analytics.insightsSub")}</p>
          </div>
        </div>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {INSIGHTS.map((insight) => (
            <li
              key={insight.titleKey}
              className="rounded-2xl border border-primary/5 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
            >
              <h3 className="flex items-start gap-2 text-sm font-semibold text-primary">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {t(insight.titleKey)}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">{t(insight.textKey)}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
