import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  CircleDollarSign,
  Clock,
  Flame,
  Gauge,
  Leaf,
  Scale,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

const CARDS = [
  { labelKey: "dashboard.cards.total", value: 284, icon: Flame, tint: "bg-secondary/10 text-secondary", trend: "+8.2%", up: true },
  { labelKey: "dashboard.cards.volume", value: 9.64, suffix: "k t", decimals: 2, icon: Scale, tint: "bg-accent/15 text-accent-dark", trend: "+4.1%", up: true },
  { labelKey: "dashboard.cards.value", value: 2.4, prefix: "$", suffix: "M", decimals: 1, icon: CircleDollarSign, tint: "bg-emerald-100 text-emerald-600", trend: "+6.3%", up: true },
  { labelKey: "dashboard.cards.impact", value: 12.8, suffix: "k t CO₂e", decimals: 1, icon: Leaf, tint: "bg-emerald-100 text-emerald-600", trend: "+14.6%", up: true },
  { labelKey: "dashboard.cards.pending", value: 12, icon: Clock, tint: "bg-amber-100 text-amber-600", trend: "-3.2%", up: false },
  { labelKey: "dashboard.cards.confidence", value: 94.6, suffix: "%", decimals: 1, icon: Gauge, tint: "bg-blue-100 text-blue-600", trend: "+1.2%", up: true },
];

/**
 * Single KPI card with an animated CountUp value and trend chip.
 */
export function StatCard({
  labelKey,
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  icon: Icon,
  tint,
  trend,
  up,
  className = "",
}) {
  const { t } = useLanguage();
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`rounded-2xl border border-primary/5 bg-white p-5 shadow-soft ${className}`}
    >
      <div className="flex items-start justify-between">
        <span className={`grid h-11 w-11 place-items-center rounded-xl ${tint}`}>
          <Icon size={20} />
        </span>
        <span
          className={`flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold ${
            up ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
          }`}
        >
          {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trend}
        </span>
      </div>
      <p className="mt-4 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
        <CountUp
          end={value}
          duration={2.2}
          decimals={decimals}
          separator=","
          prefix={prefix}
          suffix={suffix}
        />
      </p>
      <p className="mt-1 text-sm text-slate-500">{t(labelKey)}</p>
    </motion.article>
  );
}

/** Grid of overview KPI cards for the dashboard home. */
export default function OverviewCards({ cards = CARDS, className = "" }) {
  return (
    <section
      aria-label="Key metrics"
      className={`grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 ${className}`}
    >
      {cards.map((card) => (
        <StatCard key={card.labelKey} {...card} />
      ))}
    </section>
  );
}
