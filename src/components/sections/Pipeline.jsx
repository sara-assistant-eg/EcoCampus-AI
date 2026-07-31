import { ArrowRight, Satellite, ScanSearch, Map as MapIcon, Handshake } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import SectionHeading from "../ui/SectionHeading";
import AnimatedSection from "../ui/AnimatedSection";

const STEPS = [
  { key: "capture", icon: Satellite },
  { key: "analyze", icon: ScanSearch },
  { key: "map", icon: MapIcon },
  { key: "claim", icon: Handshake },
];

/**
 * "How It Works" — a four-step pipeline showing the journey from
 * satellite capture to recovery claims.
 */
export default function Pipeline() {
  const { t } = useLanguage();

  return (
    <section id="how" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("pipeline.eyebrow")}
          title={t("pipeline.title")}
          subtitle={t("pipeline.subtitle")}
        />

        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <AnimatedSection key={step.key} delay={i * 0.12} amount={0.15}>
                <li className="relative h-full rounded-2xl border border-primary/5 bg-cream-light/60 p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-card">
                  <span className="absolute end-5 top-5 text-4xl font-bold text-primary/10" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white shadow-soft">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 font-semibold text-primary">{t(`pipeline.steps.${step.key}.title`)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {t(`pipeline.steps.${step.key}.text`)}
                  </p>
                  {i < STEPS.length - 1 && (
                    <span className="absolute -end-4 top-1/2 hidden -translate-y-1/2 text-accent lg:block" aria-hidden="true">
                      <ArrowRight size={20} className="rtl:-scale-x-100" />
                    </span>
                  )}
                </li>
              </AnimatedSection>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
