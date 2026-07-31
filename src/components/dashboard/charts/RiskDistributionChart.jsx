import { useMemo } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { PieChart as PieChartIcon } from "lucide-react";
import ChartCard, { tooltipStyle } from "./ChartCard";
import { useLanguage } from "../../../i18n/LanguageContext";
import { RISK_DISTRIBUTION, RISK_COLORS } from "../../../utils/data";

/** Donut chart — share of sites by environmental risk level. */
export default function RiskDistributionChart({ className = "" }) {
  const { t, dir } = useLanguage();

  const data = useMemo(
    () => RISK_DISTRIBUTION.map((row) => ({ ...row, name: t(`risk.${row.riskKey}`) })),
    [t]
  );

  return (
    <ChartCard
      title={t("dashboard.charts.riskTitle")}
      subtitle={t("dashboard.charts.riskSub")}
      icon={PieChartIcon}
      className={className}
    >
      <div role="img" aria-label={t("dashboard.charts.riskTitle")}>
        <div className="relative">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Tooltip contentStyle={tooltipStyle(dir)} formatter={(value) => [`${value}%`]} />
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={64}
                outerRadius={92}
                paddingAngle={3}
                strokeWidth={0}
              >
                {data.map((entry) => (
                  <Cell key={entry.riskKey} fill={RISK_COLORS[entry.riskKey]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center total */}
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className="text-center">
              <p className="text-2xl font-semibold text-primary">284</p>
              <p className="text-xs text-slate-400">{t("dashboard.map.locations")}</p>
            </div>
          </div>
        </div>

        {/* Custom legend */}
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
          {data.map((entry) => (
            <li key={entry.riskKey} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-slate-500">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: RISK_COLORS[entry.riskKey] }}
                  aria-hidden="true"
                />
                {entry.name}
              </span>
              <span className="font-semibold text-primary">{entry.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </ChartCard>
  );
}
