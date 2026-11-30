import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3 } from "lucide-react";
import ChartCard, { tooltipStyle } from "./ChartCard";
import { useLanguage } from "../../../i18n/LanguageContext";
import { WASTE_COMPOSITION, WASTE_TYPE_COLORS } from "../../../utils/data";

/** Bar chart — estimated volume in tons per waste category. */
export default function WasteCompositionChart({ className = "" }) {
  const { t, dir } = useLanguage();

  const data = useMemo(
    () => WASTE_COMPOSITION.map((row) => ({ ...row, category: t(row.wasteTypeKey) })),
    [t]
  );

  return (
    <ChartCard
      title={t("dashboard.charts.compositionTitle")}
      subtitle={t("dashboard.charts.compositionSub")}
      icon={BarChart3}
      className={className}
    >
      <div role="img" aria-label={t("dashboard.charts.compositionTitle")}>
        <ResponsiveContainer width="100%" height={292}>
          <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="category"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 10 }}
              interval={0}
              angle={-35}
              textAnchor="end"
              height={96}
              dy={4}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 11 }}
              width={44}
            />
            <Tooltip
              contentStyle={tooltipStyle(dir)}
              cursor={{ fill: "rgb(98 159 173 / 0.08)" }}
              formatter={(value) => [`${value} ${t("dashboard.charts.tons")}`]}
            />
            <Bar
              dataKey="value"
              name={t("dashboard.charts.tons")}
              radius={[8, 8, 0, 0]}
              maxBarSize={46}
            >
              {data.map((entry) => (
                <Cell key={entry.wasteTypeKey} fill={WASTE_TYPE_COLORS[entry.wasteTypeKey.replace("waste.", "")]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
