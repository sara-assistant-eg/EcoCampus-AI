import { Link } from "react-router-dom";
import { Home, Satellite } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import Button from "../components/ui/Button";

/** 404 page with quick navigation back to the app. */
export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="grid min-h-screen place-items-center bg-cream px-4">
      <div className="text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-secondary to-accent text-white shadow-card">
          <Satellite size={36} />
        </span>
        <h1 className="mt-8 text-6xl font-bold tracking-tight text-primary">404</h1>
        <p className="mt-3 text-lg font-medium text-primary">{t("notFound.title")}</p>
        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">{t("notFound.text")}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button to="/" variant="dark">
            <Home size={16} />
            {t("notFound.home")}
          </Button>
          <Button to="/dashboard" variant="outlineDark">
            {t("notFound.dashboard")}
          </Button>
        </div>
        <p className="mt-8 text-xs text-slate-400">{t("notFound.tagline")}</p>
      </div>
    </div>
  );
}
