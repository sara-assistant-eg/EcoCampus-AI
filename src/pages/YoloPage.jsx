import { useEffect, useRef, useState } from "react";
import { Upload, AlertTriangle, ScanSearch, Info, ExternalLink } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useLanguage } from "../i18n/LanguageContext";

const SIZE = 448, SCORE = 0.25, IOU = 0.45, N = 4116;
const MODEL = "/models/waste-yolov8n.onnx";
let sessionPromise = null;

function getSession() {
  if (!sessionPromise) {
    sessionPromise = (async () => {
      const ort = await import("onnxruntime-web/wasm");
      ort.env.wasm.wasmPaths = "/ort/";
      ort.env.wasm.numThreads = 1;
      const s = await ort.InferenceSession.create(MODEL, { executionProviders: ["wasm"] });
      return { ort, s };
    })().catch((e) => { sessionPromise = null; throw e; });
  }
  return sessionPromise;
}

function iou(a, b) {
  const x1 = Math.max(a[0], b[0]), y1 = Math.max(a[1], b[1]), x2 = Math.min(a[2], b[2]), y2 = Math.min(a[3], b[3]);
  const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
  const u = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - inter;
  return u > 0 ? inter / u : 0;
}

async function detect(img) {
  const { ort, s } = await getSession();
  const W = img.naturalWidth, H = img.naturalHeight;
  const r = Math.min(SIZE / W, SIZE / H);
  const nw = Math.round(W * r), nh = Math.round(H * r);
  const px = Math.floor((SIZE - nw) / 2), py = Math.floor((SIZE - nh) / 2);
  const c = document.createElement("canvas");
  c.width = SIZE; c.height = SIZE;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.fillStyle = "rgb(114,114,114)"; g.fillRect(0, 0, SIZE, SIZE);
  g.drawImage(img, px, py, nw, nh);
  const d = g.getImageData(0, 0, SIZE, SIZE).data;
  const f = new Float32Array(3 * SIZE * SIZE);
  const plane = SIZE * SIZE;
  for (let i = 0; i < plane; i++) {
    f[i] = d[i * 4] / 255; f[plane + i] = d[i * 4 + 1] / 255; f[2 * plane + i] = d[i * 4 + 2] / 255;
  }
  const out = await s.run({ images: new ort.Tensor("float32", f, [1, 3, SIZE, SIZE]) });
  const o = out[Object.keys(out)[0]].data; // [1,5,N]
  const cand = [];
  for (let i = 0; i < N; i++) {
    const sc = o[4 * N + i];
    if (sc < SCORE) continue;
    const cx = o[i], cy = o[N + i], w = o[2 * N + i], h = o[3 * N + i];
    cand.push({ score: sc, box: [(cx - w / 2 - px) / r, (cy - h / 2 - py) / r, (cx + w / 2 - px) / r, (cy + h / 2 - py) / r] });
  }
  cand.sort((a, b) => b.score - a.score);
  const keep = [];
  for (const k of cand) if (keep.every((m) => iou(m.box, k.box) < IOU)) keep.push(k);
  return keep.map((k) => ({ score: k.score, box: [Math.max(0, k.box[0]), Math.max(0, k.box[1]), Math.min(W, k.box[2]), Math.min(H, k.box[3])] }));
}

const T = {
  en: {
    eyebrow: "YOLOv8 model · runs in your browser", title: "Try the waste detection model",
    sub: "Upload a drone or aerial photo. The model runs on your device, nothing is uploaded to any server.",
    warn: "Demo model: YOLOv8n trained on public drone imagery (CC-BY-4.0, INS Waste-Dumpsites-DroneImagery). Not satellite, not Egypt. Held-out test: precision 32%, recall 36%, mAP50 23%. Prototype only.",
    weak: "Weak model: it finds some piles and misses many. Do not rely on it.",
    pick: "Choose an image", loading: "Loading the model (about 12 MB, first time only)...", running: "Detecting...",
    count: (n) => `${n} possible waste ${n === 1 ? "area" : "areas"} found (confidence 0.25 or higher)`,
    none: "No detections at confidence 0.25 or higher. The model also misses many real piles.",
    err: "Could not load or run the model in this browser. Try another browser or a desktop device.",
    sample: "Sample output (not your image)", sampleNote: "Example of the model's output on a test drone photo, produced offline by the model team.",
    how: "How it works", howText: "Your image is resized to 448x448 with padding, run through YOLOv8n (ONNX, onnxruntime-web, WebAssembly), then boxes with confidence 0.25 or higher are filtered with non-max suppression (IoU 0.45) and drawn on your image.",
    credits: "Credits", c1: "Training data: INS Waste-Dumpsites-DroneImagery, licensed CC-BY-4.0.", c2: "Model architecture: YOLOv8 by Ultralytics (AGPL-3.0, open source).", c3: "Inference: ONNX Runtime Web (MIT).",
    file: "Image file",
  },
  ar: {
    eyebrow: "نموذج YOLOv8 · يعمل داخل متصفحك", title: "جرّب نموذج اكتشاف المخلفات",
    sub: "ارفع صورة جوية أو بطائرة مسيّرة. النموذج يعمل على جهازك ولا يتم رفع أي شيء إلى خادم.",
    warn: "نموذج تجريبي: YOLOv8n مدرَّب على صور طائرات مسيّرة عامة (CC-BY-4.0، INS Waste-Dumpsites-DroneImagery). ليس صور أقمار صناعية وليس من مصر. على بيانات اختبار منفصلة: الدقة 32%، الاستدعاء 36%، mAP50 23%. نموذج أولي فقط.",
    weak: "نموذج ضعيف: يكتشف بعض أكوام المخلفات ويفوّت كثيراً منها. لا تعتمد عليه.",
    pick: "اختر صورة", loading: "جارٍ تحميل النموذج (نحو 12 ميجابايت، أول مرة فقط)...", running: "جارٍ الاكتشاف...",
    count: (n) => (n === 1 ? "تم العثور على منطقة محتملة واحدة للمخلفات (ثقة 0.25 أو أعلى)" : `تم العثور على ${n} مناطق محتملة للمخلفات (ثقة 0.25 أو أعلى)`),
    none: "لا توجد اكتشافات بثقة 0.25 أو أعلى. والنموذج يفوّت أيضاً أكواماً حقيقية كثيرة.",
    err: "تعذر تحميل النموذج أو تشغيله في هذا المتصفح. جرّب متصفحاً آخر أو جهاز كمبيوتر.",
    sample: "مثال على المخرجات (ليست صورتك)", sampleNote: "مثال لمخرجات النموذج على صورة اختبار بطائرة مسيّرة، أنتجه فريق النموذج خارج الموقع.",
    how: "طريقة العمل", howText: "تتم إعادة تحجيم صورتك إلى 448×448 مع حشو، ثم تمريرها في YOLOv8n (ONNX عبر onnxruntime-web وWebAssembly)، ثم تُصفّى المربعات بثقة 0.25 فأعلى بكبت القيم غير العظمى (IoU 0.45) وتُرسم على صورتك.",
    credits: "المصادر", c1: "بيانات التدريب: INS Waste-Dumpsites-DroneImagery بترخيص CC-BY-4.0.", c2: "بنية النموذج: YOLOv8 من Ultralytics (AGPL-3.0، مفتوح المصدر).", c3: "الاستدلال: ONNX Runtime Web (MIT).",
    file: "ملف الصورة",
  },
};

export default function YoloPage() {
  const { lang, dir } = useLanguage();
  const u = T[lang];
  const canvas = useRef(null);
  const [state, setState] = useState("idle");
  const [n, setN] = useState(0);
  const [ms, setMs] = useState(null);

  useEffect(() => { document.title = "EcoCampus AI · YOLOv8"; }, []);

  async function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setState("loading");
    try {
      const img = new Image();
      img.src = URL.createObjectURL(file);
      await img.decode();
      await getSession();
      setState("running");
      await new Promise((r) => setTimeout(r, 30));
      const t0 = performance.now();
      const dets = await detect(img);
      setMs(Math.round(performance.now() - t0));
      const c = canvas.current;
      c.width = img.naturalWidth; c.height = img.naturalHeight;
      const g = c.getContext("2d");
      g.drawImage(img, 0, 0);
      const lw = Math.max(2, Math.round(Math.max(c.width, c.height) / 300));
      g.lineWidth = lw; g.font = `bold ${lw * 7}px sans-serif`; g.textBaseline = "top";
      for (const d of dets) {
        const [x1, y1, x2, y2] = d.box;
        g.strokeStyle = "#1d4ed8"; g.strokeRect(x1, y1, x2 - x1, y2 - y1);
        const label = `waste ${d.score.toFixed(2)}`;
        const tw = g.measureText(label).width + 6;
        g.fillStyle = "#1d4ed8"; g.fillRect(x1, y1, tw, lw * 7 + 4);
        g.fillStyle = "#fff"; g.fillText(label, x1 + 3, y1 + 2);
      }
      setN(dets.length);
      setState("done");
    } catch (err) {
      console.error(err);
      setState("error");
    }
  }

  return (
    <div className="bg-cream" dir={dir}>
      <Navbar />
      <header className="bg-gradient-to-br from-primary-dark via-primary to-secondary px-4 pb-14 pt-32 text-white sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-light"><ScanSearch size={14} />{u.eyebrow}</span>
          <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{u.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/75">{u.sub}</p>
        </div>
      </header>
      <main className="mx-auto max-w-4xl space-y-6 px-4 pb-28 pt-8 sm:px-6">
        <div role="note" className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <Info size={18} className="mt-0.5 shrink-0" /><p>{u.warn}</p>
        </div>

        <section className="rounded-2xl bg-white p-5 shadow-soft sm:p-7">
          <label className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-primary/20 px-4 py-8 text-center text-primary hover:border-accent">
            <Upload size={26} className="text-accent-dark" />
            <span className="font-semibold">{u.pick}</span>
            <input type="file" accept="image/*" onChange={onFile} className="sr-only" aria-label={u.file} />
          </label>
          {state === "loading" && <p className="mt-4 text-sm text-primary/70" aria-live="polite">{u.loading}</p>}
          {state === "running" && <p className="mt-4 text-sm text-primary/70" aria-live="polite">{u.running}</p>}
          {state === "error" && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{u.err}</p>}
          {state === "done" && (
            <p className="mt-4 text-sm font-semibold text-primary" aria-live="polite">{n > 0 ? u.count(n) : u.none}{ms != null && <span className="font-normal text-primary/50"> · {ms} ms</span>}</p>
          )}
          {state === "done" && (
            <p className="mt-2 flex items-start gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900"><AlertTriangle size={16} className="mt-0.5 shrink-0" />{u.weak}</p>
          )}
          <canvas ref={canvas} className={`mt-4 h-auto w-full rounded-xl ${state === "done" ? "" : "hidden"}`} />
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-soft sm:p-7">
          <h2 className="text-lg font-bold text-primary">{u.sample}</h2>
          <img src="/images/yolo-sample-output.jpg" alt={u.sample} loading="lazy" className="mt-3 w-full max-w-md rounded-xl" />
          <p className="mt-2 text-xs text-primary/60">{u.sampleNote}</p>
        </section>

        <section className="rounded-2xl bg-white p-5 text-sm text-primary/80 shadow-soft sm:p-7">
          <h2 className="text-lg font-bold text-primary">{u.how}</h2>
          <p className="mt-2 leading-relaxed">{u.howText}</p>
          <h2 className="mt-5 text-lg font-bold text-primary">{u.credits}</h2>
          <ul className="mt-2 list-disc space-y-1 ps-5">
            <li>{u.c1}</li><li>{u.c2}</li><li>{u.c3}</li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
