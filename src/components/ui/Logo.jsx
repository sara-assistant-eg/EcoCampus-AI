import { Link } from "react-router-dom";

/**
 * EcoCampus AI team logo (supplied by the team).
 * Light surfaces use the original artwork (public/logo.svg).
 * Dark surfaces (`light`) use public/logo-dark.png: the same artwork on a transparent
 * background with the dark navy wordmark recolored to near-white so it stays readable.
 */
export default function Logo({ light = false, className = "" }) {
  return (
    <Link
      to="/"
      aria-label="EcoCampus AI — home"
      className={`group flex items-center ${className}`}
    >
      <img
        src={light ? "/logo-dark.png" : "/logo.svg"}
        alt="EcoCampus AI"
        className="h-11 w-auto transition-transform duration-300 group-hover:scale-105"
      />
    </Link>
  );
}
