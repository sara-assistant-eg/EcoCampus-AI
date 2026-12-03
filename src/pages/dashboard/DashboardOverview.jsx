import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import OverviewCards from "../../components/dashboard/OverviewCards";
import DetectionTrendChart from "../../components/dashboard/charts/DetectionTrendChart";
import WasteCompositionChart from "../../components/dashboard/charts/WasteCompositionChart";
import RiskDistributionChart from "../../components/dashboard/charts/RiskDistributionChart";
import ValueTrendChart from "../../components/dashboard/charts/ValueTrendChart";
import LiveWeather from "../../components/dashboard/LiveWeather";
import WasteMap from "../../components/dashboard/map/WasteMap";
import HotspotsTable from "../../components/dashboard/HotspotsTable";
import { HOTSPOTS } from "../../utils/data";

/** Dashboard home — KPIs, charts, satellite map and latest detections. */
export default function DashboardOverview() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <LiveWeather />

      {/* KPI cards */}
      <OverviewCards />

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DetectionTrendChart />
        <WasteCompositionChart />
        <RiskDistributionChart />
        <ValueTrendChart />
      </div>

      {/* Map + recent detections */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="xl:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-primary sm:text-base">
              <MapPin size={16} className="text-accent-dark" aria-hidden="true" />
              {t("dashboard.map.live")}
            </h2>
            <Link
              to="/dashboard/map"
              className="flex items-center gap-1 text-xs font-medium text-secondary transition-colors hover:text-accent-dark"
            >
              {t("dashboard.map.fullScreen")} <ArrowRight size={13} className="rtl:-scale-x-100" />
            </Link>
          </div>
          <WasteMap className="h-[400px] xl:h-[520px]" />
        </div>

        <div className="xl:col-span-3">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-primary sm:text-base">
              {t("dashboard.overview.recent")}
            </h2>
            <Link
              to="/dashboard/hotspots"
              className="flex items-center gap-1 text-xs font-medium text-secondary transition-colors hover:text-accent-dark"
            >
              {t("dashboard.overview.viewAll")} <ArrowRight size={13} className="rtl:-scale-x-100" />
            </Link>
          </div>
          <div className="rounded-2xl border border-primary/5 bg-white p-2 shadow-soft">
            <HotspotsTable hotspots={HOTSPOTS.slice(0, 7)} compact />
          </div>
        </div>
      </div>
    </div>
  );
}
