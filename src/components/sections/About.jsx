import { motion } from "framer-motion";
import {
  BarChart3,
  CheckCircle2,
  Cpu,
  Eye,
  Globe2,
  Leaf,
  Satellite,
  Target,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import SectionHeading from "../ui/SectionHeading";
import AnimatedSection from "../ui/AnimatedSection";
import { ABOUT_ITEMS } from "../../utils/constants";

/* Maps icon keys from constants to lucide components */
const ICONS = { Target, Eye, Satellite, Leaf };

/**
 * About section — mission, vision, sustainability and technology
 * in a two-column layout with a collage-style illustration.
 */
export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-24 bg-cream py-24">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* ---------- Illustration collage ---------- */}
        <AnimatedSection variant="left" className="relative">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-8 shadow-card sm:p-10">
            <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            {/* Decorative rings */}
            <div className="absolute -end-16 -top-16 h-56 w-56 rounded-full border border-white/10" aria-hidden="true" />
            <div className="absolute -end-8 -top-8 h-56 w-56 rounded-full border border-white/10" aria-hidden="true" />

            <div className="relative flex h-72 flex-col justify-between sm:h-80">
              <div className="flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-accent-light backdrop-blur">
                  <Satellite size={28} />
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
                  {t("about.region")}
                </span>
              </div>
              <div>
                <p className="text-3xl font-semibold leading-snug text-white">
                  {t("about.quote")}
                </p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
                  {t("about.quoteSub")}
                </p>
              </div>
            </div>

            {/* Floating mini-cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -end-4 top-16 flex items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-card backdrop-blur sm:-end-8"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-600">
                <CheckCircle2 size={20} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-primary">94.6%</span>
                <span className="block text-[11px] text-slate-500">{t("about.mini.accuracy")}</span>
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              className="absolute -bottom-6 start-6 flex items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-card backdrop-blur"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/20 text-secondary">
                <Globe2 size={20} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-primary">1,284+</span>
                <span className="block text-[11px] text-slate-500">{t("about.mini.sites")}</span>
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
              className="absolute -end-3 bottom-20 flex items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-card backdrop-blur sm:-end-7"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-100 text-blue-600">
                <BarChart3 size={20} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-primary">$2.4M</span>
                <span className="block text-[11px] text-slate-500">{t("about.mini.value")}</span>
              </span>
            </motion.div>
          </div>

          {/* Small decorative satellite badge */}
          <span className="absolute -start-3 -top-5 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-secondary shadow-soft sm:-start-6">
            <Satellite size={14} className="text-accent" aria-hidden="true" />
            {t("about.liveInRegion")}
          </span>
        </AnimatedSection>

        {/* ---------- Copy ---------- */}
        <div>
          <SectionHeading
            align="left"
            eyebrow={t("about.eyebrow")}
            title={t("about.title")}
            subtitle={t("about.subtitle")}
          />

          <div className="mt-10 space-y-6">
            {ABOUT_ITEMS.map((item, i) => {
              const Icon = ICONS[item.icon] ?? Leaf;
              return (
                <AnimatedSection key={item.titleKey} variant="right" delay={i * 0.08}>
                  <div className="group flex gap-5 rounded-2xl bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/15 text-secondary transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-secondary group-hover:to-accent group-hover:text-white">
                      <Icon size={22} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-primary">{t(item.titleKey)}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                        {t(item.textKey)}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
