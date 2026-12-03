import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Flame,
  Handshake,
  Layers,
  Ruler,
  Satellite,
  ScanSearch,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import SectionHeading from "../ui/SectionHeading";
import AnimatedSection from "../ui/AnimatedSection";
import { FEATURES } from "../../utils/constants";

/* Maps icon keys from constants to lucide components */
const ICONS = {
  Satellite,
  ScanSearch,
  Layers,
  Ruler,
  AlertTriangle,
  Flame,
  Handshake,
  BarChart3,
};

/**
 * "What We Do" — 8-card feature grid with hover lift animations.
 */
export default function Features() {
  const { t, lang } = useLanguage();

  return (
    <section id="features" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("features.eyebrow")}
          title={t("features.title")}
          subtitle={t("features.subtitle")}
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => {
            const Icon = ICONS[feature.icon] ?? Satellite;
            return (
              <AnimatedSection key={feature.titleKey} delay={(i % 4) * 0.1} amount={0.15}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-primary/5 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:shadow-card">
                  {/* Gradient hairline revealed on hover */}
                  <span
                    className="absolute inset-x-0 top-0 h-1 origin-start scale-x-0 bg-gradient-to-r from-secondary to-accent transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/15 text-secondary transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-secondary group-hover:to-accent group-hover:text-white">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 font-semibold text-primary">{t(feature.titleKey)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {t(feature.textKey)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-dark opacity-0 transition-all duration-300 group-hover:opacity-100">
                    {t("features.learnMore")}
                    <ArrowUpRight size={14} className="rtl:-scale-x-100" />
                  </span>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
        <p className="mt-10 text-center">
          <Link to="/yolo" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90">
            {lang === "ar" ? "جرّب نموذج YOLOv8 التجريبي في متصفحك" : "Try the demo YOLOv8 model in your browser"}
            <ArrowUpRight size={14} className="rtl:-scale-x-100" />
          </Link>
        </p>
      </div>
    </section>
  );
}
