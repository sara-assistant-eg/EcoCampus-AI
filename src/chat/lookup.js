import { translations } from "../i18n/translations.js";

function dig(obj, key) {
  if (obj != null && key in obj) return obj[key];
  return key.split(".").reduce((a, p) => (a == null ? undefined : a[p]), obj);
}

/** Translation lookup for any language, falling back to English. */
export function tr(lang, key) {
  return dig(translations[lang], key) ?? dig(translations.en, key) ?? key;
}

export const fmt = (n, lang) => Number(n).toLocaleString(lang === "ar" ? "ar-EG" : "en-US");
