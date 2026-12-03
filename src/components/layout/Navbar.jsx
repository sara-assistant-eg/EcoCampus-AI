import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import useScrolled from "../../hooks/useScrolled";
import { useLanguage } from "../../i18n/LanguageContext";
import LanguageToggle from "../../i18n/LanguageToggle";
import Logo from "../ui/Logo";
import { NAV_LINKS } from "../../utils/constants";

/**
 * Sticky navbar — transparent over the dark hero, turning into a
 * frosted white bar once the page is scrolled. Includes an animated
 * mobile hamburger menu and the language switcher.
 */
export default function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);
  const { t, dir } = useLanguage();
  const { pathname } = useLocation();
  const fixHref = (h) => (h.startsWith("#") && pathname !== "/" ? "/" + h : h);

  const solid = scrolled || open;
  const slideX = dir === "rtl" ? 24 : -24;

  const linkCls = (isDashboard = false) =>
    `relative text-sm font-medium transition-colors duration-300 after:absolute after:-bottom-1.5 after:start-0 after:h-0.5 after:w-0 after:rounded-full after:bg-accent after:transition-all after:duration-300 hover:after:w-full ${
      solid ? "text-primary hover:text-secondary" : "text-white/85 hover:text-white"
    } ${isDashboard ? "after:!w-full" : "hover:after:w-full"}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-white/85 py-3 shadow-soft backdrop-blur-xl" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo light={!solid} />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) =>
            link.external ? (
              <Link key={link.labelKey} to={link.href} className={linkCls(true)}>
                {t(link.labelKey)}
              </Link>
            ) : (
              <a key={link.labelKey} href={fixHref(link.href)} className={linkCls()}>
                {t(link.labelKey)}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle variant={solid ? "light" : "dark"} className="hidden lg:inline-flex" />
          <Link
            to="/dashboard"
            className="hidden rounded-xl bg-white px-6 py-3 text-sm font-medium text-primary shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream-light hover:shadow-card lg:inline-flex"
          >
            {t("nav.getStarted")}
          </Link>

          {/* Animated hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`relative grid h-11 w-11 place-items-center rounded-xl transition-colors lg:hidden ${
              solid ? "bg-cream text-primary" : "bg-white/10 text-white"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid place-items-center"
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-primary-dark lg:hidden"
          >
            <div className="space-y-1 px-4 py-6 sm:px-6">
              <div className="mb-3 flex justify-end">
                <LanguageToggle variant="dark" />
              </div>
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.labelKey}
                  initial={{ x: slideX, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                >
                  {link.external ? (
                    <Link
                      to={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      {t(link.labelKey)}
                    </Link>
                  ) : (
                    <a
                      href={fixHref(link.href)}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      {t(link.labelKey)}
                    </a>
                  )}
                </motion.div>
              ))}
              <Link
                to="/dashboard"
                onClick={() => setOpen(false)}
                className="mt-4 block rounded-xl bg-gradient-to-r from-secondary to-accent px-4 py-3 text-center text-base font-medium text-white shadow-soft"
              >
                {t("nav.getStarted")}
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
