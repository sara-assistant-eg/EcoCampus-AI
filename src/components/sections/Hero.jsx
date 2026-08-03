import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Flame, Radar, Satellite, Sparkles } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import Button from "../ui/Button";
import { HERO_STATS } from "../../utils/constants";

/* Entrance animation variants for the hero content */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/* Mock heat spots for the satellite-map illustration */
const HEAT_SPOTS = [
  { top: "22%", start: "18%", size: 22, color: "#629fad" },
  { top: "38%", start: "62%", size: 30, color: "#e3c567" },
  { top: "55%", start: "40%", size: 44, color: "#ef4444" },
  { top: "70%", start: "24%", size: 26, color: "#f59e0b" },
  { top: "78%", start: "70%", size: 34, color: "#7cb98d" },
  { top: "30%", start: "86%", size: 18, color: "#629fad" },
];

/**
 * Hero section — dark gradient stage with animated blobs, staggered
 * copy on the left and a satellite-intelligence illustration on the right.
 */
export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-light to-secondary pb-24 pt-36 lg:pt-44">
      {/* Ambient animated blobs */}
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -start-32 top-10 h-96 w-96 rounded-full bg-accent/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -30, 25, 0], y: [0, 35, -25, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="pointer-events-none absolute -end-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-emerald-400/15 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 25, -30, 0], y: [0, -20, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 6 }}
        className="pointer-events-none absolute start-1/2 top-1/2 h-80 w-80 -translate-x-1/2 rtl:-translate-x-1/2 rounded-full bg-secondary/30 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        {/* ---------- Copy ---------- */}
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-accent-light backdrop-blur"
          >
            <Satellite size={14} />
            {t("hero.badge")}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl xl:text-6xl"
          >
            EcoCampus<span className="text-gradient"> AI</span>
          </motion.h1>

          <motion.p variants={item} className="mt-3 text-xl font-semibold text-white/90 sm:text-2xl">
            {t("hero.title1")}
            <span className="text-gradient block">{t("hero.title2")}</span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <Button to="/dashboard" size="lg">
              {t("hero.getStarted")}
              <ArrowRight size={18} className="rtl:-scale-x-100" />
            </Button>
            <Button href="#about" variant="outlineLight" size="lg">
              {t("hero.learnMore")}
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.labelKey}>
                <p className="text-2xl font-semibold text-white sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs text-white/55">{t(stat.labelKey)}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ---------- Satellite-intelligence illustration ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 64, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="relative rounded-3xl border border-white/10 bg-white/95 p-5 shadow-card backdrop-blur sm:p-6">
            {/* Window header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <p className="text-xs font-medium text-slate-400">{t("hero.live")}</p>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                {t("hero.liveBadge")}
              </span>
            </div>

            {/* Mini stat cards */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { label: t("hero.total"), value: "1,284" },
                { label: t("hero.tons"), value: "9,640 t" },
                { label: t("hero.valueLabel"), value: "$2.4M" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-cream-light p-3">
                  <p className="text-lg font-semibold text-primary sm:text-xl">{s.value}</p>
                  <p className="text-[11px] text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Mock satellite map with heat spots */}
            <div className="relative mt-5 h-44 overflow-hidden rounded-2xl border border-slate-100 bg-gradient-to-br from-secondary-light to-accent-light">
              <div className="bg-grid absolute inset-0" aria-hidden="true" />
              {HEAT_SPOTS.map((spot, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                  className="absolute rounded-full blur-[1px]"
                  style={{
                    top: spot.top,
                    insetInlineStart: spot.start,
                    width: spot.size,
                    height: spot.size,
                    backgroundColor: spot.color,
                    boxShadow: `0 0 18px ${spot.color}`,
                  }}
                />
              ))}
              {/* Radar sweep */}
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0, 0.6, 0], scale: [0.6, 1.6, 1.6] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut" }}
                className="absolute start-[40%] top-[55%] h-6 w-6 rounded-full border border-white/80"
              />
              {/* Detection card */}
              <div className="absolute bottom-3 start-3 flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2 shadow-soft backdrop-blur">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-red-100 text-red-500">
                  <Flame size={15} />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold text-primary">WS-1041</span>
                  <span className="block text-[10px] text-slate-400">2,400 t · 96%</span>
                </span>
              </div>
            </div>

            {/* Sparkline + legend */}
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4">
              <div>
                <p className="text-xs text-slate-500">{t("hero.confidenceLabel")}</p>
                <p className="mt-1 text-xl font-semibold text-primary">94.6%</p>
              </div>
              <svg viewBox="0 0 120 40" className="h-10 w-28" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke="#629fad"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="0,32 18,26 36,29 54,18 72,21 90,10 108,13 120,6"
                />
              </svg>
            </div>
          </div>

          {/* Floating chips */}
          <FloatingChip
            className="-end-3 -top-7 sm:-end-8"
            delay={0}
            icon={<Radar size={18} />}
            title={t("hero.ai.title")}
            subtitle={t("hero.ai.sub")}
          />
          <FloatingChip
            className="-start-3 top-1/3 sm:-start-10"
            delay={1.4}
            icon={<Satellite size={18} />}
            title={t("hero.satellite.title")}
            subtitle={t("hero.satellite.sub")}
          />
          <FloatingChip
            className="-bottom-6 end-8"
            delay={2.8}
            icon={<Flame size={18} />}
            title={t("hero.heat.title")}
            subtitle={t("hero.heat.sub")}
          />
        </motion.div>
      </div>

      {/* Trust strip */}
      <div className="relative mx-auto mt-20 flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 sm:px-6 lg:px-8">
        {t("hero.trust").map((name, i) => (
          <p key={i} className="flex items-center gap-2 text-sm font-medium text-white/40">
            <CheckCircle2 size={14} className="text-accent" aria-hidden="true" />
            {name}
          </p>
        ))}
        <Link
          to="/dashboard"
          className="text-sm font-semibold text-accent-light transition-colors hover:text-white"
        >
          {t("hero.viewLive")} →
        </Link>
      </div>
    </section>
  );
}

/** Small glassy card that gently floats up and down. */
function FloatingChip({ icon, title, subtitle, className = "", delay = 0 }) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute z-10 flex items-center gap-3 rounded-2xl border border-white/40 bg-white/90 px-4 py-3 shadow-card backdrop-blur-md ${className}`}
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white">
        {icon}
      </span>
      <span>
        <span className="block text-xs font-semibold text-primary">{title}</span>
        <span className="block text-[11px] text-slate-500">{subtitle}</span>
      </span>
    </motion.div>
  );
}
