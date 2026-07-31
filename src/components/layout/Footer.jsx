import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import Logo from "../ui/Logo";
import { FOOTER_LINKS, SOCIALS } from "../../utils/constants";

/* Maps social icon keys to lucide components */
const SOCIAL_ICONS = { Linkedin, Twitter, Facebook, Instagram };

/**
 * Landing page footer — brand, quick links, resources and contact.
 */
export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary-dark text-white/70">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">{t("footer.blurb")}</p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-white"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <nav key={col.titleKey} aria-label={t(col.titleKey)}>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
                {t(col.titleKey)}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.labelKey}>
                    {link.href.startsWith("/") && !link.href.startsWith("#") ? (
                      <Link
                        to={link.href}
                        className="text-sm transition-colors hover:text-accent-light"
                      >
                        {t(link.labelKey)}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm transition-colors hover:text-accent-light"
                      >
                        {t(link.labelKey)}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
              {t("footer.contact")}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={15} className="shrink-0 text-accent" aria-hidden="true" />
                {t("contact.values.email")}
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="shrink-0 text-accent" aria-hidden="true" />
                {t("contact.values.phone")}
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                {t("contact.values.address")}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs sm:flex-row sm:px-6 lg:px-8">
          <p>{t("footer.rights")}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-accent-light">
              {t("footer.privacy")}
            </a>
            <a href="#" className="transition-colors hover:text-accent-light">
              {t("footer.terms")}
            </a>
            <span className="text-white/40">{t("footer.builtFor")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
