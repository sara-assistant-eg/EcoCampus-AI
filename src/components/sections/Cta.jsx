import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import Button from "../ui/Button";

/**
 * CTA banner — large centered call-to-action over a gradient panel.
 */
export default function Cta() {
  const { t } = useLanguage();

  return (
    <section className="bg-cream px-4 py-24 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 48, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-primary-light to-secondary px-6 py-20 text-center shadow-card sm:px-12"
      >
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.5, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -start-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-accent/30 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.45, 0.3] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -end-20 top-0 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl"
        />

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-light backdrop-blur">
            <Sparkles size={14} />
            {t("cta.badge")}
          </span>
          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {t("cta.title")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70">
            {t("cta.subtitle")}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href="#contact" variant="white" size="lg">
              {t("cta.requestDemo")}
              <ArrowRight size={18} className="rtl:-scale-x-100" />
            </Button>
            <Button to="/dashboard" variant="outlineLight" size="lg">
              {t("cta.explore")}
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
