import { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Bell,
  Building2,
  CheckCircle2,
  Save,
  User,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

const inputCls =
  "w-full rounded-xl border border-primary/10 bg-cream-light/60 px-4 py-3 text-sm text-primary placeholder:text-slate-400 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

/** Small accessible toggle switch. */
function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${
        checked ? "bg-accent" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-300 ${
          checked ? "start-[22px]" : "start-0.5"
        }`}
      />
    </button>
  );
}

/** Settings page — profile, organization and notification preferences. */
export default function SettingsPage() {
  const { t } = useLanguage();
  const [notifications, setNotifications] = useState([
    { id: "email", labelKey: "dashboard.settings.notifItems.email.label", descKey: "dashboard.settings.notifItems.email.desc", checked: true },
    { id: "push", labelKey: "dashboard.settings.notifItems.push.label", descKey: "dashboard.settings.notifItems.push.desc", checked: true },
    { id: "weekly", labelKey: "dashboard.settings.notifItems.weekly.label", descKey: "dashboard.settings.notifItems.weekly.desc", checked: false },
    { id: "sms", labelKey: "dashboard.settings.notifItems.sms.label", descKey: "dashboard.settings.notifItems.sms.desc", checked: false },
  ]);
  const [savedProfile, setSavedProfile] = useState(false);
  const [savedOrg, setSavedOrg] = useState(false);

  const {
    register: registerProfile,
    handleSubmit: submitProfile,
    formState: { errors: profileErrors },
  } = useForm({
    defaultValues: {
      fullName: "Nour Mohamed",
      email: "nour@ecocampus.ai",
      role: "dashboard.settings.roles.manager",
    },
  });

  const {
    register: registerOrg,
    handleSubmit: submitOrg,
    formState: { errors: orgErrors },
  } = useForm({
    defaultValues: {
      organization: "Nile Recycling Group",
      region: "regions.nileWestBank",
      timezone: "Africa/Cairo (GMT+2)",
    },
  });

  const flash = (setter) => {
    setter(true);
    setTimeout(() => setter(false), 3500);
  };

  const toggleNotification = (id) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, checked: !n.checked } : n))
    );

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      {/* ---------- Profile ---------- */}
      <section
        aria-label={t("dashboard.settings.profile")}
        className="rounded-2xl border border-primary/5 bg-white p-6 shadow-soft"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-secondary">
            <User size={18} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-primary sm:text-base">
              {t("dashboard.settings.profile")}
            </h2>
            <p className="text-xs text-slate-400">{t("dashboard.settings.profileSub")}</p>
          </div>
        </div>

        <form
          className="mt-6 space-y-4"
          onSubmit={submitProfile(() => flash(setSavedProfile))}
          noValidate
        >
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-primary">
              {t("dashboard.settings.fullName")}
            </label>
            <input
              id="fullName"
              type="text"
              className={inputCls}
              aria-invalid={profileErrors.fullName ? "true" : "false"}
              {...registerProfile("fullName", { required: t("contact.errors.nameReq") })}
            />
            {profileErrors.fullName && (
              <p className="mt-1.5 text-xs text-red-500" role="alert">
                {profileErrors.fullName.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-primary">
              {t("dashboard.settings.email")}
            </label>
            <input
              id="email"
              type="email"
              className={inputCls}
              aria-invalid={profileErrors.email ? "true" : "false"}
              {...registerProfile("email", {
                required: t("contact.errors.emailReq"),
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: t("contact.errors.emailInvalid"),
                },
              })}
            />
            {profileErrors.email && (
              <p className="mt-1.5 text-xs text-red-500" role="alert">
                {profileErrors.email.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="role" className="mb-1.5 block text-sm font-medium text-primary">
              {t("dashboard.settings.role")}
            </label>
            <select id="role" className={inputCls} {...registerProfile("role")}>
              <option value="dashboard.settings.roles.manager">
                {t("dashboard.settings.roles.manager")}
              </option>
              <option value="dashboard.settings.roles.analyst">
                {t("dashboard.settings.roles.analyst")}
              </option>
              <option value="dashboard.settings.roles.admin">
                {t("dashboard.settings.roles.admin")}
              </option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-2">
            <AnimatePresence>
              {savedProfile && (
                <motion.p
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5 text-xs font-medium text-emerald-600"
                >
                  <CheckCircle2 size={14} /> {t("dashboard.settings.saved")}
                </motion.p>
              )}
            </AnimatePresence>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-secondary to-accent px-5 py-2.5 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
            >
              <Save size={15} aria-hidden="true" />
              {t("dashboard.settings.save")}
            </button>
          </div>
        </form>
      </section>

      {/* ---------- Organization ---------- */}
      <section
        aria-label={t("dashboard.settings.org")}
        className="rounded-2xl border border-primary/5 bg-white p-6 shadow-soft"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-secondary">
            <Building2 size={18} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-primary sm:text-base">
              {t("dashboard.settings.org")}
            </h2>
            <p className="text-xs text-slate-400">{t("dashboard.settings.orgSub")}</p>
          </div>
        </div>

        <form
          className="mt-6 space-y-4"
          onSubmit={submitOrg(() => flash(setSavedOrg))}
          noValidate
        >
          <div>
            <label htmlFor="organization" className="mb-1.5 block text-sm font-medium text-primary">
              {t("dashboard.settings.organization")}
            </label>
            <input
              id="organization"
              type="text"
              className={inputCls}
              aria-invalid={orgErrors.organization ? "true" : "false"}
              {...registerOrg("organization", { required: t("contact.errors.nameReq") })}
            />
            {orgErrors.organization && (
              <p className="mt-1.5 text-xs text-red-500" role="alert">
                {orgErrors.organization.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="region" className="mb-1.5 block text-sm font-medium text-primary">
              {t("dashboard.settings.region")}
            </label>
            <select id="region" className={inputCls} {...registerOrg("region")}>
              {[
                "regions.nileWestBank",
                "regions.kimaDistrict",
                "regions.komOmbo",
                "regions.edfu",
                "regions.aswanIndustrial",
              ].map((key) => (
                <option key={key} value={key}>
                  {t(key)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="timezone" className="mb-1.5 block text-sm font-medium text-primary">
              {t("dashboard.settings.timezone")}
            </label>
            <select id="timezone" className={inputCls} {...registerOrg("timezone")}>
              <option>Africa/Cairo (GMT+2)</option>
              <option>Europe/London (GMT+1)</option>
              <option>Africa/Nairobi (GMT+3)</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-2">
            <AnimatePresence>
              {savedOrg && (
                <motion.p
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5 text-xs font-medium text-emerald-600"
                >
                  <CheckCircle2 size={14} /> {t("dashboard.settings.saved")}
                </motion.p>
              )}
            </AnimatePresence>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-secondary to-accent px-5 py-2.5 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
            >
              <Save size={15} aria-hidden="true" />
              {t("dashboard.settings.save")}
            </button>
          </div>
        </form>
      </section>

      {/* ---------- Notifications ---------- */}
      <section
        aria-label={t("dashboard.settings.notifs")}
        className="rounded-2xl border border-primary/5 bg-white p-6 shadow-soft xl:col-span-2"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-secondary">
            <Bell size={18} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-primary sm:text-base">
              {t("dashboard.settings.notifs")}
            </h2>
            <p className="text-xs text-slate-400">{t("dashboard.settings.notifsSub")}</p>
          </div>
        </div>

        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {notifications.map((n) => (
            <li
              key={n.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-primary/5 bg-cream-light/50 p-4"
            >
              <span>
                <span className="block text-sm font-medium text-primary">{t(n.labelKey)}</span>
                <span className="block text-xs text-slate-400">{t(n.descKey)}</span>
              </span>
              <Switch
                checked={n.checked}
                onChange={() => toggleNotification(n.id)}
                label={t(n.labelKey)}
              />
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Danger zone ---------- */}
      <section
        aria-label={t("dashboard.settings.danger")}
        className="rounded-2xl border border-red-200 bg-red-50/50 p-6 xl:col-span-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-100 text-red-500">
              <AlertTriangle size={18} />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-primary">
                {t("dashboard.settings.danger")}
              </h2>
              <p className="text-xs text-slate-400">{t("dashboard.settings.dangerSub")}</p>
            </div>
          </div>
          <button
            type="button"
            className="rounded-xl border border-red-300 px-5 py-2.5 text-sm font-medium text-red-500 transition-all duration-300 hover:bg-red-500 hover:text-white"
          >
            {t("dashboard.settings.reset")}
          </button>
        </div>
      </section>
    </div>
  );
}
