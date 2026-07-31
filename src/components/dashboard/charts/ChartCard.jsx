import { useLanguage } from "../../../i18n/LanguageContext";

/**
 * Shared tooltip styling for all Recharts tooltips —
 * rounded, frosted and on-brand. Font adapts to the active language.
 */
export function tooltipStyle(dir) {
  return {
    borderRadius: 14,
    border: "1px solid #ededce",
    boxShadow: "0 18px 40px -16px rgb(12 44 85 / 0.25)",
    fontFamily:
      dir === "rtl"
        ? "'Cairo', ui-sans-serif, sans-serif"
        : "'Poppins', ui-sans-serif, sans-serif",
    fontSize: 13,
    background: "#ffffff",
    padding: "10px 14px",
    direction: dir,
  };
}

/**
 * White card wrapper used by every dashboard chart —
 * title, icon, subtitle and optional legend chips in the header.
 */
export default function ChartCard({
  title,
  subtitle,
  icon: Icon,
  legend,
  children,
  className = "",
}) {
  return (
    <article
      className={`rounded-2xl border border-primary/5 bg-white p-5 shadow-soft sm:p-6 ${className}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-secondary">
            <Icon size={18} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-primary sm:text-base">{title}</h3>
            {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
          </div>
        </div>
        {legend}
      </div>
      <div className="mt-4">{children}</div>
    </article>
  );
}

/** Small inline legend chip, e.g. ● Reported — ● Resolved. */
export function LegendChip({ color, label }) {
  return (
    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
