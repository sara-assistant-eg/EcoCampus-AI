import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { translations } from "./translations";

const LanguageContext = createContext(null);

const STORAGE_KEY = "ecocampus-lang";

/**
 * Looks up a translation by dot-path key.
 * Tries an exact key match first so keys containing hyphens
 * (e.g. "status.in-progress") resolve correctly.
 */
function lookup(obj, key) {
  if (obj != null && key in obj) return obj[key];
  return key
    .split(".")
    .reduce((acc, part) => (acc == null ? undefined : acc[part]), obj);
}

/**
 * Global language provider. Persists the choice, syncs `<html lang/dir>`
 * for RTL and exposes `t()` for translation lookups with `{param}` interpolation.
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || "en";
    } catch {
      return "en";
    }
  });

  const dir = lang === "ar" ? "rtl" : "ltr";
  const locale = lang === "ar" ? "ar-EG" : "en-US";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = lookup(translations[lang], "meta.title");
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable — ignore */
    }
  }, [lang, dir]);

  const t = useCallback(
    (key, params) => {
      let str =
        lookup(translations[lang], key) ?? lookup(translations.en, key) ?? key;
      if (params) {
        for (const [name, value] of Object.entries(params)) {
          str = str.replaceAll(`{${name}}`, value);
        }
      }
      return str;
    },
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, dir, locale, t }),
    [lang, dir, locale, t]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
