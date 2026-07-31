import { useMemo } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp } from "lucide-react";
import ChartCard, { LegendChip, tooltipStyle } from "./ChartCard";
import { useLanguage } from "../../../i18n/LanguageContext";
import { DETECTION_TREND } from "../../../utils/data";

/** Line chart — sites detected vs. recovered across the week. */
export default function DetectionTrendChart({ className = "" }) {
  const { t, dir } = useLanguage();

  const data = useMemo(
    () => DETECTION_TREND.map((row) => ({ ...row, day: t(`days.${row.dayKey}`) })),
    [t]
  );

  return (
    <ChartCard
      title={t("dashboard.charts.trendTitle")}
      subtitle={t("dashboard.charts.trendSub")}
      icon={TrendingUp}
      legend={
        <div className="flex items-center gap-4">
          <LegendChip color="#0ea5e9" label={t("dashboard.charts.detected")} />
          <LegendChip color="#10b981" label={t("dashboard.charts.recovered")} />
        </div>
      }
      className={className}
    >
      <div role="img" aria-label={t("dashboard.charts.trendTitle")}>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 11 }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 11 }}
              width={44}
            />
            <Tooltip
              contentStyle={tooltipStyle(dir)}
              cursor={{ stroke: "#629fad", strokeWidth: 1, strokeDasharray: "4 4" }}
            />
            <Line
              type="monotone"
              dataKey="detected"
              name={t("dashboard.charts.detected")}
              stroke="#0ea5e9"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: "#0ea5e9", strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="recovered"
              name={t("dashboard.charts.recovered")}
              stroke="#10b981"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: "#10b981", strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
