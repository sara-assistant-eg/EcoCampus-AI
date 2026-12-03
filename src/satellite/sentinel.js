import proj4 from "proj4";

const STAC = "https://earth-search.aws.element84.com/v1/search";
const CACHE_TTL = 24 * 3600 * 1000;

export const AREAS = [
  { id: "aswan", lat: 24.09, lon: 32.90, en: "Aswan city", ar: "مدينة أسوان" },
  { id: "kima", lat: 24.06, lon: 32.87, en: "Kima industrial area, Aswan", ar: "منطقة كيما الصناعية، أسوان" },
  { id: "komombo", lat: 24.45, lon: 32.93, en: "Kom Ombo", ar: "كوم أمبو" },
  { id: "edfu", lat: 24.98, lon: 32.87, en: "Edfu", ar: "إدفو" },
  { id: "cairo", lat: 30.03, lon: 31.21, en: "Cairo University area, Giza", ar: "منطقة جامعة القاهرة، الجيزة" },
];
const HALF_KM = 3; // AOI is 6 x 6 km

export function aoiBbox(a) {
  const dLat = HALF_KM / 111.32, dLon = HALF_KM / (111.32 * Math.cos((a.lat * Math.PI) / 180));
  return [a.lon - dLon, a.lat - dLat, a.lon + dLon, a.lat + dLat];
}

export async function findScene(area) {
  const key = "ecocampus-s2-" + area.id;
  try {
    const c = JSON.parse(localStorage.getItem(key));
    if (c && Date.now() - c.at < CACHE_TTL) return c.scene;
  } catch { /* ignore */ }
  const bbox = aoiBbox(area);
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 20000);
  let res;
  try {
    res = await fetch(STAC, {
      method: "POST", headers: { "content-type": "application/json" }, signal: ctl.signal,
      body: JSON.stringify({ collections: ["sentinel-2-l2a"], bbox, limit: 12, query: { "eo:cloud_cover": { lt: 30 } }, sortby: [{ field: "properties.datetime", direction: "desc" }] }),
    });
  } finally { clearTimeout(timer); }
  if (!res.ok) throw new Error("STAC " + res.status);
  const j = await res.json();
  const f = (j.features || []).find((x) => x.bbox && x.bbox[0] <= bbox[0] && x.bbox[1] <= bbox[1] && x.bbox[2] >= bbox[2] && x.bbox[3] >= bbox[3]);
  if (!f) throw new Error("no scene");
  const A = f.assets;
  const rb = (k) => ({ href: A[k].href, offset: A[k]["raster:bands"]?.[0]?.offset ?? 0, scale: A[k]["raster:bands"]?.[0]?.scale ?? 1e-4 });
  const scene = {
    id: f.id, datetime: f.properties.datetime, cloud: f.properties["eo:cloud_cover"], epsg: f.properties["proj:epsg"] || f.properties["proj:code"]?.replace("EPSG:", ""),
    tci: A.visual.href, red: rb("red"), nir: rb("nir"), swir: rb("swir16"), blue: rb("blue"), scl: A.scl.href,
  };
  try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), scene })); } catch { /* ignore */ }
  return scene;
}

async function readWindow(GeoTIFF, url, utmBox) {
  const tiff = await GeoTIFF.fromUrl(url);
  const img = await tiff.getImage();
  const [ox, oy] = img.getOrigin();
  const [rx, ry] = img.getResolution();
  const x0 = Math.max(0, Math.floor((utmBox[0] - ox) / rx) - 1), x1 = Math.min(img.getWidth(), Math.ceil((utmBox[2] - ox) / rx) + 1);
  const y0 = Math.max(0, Math.floor((utmBox[3] - oy) / ry) - 1), y1 = Math.min(img.getHeight(), Math.ceil((utmBox[1] - oy) / ry) + 1);
  const rasters = await img.readRasters({ window: [x0, y0, x1, y1] });
  return { bands: Array.from(rasters), w: x1 - x0, h: y1 - y0, ox: ox + x0 * rx, oy: oy + y0 * ry, rx, ry };
}

/** Samples a window raster at UTM x,y. Returns the pixel offset or -1. */
const idx = (r, x, y) => {
  const c = Math.floor((x - r.ox) / r.rx), l = Math.floor((y - r.oy) / r.ry);
  return c < 0 || l < 0 || c >= r.w || l >= r.h ? -1 : l * r.w + c;
};

const rampNdvi = (v) => (v < 0 ? [60, 90, 160] : v < 0.1 ? [200, 180, 140] : v < 0.2 ? [225, 215, 130] : v < 0.35 ? [160, 200, 90] : v < 0.55 ? [60, 160, 60] : [10, 100, 40]);
const rampBsi = (v) => { const t = Math.max(0, Math.min(1, (v - 0.0) / 0.3)); return [Math.round(40 + 215 * t), Math.round(110 + 60 * (1 - Math.abs(t - 0.5) * 2)), Math.round(180 * (1 - t) + 30)]; };

/** Loads the scene for an area and builds four RGBA layers on a lon/lat grid. */
export async function buildLayers(scene, area, onStep) {
  const GeoTIFF = await import("geotiff");
  const bbox = aoiBbox(area);
  const zone = Number(String(scene.epsg).slice(-2));
  const utm = proj4("EPSG:4326", `+proj=utm +zone=${zone} +datum=WGS84 +units=m +no_defs`);
  const corners = [[bbox[0], bbox[1]], [bbox[0], bbox[3]], [bbox[2], bbox[1]], [bbox[2], bbox[3]]].map((p) => utm.forward(p));
  const xs = corners.map((c) => c[0]), ys = corners.map((c) => c[1]);
  const utmBox = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  onStep?.("true color");
  const [tci, red, nir, swir, blue, scl] = await Promise.all([
    readWindow(GeoTIFF, scene.tci, utmBox), readWindow(GeoTIFF, scene.red.href, utmBox), readWindow(GeoTIFF, scene.nir.href, utmBox),
    readWindow(GeoTIFF, scene.swir.href, utmBox), readWindow(GeoTIFF, scene.blue.href, utmBox), readWindow(GeoTIFF, scene.scl, utmBox),
  ]);
  const W = 640, H = Math.round((W * (bbox[3] - bbox[1]) * 111.32) / ((bbox[2] - bbox[0]) * 111.32 * Math.cos((area.lat * Math.PI) / 180)));
  const mk = () => new Uint8ClampedArray(W * H * 4);
  const L = { truecolor: mk(), ndvi: mk(), bsi: mk(), candidates: mk() };
  const sc = (b, v) => v * b.scale + b.offset;
  const ndbiArr = new Float32Array(W * H).fill(NaN), ndviArr = new Float32Array(W * H).fill(NaN);
  for (let j = 0; j < H; j++) {
    const lat = bbox[3] - ((j + 0.5) / H) * (bbox[3] - bbox[1]);
    for (let i = 0; i < W; i++) {
      const lon = bbox[0] + ((i + 0.5) / W) * (bbox[2] - bbox[0]);
      const [x, y] = utm.forward([lon, lat]);
      const o = (j * W + i) * 4, p = j * W + i;
      const it = idx(tci, x, y);
      if (it >= 0) { L.truecolor[o] = tci.bands[0][it]; L.truecolor[o + 1] = tci.bands[1][it]; L.truecolor[o + 2] = tci.bands[2][it]; L.truecolor[o + 3] = tci.bands[0][it] + tci.bands[1][it] + tci.bands[2][it] === 0 ? 0 : 255; }
      const ir = idx(red, x, y), inr = idx(nir, x, y), isw = idx(swir, x, y), ib = idx(blue, x, y), isc = idx(scl, x, y);
      if (ir < 0 || inr < 0 || isw < 0 || ib < 0 || isc < 0) continue;
      const s = scl.bands[0][isc];
      const bad = s === 0 || s === 1 || s === 3 || s === 8 || s === 9 || s === 10 || s === 11;
      const r = sc(scene.red, red.bands[0][ir]), n = sc(scene.nir, nir.bands[0][inr]), w = sc(scene.swir, swir.bands[0][isw]), b = sc(scene.blue, blue.bands[0][ib]);
      const ndvi = (n - r) / (n + r || 1), bsi = ((w + r) - (n + b)) / ((w + r) + (n + b) || 1);
      if (s === 6 || bad) { // water or cloud/shadow: leave transparent in index layers
        continue;
      }
      let c = rampNdvi(ndvi); L.ndvi.set([c[0], c[1], c[2], 255], o);
      c = rampBsi(bsi); L.bsi.set([c[0], c[1], c[2], 255], o);
      ndviArr[p] = ndvi; ndbiArr[p] = (w - n) / (w + n || 1);
    }
  }
  // Experimental screening (unvalidated): pixels in the top 10% of this view's own NDBI with NDVI < 0.15.
  // By construction this flags roughly 5-10% of any view, so it is only a relative "look here" hint.
  const nd = [];
  for (let p = 0; p < W * H; p++) if (ndbiArr[p] === ndbiArr[p] && ndviArr[p] < 0.15) nd.push(ndbiArr[p]);
  nd.sort((a, b) => a - b);
  const thr = nd.length ? nd[Math.floor(nd.length * 0.9)] : Infinity;
  for (let p = 0; p < W * H; p++) if (ndbiArr[p] === ndbiArr[p] && ndviArr[p] < 0.15 && ndbiArr[p] >= thr) L.candidates.set([220, 38, 38, 200], p * 4);
  const mPerPx = ((bbox[2] - bbox[0]) * 111.32 * 1000 * Math.cos((area.lat * Math.PI) / 180)) / W;
  return { layers: L, W, H, bbox, mPerPx };
}
