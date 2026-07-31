/**
 * Status / risk pill badge with a color dot.
 * Tones: detected, under-review, claimed, recovered, monitoring, low, medium, high, critical.
 */
export default function Badge({ tone = "detected", label, className = "" }) {
  const tones = {
    detected: "bg-sky-100 text-sky-700",
    "under-review": "bg-amber-100 text-amber-700",
    claimed: "bg-violet-100 text-violet-700",
    recovered: "bg-emerald-100 text-emerald-700",
    monitoring: "bg-slate-100 text-slate-600",
    low: "bg-emerald-100 text-emerald-700",
    medium: "bg-amber-100 text-amber-700",
    high: "bg-orange-100 text-orange-700",
    critical: "bg-red-100 text-red-700",
  };

  const dots = {
    detected: "bg-sky-500",
    "under-review": "bg-amber-500",
    claimed: "bg-violet-500",
    recovered: "bg-emerald-500",
    monitoring: "bg-slate-400",
    low: "bg-emerald-500",
    medium: "bg-amber-500",
    high: "bg-orange-500",
    critical: "bg-red-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone]} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dots[tone]}`} aria-hidden="true" />
      {label}
    </span>
  );
}
