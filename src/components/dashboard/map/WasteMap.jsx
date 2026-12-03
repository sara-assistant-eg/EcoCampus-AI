import { useEffect, useMemo, useRef, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import {
  Cog,
  Flame,
  Hammer,
  Layers,
  Leaf,
  Map as MapIcon,
  Ruler,
  Satellite,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Wheat,
} from "lucide-react";
import { useLanguage } from "../../../i18n/LanguageContext";
import Badge from "../../ui/Badge";
import MapLegend from "./MapLegend";
import { HOTSPOTS, STATUS_COLORS, WASTE_TYPE_COLORS } from "../../../utils/data";

/** Circle pin with a white waste-type icon inside, colored by category. */
const pinIcon = (wasteTypeKey) =>
  L.divIcon({
    className: "ecocampus-type-marker",
    html: `<div class="ecocampus-type-pin" style="--pin:${WASTE_TYPE_COLORS[wasteTypeKey] ?? "#629fad"}">
      <span></span>
    </div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -18],
  });

/** Fits the map to all markers on first render. */
function FitBounds({ markers }) {
  const map = useMap();
  useEffect(() => {
    if (markers.length) {
      map.fitBounds(L.latLngBounds(markers.map((m) => m.coords)), {
        padding: [48, 48],
        maxZoom: 9,
      });
    }
  }, [map, markers]);
  return null;
}

/** Flies to the selected location whenever it changes. */
function FlyTo({ target }) {
  const map = useMap();
  useEffect(() => {
    if (target) {
      map.flyTo(target.coords, 13, { duration: 1.2 });
    }
  }, [map, target]);
  return null;
}

/**
 * Canvas heat layer over the hotspots (weighted by volume).
 * leaflet.heat attaches to the global L, so we expose it before the
 * dynamic import and teardown the layer when toggled off.
 */
function HeatLayer({ points, enabled }) {
  const map = useMap();
  const layerRef = useRef(null);

  useEffect(() => {
    if (!enabled || !points.length) return undefined;
    let cancelled = false;

    window.L = L;
    import("leaflet.heat").then(() => {
      if (cancelled || layerRef.current) return;
      layerRef.current = L.heatLayer(points, {
        radius: 28,
        blur: 20,
        maxZoom: 15,
        gradient: { 0.25: "#7cb98d", 0.5: "#e3c567", 0.75: "#f59e0b", 1: "#ef4444" },
      });
      layerRef.current.addTo(map);
    });

    return () => {
      cancelled = true;
      if (layerRef.current) {
        map.removeLayer(layerRef.current);
        layerRef.current = null;
      }
    };
  }, [map, points, enabled]);

  return null;
}

/** Satellite tiles without attribution noise (attribution preserved). */
function SatelliteTiles() {
  return (
    <TileLayer
      attribution='&copy; <a href="https://www.esri.com">Esri</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
    />
  );
}

/**
 * Interactive satellite map centered on Aswan, Egypt (24.0889, 32.8998)
 * with a streets/satellite layer toggle, an AI volume heatmap and
 * category-colored markers with rich popup cards.
 */
export default function WasteMap({
  locations = HOTSPOTS,
  selectedId = null,
  onSelect,
  className = "h-[420px]",
}) {
  const { t, dir } = useLanguage();
  const [base, setBase] = useState("satellite");
  const [showHeat, setShowHeat] = useState(true);
  const gibsDate = useMemo(() => new Date(Date.now() - 36 * 3600 * 1000).toISOString().slice(0, 10), []);
  const isAr = dir === "rtl";
  const [showMarkers, setShowMarkers] = useState(true);

  const selected = useMemo(
    () => locations.find((loc) => loc.id === selectedId) ?? null,
    [locations, selectedId]
  );

  const heatPoints = useMemo(
    () =>
      locations.map((loc) => {
        const max = Math.max(...locations.map((h) => h.volume));
        return [loc.coords[0], loc.coords[1], (loc.volume / max) * 0.9 + 0.1];
      }),
    [locations]
  );

  return (
    <div className={`relative overflow-hidden rounded-2xl shadow-soft ring-1 ring-primary/5 ${className}`}>
      <MapContainer
        center={[24.0889, 32.8998]}
        zoom={9}
        scrollWheelZoom={false}
        className="z-0 h-full w-full"
      >
        {base === "satellite" ? <SatelliteTiles /> : base === "nasa" ? (
          <TileLayer
            key={gibsDate}
            attribution='Imagery: NASA GIBS / EOSDIS (MODIS Terra true color)'
            url={`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/${gibsDate}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`}
            maxNativeZoom={9}
            maxZoom={12}
          />
        ) : (
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        )}
        <FitBounds markers={locations} />
        <FlyTo target={selected} />
        <HeatLayer points={heatPoints} enabled={showHeat} />
        {showMarkers &&
          locations.map((loc) => (
            <Marker
              key={loc.id}
              position={loc.coords}
              icon={pinIcon(loc.wasteTypeKey)}
              eventHandlers={onSelect ? { click: () => onSelect(loc.id) } : undefined}
            >
              <Popup>
                <div className="w-64" dir={dir}>
                  {/* Imagery header */}
                  <div className="relative h-28 overflow-hidden rounded-t-2xl bg-gradient-to-br from-primary to-secondary">
                    <div className="bg-grid absolute inset-0" aria-hidden="true" />
                    <div className="absolute inset-0 grid place-items-center text-white/85">
                      <Satellite size={28} aria-hidden="true" />
                    </div>
                    <span className="absolute bottom-2 start-3 text-[11px] font-medium text-white/90">
                      {t("dashboard.map.imageCapture", { text: t(loc.imageKey) })}
                    </span>
                  </div>

                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-primary">{t(loc.nameKey)}</h3>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
                        style={{ backgroundColor: WASTE_TYPE_COLORS[loc.wasteTypeKey] }}
                      >
                        {t(loc.wasteTypeKey)}
                      </span>
                      <Badge tone={loc.status} label={t(`status.${loc.status}`)} />
                      <Badge tone={loc.risk} label={t(`risk.${loc.risk}`)} />
                    </div>

                    <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-500">
                      <div className="rounded-lg bg-cream-light p-2">
                        <dt className="flex items-center gap-1 text-[10px] uppercase tracking-wide text-slate-400">
                          <Ruler size={11} aria-hidden="true" /> {t("dashboard.map.volume")}
                        </dt>
                        <dd className="mt-0.5 font-semibold text-primary">
                          {loc.volume.toLocaleString()} t
                        </dd>
                      </div>
                      <div className="rounded-lg bg-cream-light p-2">
                        <dt className="flex items-center gap-1 text-[10px] uppercase tracking-wide text-slate-400">
                          <Sparkles size={11} aria-hidden="true" /> {t("dashboard.map.confidence")}
                        </dt>
                        <dd className="mt-0.5 font-semibold text-primary">{loc.confidence}%</dd>
                      </div>
                      <div className="rounded-lg bg-cream-light p-2">
                        <dt className="flex items-center gap-1 text-[10px] uppercase tracking-wide text-slate-400">
                          <ShieldAlert size={11} aria-hidden="true" /> {t("dashboard.map.riskLevel")}
                        </dt>
                        <dd className="mt-0.5 font-semibold text-primary">
                          {t(`risk.${loc.risk}`)}
                        </dd>
                      </div>
                      <div className="rounded-lg bg-cream-light p-2">
                        <dt className="flex items-center gap-1 text-[10px] uppercase tracking-wide text-slate-400">
                          <TrendingUp size={11} aria-hidden="true" /> {t("dashboard.map.estimatedValue")}
                        </dt>
                        <dd className="mt-0.5 font-semibold text-primary">
                          ${(loc.value / 1000).toFixed(1)}k
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>

      <div className="pointer-events-none absolute bottom-3 start-3 z-[500] max-w-[75%] rounded-lg bg-white/90 px-2.5 py-1.5 text-[10px] font-medium leading-snug text-primary shadow-soft">
        {base === "nasa"
          ? (isAr ? `صور حقيقية: ناسا GIBS، MODIS، ${gibsDate} (دقة ~250م). النقاط والخريطة الحرارية توضيحية.` : `Real imagery: NASA GIBS, MODIS, ${gibsDate} (~250 m). Hotspots and heatmap are illustrative.`)
          : (isAr ? "الصور حقيقية (Esri). النقاط والخريطة الحرارية توضيحية." : "Imagery is real (Esri). Hotspots and heatmap are illustrative.")}
      </div>

      {/* Layer controls */}
      <div className="absolute end-3 top-3 z-[500] flex flex-col gap-2">
        <div className="flex overflow-hidden rounded-xl border border-primary/10 bg-white shadow-soft" role="group" aria-label={t("dashboard.map.layers")}>
          {[
            { key: "satellite", label: t("dashboard.map.satellite") },
            { key: "nasa", label: isAr ? "ناسا (حقيقي)" : "NASA daily" },
            { key: "streets", label: t("dashboard.map.streets") },
          ].map((layer) => (
            <button
              key={layer.key}
              type="button"
              aria-pressed={base === layer.key}
              onClick={() => setBase(layer.key)}
              className={`px-3 py-2 text-[11px] font-semibold transition-colors ${
                base === layer.key ? "bg-primary text-white" : "text-slate-500 hover:bg-cream"
              }`}
            >
              {layer.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={showHeat}
          onClick={() => setShowHeat((v) => !v)}
          className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-semibold shadow-soft transition-colors ${
            showHeat
              ? "border-orange-200 bg-orange-50 text-orange-600"
              : "border-primary/10 bg-white text-slate-500"
          }`}
        >
          <Flame size={13} aria-hidden="true" />
          {t("dashboard.map.heatmap")}
        </button>
        <button
          type="button"
          aria-pressed={showMarkers}
          onClick={() => setShowMarkers((v) => !v)}
          className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-semibold shadow-soft transition-colors ${
            showMarkers
              ? "border-accent/30 bg-accent/10 text-secondary"
              : "border-primary/10 bg-white text-slate-500"
          }`}
        >
          <MapIcon size={13} aria-hidden="true" />
          {t("dashboard.map.markers")}
        </button>
      </div>

      <MapLegend className="absolute bottom-4 start-4" />
    </div>
  );
}
