import { Link } from "react-router-dom";
import { Satellite } from "lucide-react";

/**
 * EcoCampus AI brand mark — gradient tile with a satellite icon
 * and the wordmark. `light` renders white text (for dark surfaces).
 */
export default function Logo({ light = false, className = "" }) {
  return (
    <Link
      to="/"
      aria-label="EcoCampus AI — home"
      className={`group flex items-center gap-2.5 ${className}`}
    >
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
        <Satellite size={22} strokeWidth={2.2} />
        <span className="absolute -end-1 -top-1 h-3 w-3 rounded-full border-2 border-cream bg-accent-light" />
      </span>
      <span
        className={`text-lg font-semibold tracking-tight ${
          light ? "text-white" : "text-primary"
        }`}
      >
        EcoCampus<span className="text-accent"> AI</span>
      </span>
    </Link>
  );
}
