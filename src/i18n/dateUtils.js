/**
 * Formats an ISO date string for the active locale,
 * e.g. "Jul 31, 2026" (en-US) or "31 يوليو 2026" (ar-EG).
 */
export function formatDate(iso, locale) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
