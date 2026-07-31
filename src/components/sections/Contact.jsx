import { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import SectionHeading from "../ui/SectionHeading";
import AnimatedSection from "../ui/AnimatedSection";

const CONTACT_INFO = [
  { icon: Mail, labelKey: "contact.labels.email", valueKey: "contact.values.email" },
  { icon: Phone, labelKey: "contact.labels.phone", valueKey: "contact.values.phone" },
  { icon: MapPin, labelKey: "contact.labels.visit", valueKey: "contact.values.address" },
  { icon: Clock, labelKey: "contact.labels.response", valueKey: "contact.values.response" },
];

const inputCls =
  "w-full rounded-xl border border-primary/10 bg-cream-light/60 px-4 py-3 text-sm text-primary placeholder:text-slate-400 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

/**
 * Contact / demo-request section with a React Hook Form powered form
 * and validation. Shows an inline success state after submit.
 */
export default function Contact() {
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [sent, setSent] = useState(false);

  const onSubmit = () => {
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-cream pb-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("contact.eyebrow")}
          title={t("contact.title")}
          subtitle={t("contact.subtitle")}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          {/* ---------- Contact info ---------- */}
          <AnimatedSection variant="left" className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between gap-8 rounded-3xl bg-gradient-to-br from-primary to-secondary p-8 shadow-card">
              <div>
                <h3 className="text-xl font-semibold text-white">{t("contact.talkTitle")}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {t("contact.talkSub")}
                </p>
                <ul className="mt-8 space-y-5">
                  {CONTACT_INFO.map((item) => (
                    <li key={item.labelKey} className="flex items-center gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-light backdrop-blur">
                        <item.icon size={19} />
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-wide text-white/45">
                          {t(item.labelKey)}
                        </span>
                        <span className="block text-sm font-medium text-white">
                          {t(item.valueKey)}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs leading-relaxed text-white/60">{t("contact.onboarding")}</p>
              </div>
            </div>
          </AnimatedSection>

          {/* ---------- Form ---------- */}
          <AnimatedSection variant="right" className="lg:col-span-3">
            <div className="rounded-3xl border border-primary/5 bg-white p-6 shadow-soft sm:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid min-h-[24rem] place-items-center text-center"
                  >
                    <div>
                      <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
                        <CheckCircle2 size={32} />
                      </span>
                      <h3 className="mt-5 text-xl font-semibold text-primary">
                        {t("contact.success.title")}
                      </h3>
                      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
                        {t("contact.success.text")}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="grid gap-5 sm:grid-cols-2"
                  >
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-primary">
                        {t("contact.form.name")}
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder={t("contact.form.namePh")}
                        className={inputCls}
                        aria-invalid={errors.name ? "true" : "false"}
                        {...register("name", {
                          required: t("contact.errors.nameReq"),
                          minLength: { value: 2, message: t("contact.errors.nameMin") },
                        })}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-500" role="alert">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-primary">
                        {t("contact.form.email")}
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder={t("contact.form.emailPh")}
                        className={inputCls}
                        aria-invalid={errors.email ? "true" : "false"}
                        {...register("email", {
                          required: t("contact.errors.emailReq"),
                          pattern: {
                            value: /^\S+@\S+\.\S+$/,
                            message: t("contact.errors.emailInvalid"),
                          },
                        })}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-500" role="alert">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="organization" className="mb-1.5 block text-sm font-medium text-primary">
                        {t("contact.form.org")}
                      </label>
                      <input
                        id="organization"
                        type="text"
                        placeholder={t("contact.form.orgPh")}
                        className={inputCls}
                        {...register("organization")}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="region" className="mb-1.5 block text-sm font-medium text-primary">
                        {t("contact.form.region")}
                      </label>
                      <input
                        id="region"
                        type="text"
                        placeholder={t("contact.form.regionPh")}
                        className={inputCls}
                        {...register("region")}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-primary">
                        {t("contact.form.message")}
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        placeholder={t("contact.form.messagePh")}
                        className={`${inputCls} resize-none`}
                        aria-invalid={errors.message ? "true" : "false"}
                        {...register("message", {
                          required: t("contact.errors.messageReq"),
                          minLength: { value: 10, message: t("contact.errors.messageMin") },
                        })}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-500" role="alert">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-secondary to-accent px-6 py-3.5 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow active:scale-[0.98] sm:w-auto"
                      >
                        <Send size={16} className="rtl:-scale-x-100" />
                        {t("contact.form.send")}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
