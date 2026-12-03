import { Link } from "react-router-dom";

/**
 * EcoCampus AI team logo (supplied by the team, public/logo.svg).
 * The wordmark is dark, so on dark surfaces (`light`) it sits on a white pill.
 */
export default function Logo({ light = false, className = "" }) {
  return (
    <Link
      to="/"
      aria-label="EcoCampus AI — home"
      className={`group flex items-center ${className}`}
    >
      <span className={light ? "rounded-xl bg-white px-2.5 py-1 shadow-soft" : ""}>
        <img
          src="/logo.svg"
          alt="EcoCampus AI"
          className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
        />
      </span>
    </Link>
  );
}
