import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CalendarRange } from "lucide-react";
import ChartCard, { LegendChip, tooltipStyle } from "./ChartCard";
import { useLanguage } from "../../../i18n/LanguageContext";
import { MONTHLY_VALUE } from "../../../utils/data";

/** Area chart — estimated recoverable value vs. claimed value across the year. */
export default function ValueTrendChart({ className = "" }) {
  const { t, dir } = useLanguage();

  const data = useMemo(
    () => MONTHLY_VALUE.map((row) => ({ ...row, month: t(`months.${row.monthKey}`) })),
    [t]
  );

  return (
    <ChartCard
      title={t("dashboard.charts.valueTitle")}
      subtitle={t("dashboard.charts.valueSub")}
      icon={CalendarRange}
      legend={
        <div className="flex items-center gap-4">
          <LegendChip color="#296374" label={t("dashboard.charts.detected")} />
          <LegendChip color="#629fad" label={t("dashboard.charts.recovered")} />
        </div>
      }
      className={className}
    >
      <div role="img" aria-label={t("dashboard.charts.valueTitle")}>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="gradValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#296374" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#296374" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gradClaimed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#629fad" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#629fad" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 10 }}
              dy={8}
              interval="preserveStartEnd"
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 11 }}
              width={44}
            />
            <Tooltip
              contentStyle={tooltipStyle(dir)}
              formatter={(value) => [`${value} ${t("dashboard.charts.kUsd")}`]}
            />
            <Area
              type="monotone"
              dataKey="value"
              name={t("dashboard.charts.detected")}
              stroke="#296374"
              strokeWidth={2.5}
              fill="url(#gradValue)"
            />
            <Area
              type="monotone"
              dataKey="claimed"
              name={t("dashboard.charts.recovered")}
              stroke="#629fad"
              strokeWidth={2.5}
              fill="url(#gradClaimed)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
