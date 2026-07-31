import { NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  CreditCard,
  Flame,
  Handshake,
  LayoutDashboard,
  LogOut,
  Map,
  Settings,
  X,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import Logo from "../ui/Logo";

const NAV_ITEMS = [
  { to: "/dashboard", labelKey: "sidebar.overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/map", labelKey: "sidebar.map", icon: Map },
  { to: "/dashboard/hotspots", labelKey: "sidebar.hotspots", icon: Flame },
  { to: "/dashboard/analytics", labelKey: "sidebar.analytics", icon: BarChart3 },
  { to: "/dashboard/claims", labelKey: "sidebar.claims", icon: Handshake },
  { to: "/dashboard/subscriptions", labelKey: "sidebar.subscriptions", icon: CreditCard },
  { to: "/dashboard/settings", labelKey: "sidebar.settings", icon: Settings },
];

/**
 * Dark primary-colored sidebar. Fixed on desktop, slide-in drawer
 * with a scrim overlay on mobile. Mirrors to the right in RTL.
 */
export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleLogout = () => {
    onClose();
    navigate("/");
  };

  return (
    <>
      {/* Scrim overlay (mobile only) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-30 bg-primary-dark/60 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed inset-y-0 start-0 z-40 flex w-64 flex-col bg-primary transition-transform duration-300 ${
          open ? "translate-x-0" : "max-lg:-translate-x-full max-lg:rtl:translate-x-full"
        }`}
        aria-label={t("topnav.commandCenter")}
      >
        {/* Brand + mobile close */}
        <div className="flex items-center justify-between px-5 py-6">
          <Logo light />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-white/70 transition-colors hover:bg-white/20 hover:text-white lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto px-4" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white/10 text-white shadow-inner"
                    : "text-white/55 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    size={18}
                    className={isActive ? "text-accent-light" : "text-white/45 group-hover:text-white"}
                  />
                  {t(item.labelKey)}
                  {isActive && (
                    <span className="ms-auto h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Recovery score widget */}
        <div className="mx-4 mb-4 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-white/45">
            {t("sidebar.ecoScore")}
          </p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-semibold text-white">78</span>
            <span className="text-xs text-white/45">/ 100</span>
          </div>
          <div
            className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-valuenow={78}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={t("sidebar.ecoScore")}
          >
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-accent to-emerald-400" />
          </div>
          <p className="mt-2 text-xs text-white/50">{t("sidebar.ptsMonth")}</p>
        </div>

        {/* Logout */}
        <div className="border-t border-white/10 p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-red-300/80 transition-all duration-200 hover:bg-red-500/10 hover:text-red-300"
          >
            <LogOut size={18} className="rtl:-scale-x-100" />
            {t("sidebar.logout")}
          </button>
        </div>
      </aside>
    </>
  );
}
