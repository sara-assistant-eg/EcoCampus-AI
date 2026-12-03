import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../auth/supabase";
import { useAuth } from "../auth/AuthContext";
import { useForm } from "react-hook-form";
import { Search, Plus, ShoppingBag, Tag, MapPin, Scale, Handshake, X, CheckCircle2, Trash2, Sparkles, Info } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useLanguage } from "../i18n/LanguageContext";
import { tr, fmt } from "../chat/lookup";
import { WASTE_KEYS, ZONE_KEYS, SEED_LISTINGS, LS_LISTINGS, LS_REQUESTS, loadLocal, saveLocal } from "../market/data";

const UI = {
  en: {
    eyebrow: "Marketplace · Demo",
    title: "Connect people who have waste with people who need it",
    sub: "Sellers post what they have. Buyers post what they need or search the list. Matches show up automatically so both sides save time.",
    notice: "Prototype: the listings below are examples. Anything you post or request is saved only in this browser on this device. Nothing is sent to anyone, and no payments happen here.",
    browse: "Browse listings", post: "Post a listing",
    search: "Search title, material or place…", all: "All", allTypes: "All materials", allZones: "All zones",
    offers: "For sale", wanted: "Wanted", kindAll: "Offers and requests",
    sell: "I have waste to sell", buy: "I want to buy waste",
    kind: "Listing type", waste: "Material", zone: "Zone", qty: "Quantity (tons)", price: "Price (USD per ton)", priceHint: "Leave empty if negotiable",
    ttl: "Title", ttlPh: "e.g. Rice straw after harvest", org: "Your name or organization", contact: "Contact (email or phone)", desc: "Details (optional)",
    submit: "Publish listing", required: "Required", positive: "Enter a number above 0", min3: "At least 3 characters",
    sale: "For sale", want: "Wanted", demo: "Demo", mine: "Yours", t: "t", perTon: "/ton", negotiable: "Negotiable", date: "Posted",
    matches: (n, k) => (k === "sell" ? `${n} buyer request${n === 1 ? "" : "s"} match` : `${n} seller offer${n === 1 ? "" : "s"} match`),
    request: "Contact / request", remove: "Remove",
    results: (n) => `${n} listing${n === 1 ? "" : "s"}`, none: "No listings match. Try clearing a filter.",
    reqTitle: "Send a request", reqTo: "About", yourName: "Your name", yourContact: "Your email or phone", msg: "Message",
    msgDefault: (l) => `Hello, I'm interested in "${l}". Is it still available? Quantity, price and pickup details?`,
    send: "Send request (demo)", cancel: "Cancel",
    sentTitle: "Request saved (demo)", sentText: "This is a prototype: the request was stored on this device only and was not delivered to the seller. In a full version the other side would be notified.",
    posted: "Listing published", postedText: "Saved to the shared database. Everyone can see it; contact details only signed-in users.",
    smart: (n, k) => (n === 0 ? "No matches yet. We will show them here as soon as the other side posts." : k === "sell" ? `${n} buyer request${n === 1 ? "" : "s"} already ask for this material:` : `${n} seller offer${n === 1 ? "" : "s"} already have this material:`),
    close: "Close", viewList: "View listings",
  },
  ar: {
    eyebrow: "السوق · عرض تجريبي",
    title: "اربط من عنده مخلفات بمن يحتاجها",
    sub: "البائع ينشر ما لديه. المشتري ينشر ما يحتاجه أو يبحث في القائمة. المطابقات تظهر تلقائياً ليوفّر الطرفان الوقت والجهد.",
    notice: "نموذج تجريبي: القوائم أدناه أمثلة. أي شيء تنشره أو تطلبه يُحفظ في هذا المتصفح وعلى هذا الجهاز فقط. لا يُرسل شيء لأي أحد ولا توجد مدفوعات هنا.",
    browse: "تصفّح القوائم", post: "انشر إعلاناً",
    search: "ابحث بالعنوان أو المادة أو المكان…", all: "الكل", allTypes: "كل المواد", allZones: "كل المناطق",
    offers: "معروض للبيع", wanted: "مطلوب", kindAll: "العروض والطلبات",
    sell: "عندي مخلفات للبيع", buy: "أريد شراء مخلفات",
    kind: "نوع الإعلان", waste: "المادة", zone: "المنطقة", qty: "الكمية (طن)", price: "السعر (دولار للطن)", priceHint: "اتركه فارغاً إذا كان قابلاً للتفاوض",
    ttl: "العنوان", ttlPh: "مثال: قش أرز بعد الحصاد", org: "اسمك أو اسم جهتك", contact: "وسيلة التواصل (بريد أو هاتف)", desc: "تفاصيل (اختياري)",
    submit: "انشر الإعلان", required: "مطلوب", positive: "أدخل رقماً أكبر من 0", min3: "3 أحرف على الأقل",
    sale: "للبيع", want: "مطلوب", demo: "تجريبي", mine: "إعلانك", t: "طن", perTon: "/طن", negotiable: "قابل للتفاوض", date: "نُشر",
    matches: (n, k) => (k === "sell" ? `${fmt(n, "ar")} طلب شراء مطابق` : `${fmt(n, "ar")} عرض بيع مطابق`),
    request: "تواصل / اطلب", remove: "حذف",
    results: (n) => `${fmt(n, "ar")} إعلان`, none: "لا توجد إعلانات مطابقة. جرّب إزالة أحد المرشحات.",
    reqTitle: "إرسال طلب", reqTo: "بخصوص", yourName: "اسمك", yourContact: "بريدك أو هاتفك", msg: "الرسالة",
    msgDefault: (l) => `مرحباً، أنا مهتم بـ "${l}". هل ما زال متاحاً؟ ما الكمية والسعر وتفاصيل الاستلام؟`,
    send: "أرسل الطلب (تجريبي)", cancel: "إلغاء",
    sentTitle: "تم حفظ الطلب (تجريبي)", sentText: "هذا نموذج تجريبي: الطلب حُفظ على هذا الجهاز فقط ولم يصل للبائع. في النسخة الكاملة سيتم إشعار الطرف الآخر.",
    posted: "تم نشر الإعلان", postedText: "محفوظ في قاعدة بيانات مشتركة. يراه الجميع، وبيانات التواصل للمسجّلين فقط.",
    smart: (n, k) => (n === 0 ? "لا توجد مطابقات بعد. ستظهر هنا فور نشر الطرف الآخر." : k === "sell" ? `${fmt(n, "ar")} طلب شراء يطلب هذه المادة بالفعل:` : `${fmt(n, "ar")} عرض بيع يوفّر هذه المادة بالفعل:`),
    close: "إغلاق", viewList: "عرض القوائم",
  },
};

const inputCls = "w-full rounded-xl border border-primary/15 bg-white px-3.5 py-2.5 text-sm text-primary outline-none placeholder:text-primary/40 focus:border-accent focus:ring-2 focus:ring-accent/25";
const labelCls = "mb-1.5 block text-xs font-semibold text-primary/70";

export default function MarketplacePage() {
  const { lang, dir } = useLanguage();
  const u = UI[lang];
  const { user } = useAuth();
  const ar = lang === "ar";
  const [remote, setRemote] = useState([]);
  const [loadErr, setLoadErr] = useState(false);
  const [inbox, setInbox] = useState({ received: [], sent: [] });
  const [busy, setBusy] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const [tab, setTab] = useState("browse");
  const [q, setQ] = useState("");
  const [fKind, setFKind] = useState("all");
  const [fWaste, setFWaste] = useState("all");
  const [fZone, setFZone] = useState("all");
  const [reqFor, setReqFor] = useState(null);
  const [sent, setSent] = useState(false);
  const [justPosted, setJustPosted] = useState(null);

  async function loadListings() {
    const cols = "id,user_id,kind,waste,zone,qty,price,title,org,details,created_at" + (user ? ",contact" : "");
    const { data, error } = await supabase.from("listings").select(cols).order("created_at", { ascending: false }).limit(200);
    if (error) return setLoadErr(true);
    setLoadErr(false);
    setRemote(data.map((r) => ({ id: r.id, kind: r.kind, waste: r.waste, zone: r.zone, qty: Number(r.qty), price: r.price == null ? null : Number(r.price), title: r.title, party: r.org, desc: r.details || "", contact: r.contact, date: r.created_at.slice(0, 10), shared: true, mine: !!user && r.user_id === user.id })));
  }
  async function loadInbox() {
    if (!user) return setInbox({ received: [], sent: [] });
    const { data } = await supabase.from("requests").select("id,user_id,listing_id,name,contact,message,created_at").order("created_at", { ascending: false }).limit(100);
    const rows = data || [];
    setInbox({ received: rows.filter((r) => r.user_id !== user.id), sent: rows.filter((r) => r.user_id === user.id) });
  }
  useEffect(() => { loadListings(); loadInbox(); }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const all = useMemo(() => [...remote, ...SEED_LISTINGS.map((l) => ({ ...l, demo: true }))], [remote]);
  const text = (l, k) => (typeof l[k] === "string" ? l[k] : l[k]?.[lang] || l[k]?.en || "");
  const zoneName = (l) => tr(lang, "regions." + l.zone);
  const matchesFor = (l) => all.filter((x) => x.kind !== l.kind && x.waste === l.waste && x.id !== l.id);

  const shown = all.filter((l) => {
    if (fKind !== "all" && l.kind !== fKind) return false;
    if (fWaste !== "all" && l.waste !== fWaste) return false;
    if (fZone !== "all" && l.zone !== fZone) return false;
    if (q.trim()) {
      const hay = `${l.title?.en || l.title} ${l.title?.ar || ""} ${tr("en", "waste." + l.waste)} ${tr("ar", "waste." + l.waste)} ${tr("en", "regions." + l.zone)} ${tr("ar", "regions." + l.zone)} ${l.party?.en || l.party} ${l.party?.ar || ""}`.toLowerCase();
      if (!hay.includes(q.trim().toLowerCase())) return false;
    }
    return true;
  });

  async function publish(data) {
    setBusy(true); setErrMsg("");
    const row = { kind: data.kind, waste: data.waste, zone: data.zone, qty: Number(data.qty),
      price: data.price === "" || data.price == null ? null : Number(data.price),
      title: data.title.trim(), org: data.org.trim(), contact: data.contact.trim(), details: data.desc.trim() || null };
    const { data: ins, error } = await supabase.from("listings").insert(row).select("id").single();
    setBusy(false);
    if (error) return setErrMsg((ar ? "تعذر النشر: " : "Could not publish: ") + error.message);
    await loadListings();
    setJustPosted({ id: ins.id, kind: row.kind, waste: row.waste, zone: row.zone, qty: row.qty, price: row.price, title: row.title, party: row.org, desc: row.details || "", mine: true, shared: true });
  }
  async function removeMine(id) {
    await supabase.from("listings").delete().eq("id", id);
    loadListings();
  }
  async function sendRequest(d) {
    if (reqFor.demo) {
      saveLocal(LS_REQUESTS, [{ listingId: reqFor.id, ...d, at: new Date().toISOString() }, ...loadLocal(LS_REQUESTS)]);
      return setSent("demo");
    }
    setBusy(true); setErrMsg("");
    const { error } = await supabase.from("requests").insert({ listing_id: reqFor.id, name: d.name.trim(), contact: d.contact.trim(), message: d.message.trim() });
    setBusy(false);
    if (error) return setErrMsg((ar ? "تعذر الإرسال: " : "Could not send: ") + error.message);
    setSent("real");
    loadInbox();
  }
  const signInPanel = (
    <div className="rounded-2xl bg-white p-8 text-center shadow-soft">
      <p className="text-primary">{ar ? "سجّل الدخول لنشر إعلان أو إرسال طلب. التصفح متاح للجميع." : "Sign in to post a listing or send a request. Browsing is open to everyone."}</p>
      <Link to="/login" state={{ from: "/marketplace" }} className="mt-4 inline-block rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white">{ar ? "تسجيل الدخول / إنشاء حساب" : "Sign in / Create account"}</Link>
    </div>
  );

  return (
    <div className="bg-cream" dir={dir}>
      <Navbar />
      <header className="bg-gradient-to-br from-primary-dark via-primary to-secondary px-4 pb-14 pt-32 text-white sm:px-6">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-light">
            <ShoppingBag size={14} />{u.eyebrow}
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{u.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/75">{u.sub}</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-28 pt-8 sm:px-6">
        <div role="note" className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <Info size={18} className="mt-0.5 shrink-0" /><p>{ar ? "نموذج تجريبي: الإعلانات الموسومة \"تجريبي\" أمثلة. الإعلانات الموسومة \"مشترك\" نشرها مستخدمون مسجّلون وتظهر للجميع، وبيانات التواصل تظهر للمسجّلين فقط. لا يوجد توثيق للهوية ولا مدفوعات." : "Prototype: listings tagged Demo are examples. Listings tagged Shared were posted by signed-in users and are visible to everyone; contact details are visible to signed-in users only. No identity verification, no payments."}</p>
        </div>

        <div className="mb-6 inline-flex rounded-2xl bg-white p-1 shadow-soft" role="tablist">
          {[["browse", u.browse, Search], ["post", u.post, Plus], ...(user ? [["inbox", ar ? "طلباتي" : "My requests", Handshake]] : [])].map(([k, label, Icon]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setJustPosted(null); }}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${tab === k ? "bg-primary text-white shadow-soft" : "text-primary/70 hover:text-primary"}`}>
              <Icon size={16} />{label}
            </button>
          ))}
        </div>

        {tab === "browse" && (
          <section aria-label={u.browse}>
            <div className="mb-5 grid gap-3 rounded-2xl bg-white p-4 shadow-soft md:grid-cols-4">
              <div className="relative md:col-span-4">
                <Search size={16} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-primary/40" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={u.search} className={`${inputCls} ps-10`} aria-label={u.search} />
              </div>
              <select value={fKind} onChange={(e) => setFKind(e.target.value)} className={inputCls} aria-label={u.kind}>
                <option value="all">{u.kindAll}</option><option value="sell">{u.offers}</option><option value="buy">{u.wanted}</option>
              </select>
              <select value={fWaste} onChange={(e) => setFWaste(e.target.value)} className={inputCls} aria-label={u.waste}>
                <option value="all">{u.allTypes}</option>{WASTE_KEYS.map((k) => <option key={k} value={k}>{tr(lang, "waste." + k)}</option>)}
              </select>
              <select value={fZone} onChange={(e) => setFZone(e.target.value)} className={`${inputCls} md:col-span-2`} aria-label={u.zone}>
                <option value="all">{u.allZones}</option>{ZONE_KEYS.map((k) => <option key={k} value={k}>{tr(lang, "regions." + k)}</option>)}
              </select>
            </div>
            <p className="mb-3 text-sm font-medium text-primary/70" aria-live="polite">{u.results(shown.length)}{loadErr ? (ar ? " (تعذر تحميل الإعلانات المشتركة)" : " (shared listings could not load)") : ""}</p>
            {shown.length === 0 ? (
              <div className="rounded-2xl bg-white p-10 text-center text-primary/60 shadow-soft">{u.none}</div>
            ) : (
              <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {shown.map((l) => {
                  const m = matchesFor(l).length;
                  return (
                    <li key={l.id} className="flex flex-col rounded-2xl border border-primary/5 bg-white p-5 shadow-soft">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${l.kind === "sell" ? "bg-emerald-100 text-emerald-800" : "bg-sky-100 text-sky-800"}`}>{l.kind === "sell" ? u.sale : u.want}</span>
                        <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-semibold text-secondary">{tr(lang, "waste." + l.waste)}</span>
                        <span className={`ms-auto rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${l.mine ? "bg-primary text-white" : "bg-amber-100 text-amber-800"}`}>{l.mine ? u.mine : l.demo ? u.demo : (ar ? "مشترك" : "Shared")}</span>
                      </div>
                      <h3 className="text-base font-bold text-primary">{text(l, "title")}</h3>
                      <p className="mt-1 text-sm text-primary/65">{text(l, "party")}</p>
                      {text(l, "desc") && <p className="mt-2 text-sm leading-relaxed text-primary/75">{text(l, "desc")}</p>}
                      {l.shared && l.contact && <p className="mt-2 break-all text-xs font-semibold text-secondary" dir="ltr">{l.contact}</p>}
                      <dl className="mt-4 grid grid-cols-2 gap-2 text-sm text-primary">
                        <div className="flex items-center gap-1.5"><Scale size={14} className="text-accent-dark" /><dd>{fmt(l.qty, lang)} {u.t}</dd></div>
                        <div className="flex items-center gap-1.5"><Tag size={14} className="text-accent-dark" /><dd>{l.price == null ? u.negotiable : `$${fmt(l.price, lang)} ${u.perTon}`}</dd></div>
                        <div className="col-span-2 flex items-center gap-1.5"><MapPin size={14} className="text-accent-dark" /><dd>{zoneName(l)}</dd></div>
                      </dl>
                      {m > 0 && <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-accent/10 px-2.5 py-1.5 text-xs font-semibold text-secondary"><Sparkles size={13} />{u.matches(m, l.kind)}</p>}
                      <div className="mt-auto flex items-center gap-2 pt-4">
                        {l.mine ? (
                          <button onClick={() => removeMine(l.id)} className="flex items-center gap-1.5 rounded-xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"><Trash2 size={14} />{u.remove}</button>
                        ) : (
                          <button onClick={() => { setReqFor(l); setSent(false); setErrMsg(""); }} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-secondary to-accent px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5"><Handshake size={16} />{u.request}</button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        )}

        {tab === "inbox" && user && (
          <section aria-label="inbox" className="mx-auto max-w-3xl space-y-8">
            {[[ar ? "طلبات على إعلاناتي" : "Requests on my listings", inbox.received], [ar ? "طلبات أرسلتها" : "Requests I sent", inbox.sent]].map(([h, rows]) => (
              <div key={h}>
                <h2 className="mb-3 text-lg font-bold text-primary">{h}</h2>
                {rows.length === 0 ? <p className="rounded-2xl bg-white p-5 text-sm text-primary/60 shadow-soft">{ar ? "لا توجد طلبات بعد." : "No requests yet."}</p> : (
                  <ul className="space-y-3">{rows.map((r) => (
                    <li key={r.id} className="rounded-2xl bg-white p-4 text-sm shadow-soft">
                      <p className="font-semibold text-primary">{r.name} <span className="font-normal text-primary/60" dir="ltr">{r.contact}</span></p>
                      <p className="mt-1 text-primary/75">{r.message}</p>
                      <p className="mt-1 text-xs text-primary/45">{r.created_at.slice(0, 10)}</p>
                    </li>))}</ul>
                )}
              </div>
            ))}
          </section>
        )}

        {tab === "post" && (
          <section aria-label={u.post} className="mx-auto max-w-2xl">
            {!user && !justPosted ? signInPanel : justPosted ? <PostedPanel u={u} l={justPosted} lang={lang} matches={matchesFor(justPosted)} zoneName={zoneName} text={text} onView={() => { setTab("browse"); setJustPosted(null); }} /> : <><PostForm u={u} lang={lang} onSubmit={publish} />{errMsg && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{errMsg}</p>}{busy && <p className="mt-2 text-sm text-primary/60">…</p>}</>}
          </section>
        )}
      </main>

      {reqFor && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center bg-primary-dark/60 p-3 sm:items-center" role="dialog" aria-modal="true" aria-label={u.reqTitle}>
          <div className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-card">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold text-primary">{sent === "demo" ? u.sentTitle : sent ? (ar ? "تم إرسال الطلب" : "Request sent") : u.reqTitle}</h2>
              <button onClick={() => setReqFor(null)} aria-label={u.close} className="rounded-full p-1.5 text-primary/60 hover:bg-primary/5"><X size={18} /></button>
            </div>
            {sent ? (
              <div className="space-y-4">
                <div className="flex gap-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900"><CheckCircle2 className="shrink-0" size={20} /><p>{sent === "demo" ? u.sentText : ar ? "تم حفظ طلبك في قاعدة البيانات ويستطيع صاحب الإعلان رؤيته من تبويب \"طلباتي\". لا يوجد إشعار تلقائي له بعد، وهذا نموذج تجريبي." : "Your request is saved in the database and the listing owner can see it under My requests. There is no automatic notification yet. This is a prototype."}</p></div>
                <button onClick={() => setReqFor(null)} className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white">{u.close}</button>
              </div>
            ) : !user ? signInPanel : <><RequestForm u={u} listing={reqFor} text={text} onSubmit={sendRequest} onCancel={() => setReqFor(null)} />{errMsg && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{errMsg}</p>}</>}
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}

function Field({ label, error, children }) {
  return (<div><label className={labelCls}>{label}</label>{children}{error && <p className="mt-1 text-xs text-red-600">{error}</p>}</div>);
}

function RequestForm({ u, listing, text, onSubmit, onCancel }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { name: "", contact: "", message: u.msgDefault(text(listing, "title")) } });
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <p className="rounded-lg bg-cream-light px-3 py-2 text-sm text-primary"><span className="font-semibold">{u.reqTo}:</span> {text(listing, "title")}</p>
      <Field label={u.yourName} error={errors.name && u.min3}><input className={inputCls} {...register("name", { required: true, minLength: 3 })} /></Field>
      <Field label={u.yourContact} error={errors.contact && u.min3}><input className={inputCls} dir="ltr" {...register("contact", { required: true, minLength: 3 })} /></Field>
      <Field label={u.msg} error={errors.message && u.required}><textarea rows={4} className={inputCls} {...register("message", { required: true })} /></Field>
      <div className="flex gap-2 pt-1">
        <button type="submit" className="flex-1 rounded-xl bg-gradient-to-r from-secondary to-accent px-4 py-2.5 text-sm font-semibold text-white">{u.send}</button>
        <button type="button" onClick={onCancel} className="rounded-xl border border-primary/15 px-4 py-2.5 text-sm font-semibold text-primary">{u.cancel}</button>
      </div>
    </form>
  );
}

function PostForm({ u, lang, onSubmit }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { kind: "sell", waste: "agricultural", zone: "aswanCorniche", qty: "", price: "", title: "", org: "", contact: "", desc: "" } });
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl bg-white p-5 shadow-soft sm:p-7">
      <fieldset>
        <legend className={labelCls}>{u.kind}</legend>
        <div className="grid grid-cols-2 gap-2">
          {[["sell", u.sell], ["buy", u.buy]].map(([v, label]) => (
            <label key={v} className="cursor-pointer">
              <input type="radio" value={v} className="peer sr-only" {...register("kind")} />
              <span className="block rounded-xl border border-primary/15 px-3 py-3 text-center text-sm font-semibold text-primary transition peer-checked:border-secondary peer-checked:bg-secondary peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-accent">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={u.waste}><select className={inputCls} {...register("waste")}>{WASTE_KEYS.map((k) => <option key={k} value={k}>{tr(lang, "waste." + k)}</option>)}</select></Field>
        <Field label={u.zone}><select className={inputCls} {...register("zone")}>{ZONE_KEYS.map((k) => <option key={k} value={k}>{tr(lang, "regions." + k)}</option>)}</select></Field>
        <Field label={u.qty} error={errors.qty && u.positive}><input type="number" step="any" min="0" inputMode="decimal" className={inputCls} {...register("qty", { required: true, validate: (v) => Number(v) > 0 })} /></Field>
        <Field label={`${u.price}`} error={errors.price && u.positive}><input type="number" step="any" min="0" inputMode="decimal" placeholder={u.priceHint} className={inputCls} {...register("price", { validate: (v) => v === "" || Number(v) >= 0 })} /></Field>
      </div>
      <Field label={u.ttl} error={errors.title && u.min3}><input className={inputCls} placeholder={u.ttlPh} {...register("title", { required: true, minLength: 3 })} /></Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={u.org} error={errors.org && u.min3}><input className={inputCls} {...register("org", { required: true, minLength: 3 })} /></Field>
        <Field label={u.contact} error={errors.contact && u.min3}><input className={inputCls} dir="ltr" {...register("contact", { required: true, minLength: 3 })} /></Field>
      </div>
      <Field label={u.desc}><textarea rows={3} className={inputCls} {...register("desc")} /></Field>
      <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-secondary to-accent px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5">{u.submit}</button>
    </form>
  );
}

function PostedPanel({ u, l, lang, matches, zoneName, text, onView }) {
  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-soft">
      <div className="flex gap-3 rounded-xl bg-emerald-50 p-4 text-emerald-900"><CheckCircle2 className="shrink-0" size={22} /><div><p className="font-bold">{u.posted}</p><p className="text-sm">{u.postedText}</p></div></div>
      <p className="flex items-center gap-2 text-sm font-semibold text-primary"><Sparkles size={16} className="text-accent-dark" />{u.smart(matches.length, l.kind)}</p>
      {matches.length > 0 && (
        <ul className="space-y-2">
          {matches.map((m) => (
            <li key={m.id} className="rounded-xl border border-primary/10 bg-cream-light/60 px-4 py-3 text-sm text-primary">
              <p className="font-semibold">{text(m, "title")} <span className="text-primary/50">· {text(m, "party")}</span></p>
              <p className="text-primary/70">{fmt(m.qty, lang)} {u.t} · {m.price == null ? u.negotiable : `$${fmt(m.price, lang)} ${u.perTon}`} · {zoneName(m)}</p>
            </li>
          ))}
        </ul>
      )}
      <button onClick={onView} className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white">{u.viewList}</button>
    </div>
  );
}
