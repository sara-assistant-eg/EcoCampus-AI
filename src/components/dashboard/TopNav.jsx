import { useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, ChevronRight, Menu, Search } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { useAuth } from "../../auth/AuthContext";
import LanguageToggle from "../../i18n/LanguageToggle";
import { NOTIFICATIONS } from "../../utils/data";

const PAGE_KEYS = {
  "/dashboard": "overview",
  "/dashboard/map": "map",
  "/dashboard/hotspots": "hotspots",
  "/dashboard/analytics": "analytics",
  "/dashboard/claims": "claims",
  "/dashboard/subscriptions": "subscriptions",
  "/dashboard/settings": "settings",
};

/**
 * Sticky dashboard header with page title, search, language switcher,
 * notifications dropdown and the signed-in user.
 */
export default function TopNav({ onMenuClick }) {
  const { pathname } = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);
  const { t } = useLanguage();

  const pageKey = PAGE_KEYS[pathname] ?? "overview";

  const { user, signOut } = useAuth();
  return (
    <header className="sticky top-0 z-20 border-b border-primary/5 bg-white/80 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label={t("sidebar.overview")}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream text-primary transition-colors hover:bg-cream-dark lg:hidden"
        >
          <Menu size={19} />
        </button>

        {/* Page title */}
        <div className="min-w-0">
          <p className="hidden text-[11px] uppercase tracking-widest text-slate-400 sm:block">
            {t(`topnav.subtitles.${pageKey}`)}
          </p>
          <h1 className="truncate text-base font-semibold text-primary sm:text-lg">
            {t(`topnav.titles.${pageKey}`)}
          </h1>
        </div>

        <div className="ms-auto flex items-center gap-2 sm:gap-3">
          {/* Search */}
          <label className="relative hidden md:block">
            <Search
              size={16}
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder={t("topnav.searchPh")}
              aria-label={t("topnav.searchPh")}
              className="w-56 rounded-xl border border-primary/10 bg-cream-light/70 py-2.5 ps-10 pe-4 text-sm text-primary placeholder:text-slate-400 transition-all focus:w-72 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </label>

          <LanguageToggle />
          {user && (
            <button type="button" onClick={signOut} title={user.email} className="rounded-lg border border-primary/15 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/5">
              {document.documentElement.lang === "ar" ? "خروج" : "Sign out"}
            </button>
          )}

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              aria-label={t("topnav.notifications")}
              aria-expanded={notifOpen}
              className="relative grid h-10 w-10 place-items-center rounded-xl bg-cream text-primary transition-colors hover:bg-cream-dark"
            >
              <Bell size={18} />
              <span className="absolute end-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-cream" aria-hidden="true" />
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="absolute end-0 top-12 w-80 rounded-2xl border border-primary/5 bg-white p-2 shadow-card"
                >
                  <div className="flex items-center justify-between px-3 py-2">
                    <p className="text-sm font-semibold text-primary">{t("topnav.notifications")}</p>
                    <button
                      type="button"
                      className="text-xs font-medium text-accent-dark transition-colors hover:text-secondary"
                    >
                      {t("topnav.markAll")}
                    </button>
                  </div>
                  <ul>
                    {NOTIFICATIONS.map((n) => (
                      <li key={n.id}>
                        <button
                          type="button"
                          className="w-full rounded-xl px-3 py-3 text-start transition-colors hover:bg-cream-light"
                        >
                          <p className="flex items-start gap-2.5 text-sm text-primary">
                            <span
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                n.unread ? "bg-accent" : "bg-slate-300"
                              }`}
                              aria-hidden="true"
                            />
                            {t(n.titleKey)}
                          </p>
                          <p className="mt-1 ps-4 text-xs text-slate-400">{t(n.timeKey)}</p>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="flex w-full items-center justify-center gap-1 rounded-xl bg-cream py-2.5 text-xs font-medium text-secondary transition-colors hover:bg-cream-dark"
                  >
                    {t("topnav.viewAll")}
                    <ChevronRight size={13} className="rtl:-scale-x-100" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <span className="hidden h-8 w-px bg-primary/10 sm:block" aria-hidden="true" />

          {/* User */}
          <button
            type="button"
            className="flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-cream"
            aria-label={t("topnav.officer")}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-secondary to-accent text-xs font-semibold text-white">
              NM
            </span>
            <span className="hidden text-start sm:block">
              <span className="block text-sm font-medium leading-tight text-primary">
                {t("people.Nour Mohamed")}
              </span>
              <span className="block text-[11px] text-slate-400">{t("topnav.officer")}</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
