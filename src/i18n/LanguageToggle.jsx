import { Languages } from "lucide-react";
import { useLanguage } from "./LanguageContext";

/**
 * Language switcher — shows the *target* language name and toggles
 * between English and Arabic. `variant` adapts to light/dark surfaces.
 */
export default function LanguageToggle({ variant = "light", className = "" }) {
  const { lang, setLang } = useLanguage();

  const isArabic = lang === "ar";
  const label = isArabic ? "English" : "العربية";
  const labelText = isArabic ? "Switch to English" : "التبديل إلى العربية";

  const styles =
    variant === "dark"
      ? "border border-white/20 bg-white/10 text-white/85 hover:bg-white/20 hover:text-white"
      : "border border-primary/10 bg-cream-light/70 text-primary hover:bg-cream-dark";

  return (
    <button
      type="button"
      onClick={() => setLang(isArabic ? "en" : "ar")}
      aria-label={labelText}
      title={labelText}
      className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 ${styles} ${className}`}
    >
      <Languages size={15} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
