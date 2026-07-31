import { Check, CreditCard, Sparkles } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { PLANS } from "../../utils/data";

/** Subscriptions page — current plan banner and the three plan cards. */
export default function SubscriptionsPage() {
  const { t } = useLanguage();
  const currentPlan = "professional";

  return (
    <div className="space-y-6">
      {/* Current plan banner */}
      <section
        aria-label={t("dashboard.subs.current")}
        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-primary to-secondary p-6 text-white shadow-soft sm:p-8"
      >
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-accent-light backdrop-blur">
            <CreditCard size={22} />
          </span>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/50">
              {t("dashboard.subs.current")}
            </p>
            <p className="mt-0.5 text-lg font-semibold">
              {t(`dashboard.subs.plans.${currentPlan}`)}
            </p>
            <p className="mt-1 text-sm text-white/65">{t("dashboard.subs.bannerSub")}</p>
          </div>
        </div>
        <button
          type="button"
          className="rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-primary shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream-light"
        >
          {t("dashboard.subs.manageBilling")}
        </button>
      </section>

      {/* Plan cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const active = plan.id === currentPlan;
          return (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card ${
                plan.popular ? "border-accent ring-2 ring-accent/30" : "border-primary/5"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 end-5 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-secondary to-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white shadow-soft">
                  <Sparkles size={11} aria-hidden="true" />
                  Popular
                </span>
              )}

              <h3 className="text-sm font-semibold text-primary">{t(plan.nameKey)}</h3>
              <p className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight text-primary">
                  ${plan.price}
                </span>
                {plan.price > 0 && <span className="text-xs text-slate-400">{t("dashboard.subs.perMonth")}</span>}
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.featureKeys.map((featureKey) => (
                  <li key={featureKey} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <span className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                      <Check size={11} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {t(featureKey)}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                disabled={active}
                className={`mt-7 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-300 ${
                  active
                    ? "cursor-default border border-primary/10 bg-cream text-slate-400"
                    : plan.popular
                      ? "bg-gradient-to-r from-secondary to-accent text-white shadow-soft hover:-translate-y-0.5 hover:shadow-glow"
                      : "border border-primary/15 text-primary hover:border-secondary hover:text-secondary"
                }`}
              >
                {active
                  ? t("dashboard.subs.currentPlan")
                  : plan.price === 0
                    ? t("hero.getStarted")
                    : plan.id === "enterprise"
                      ? t("dashboard.subs.contactSales")
                      : t("dashboard.subs.upgrade")}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
