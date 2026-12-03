import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Sparkles, Leaf } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { localAnswer, isArabic } from "./localBot";

const UI = {
  en: {
    title: "EcoCampus Assistant",
    sub: "Ask about the platform",
    placeholder: "Ask about sites, analysis, partners…",
    send: "Send",
    open: "Open chat assistant",
    close: "Close chat",
    welcome: "Hi! I'm the EcoCampus AI assistant. I can answer questions about the platform, detected sites, analytics, recycling partners and plans. Note: this is a prototype and all data is illustrative.",
    ai: "AI",
    basic: "Basic mode",
    basicNote: "AI service unavailable, answering from the site's built-in knowledge.",
    chips: ["What is EcoCampus AI?", "How does it work?", "Show critical hotspots", "Who are the recycling partners?", "What plans are available?", "Is the data real?"],
  },
  ar: {
    title: "مساعد EcoCampus",
    sub: "اسأل عن المنصة",
    placeholder: "اسأل عن المواقع أو التحليلات أو الشركاء…",
    send: "إرسال",
    open: "افتح مساعد الدردشة",
    close: "أغلق الدردشة",
    welcome: "أهلاً! أنا مساعد EcoCampus AI. أقدر أجاوب عن المنصة والمواقع المكتشفة والتحليلات وشركاء إعادة التدوير والخطط. ملحوظة: ده نموذج تجريبي وكل البيانات توضيحية.",
    ai: "ذكاء اصطناعي",
    basic: "وضع أساسي",
    basicNote: "خدمة الذكاء الاصطناعي غير متاحة، بجاوب من المعرفة المدمجة في الموقع.",
    chips: ["إيه هي EcoCampus AI؟", "بتشتغل إزاي؟", "اعرض المواقع الحرجة", "مين شركاء إعادة التدوير؟", "إيه الخطط المتاحة؟", "هل البيانات حقيقية؟"],
  },
};

async function askAI(history) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const r = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.map((m) => ({ role: m.role, content: m.text })) }),
      signal: ctrl.signal,
    });
    if (!r.ok) throw new Error("bad");
    const d = await r.json();
    if (!d.reply) throw new Error("empty");
    return d.reply.replace(/\*\*/g, "").replace(/^\s*[*-]\s+/gm, "• ");
  } finally {
    clearTimeout(timer);
  }
}

export default function ChatWidget() {
  const { lang, dir } = useLanguage();
  const u = UI[lang];
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [msgs, busy, open]);
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
  }, [open]);

  async function send(raw) {
    const q = (raw ?? input).trim();
    if (!q || busy) return;
    setInput("");
    const next = [...msgs, { role: "user", text: q }];
    setMsgs(next);
    setBusy(true);
    let reply, mode = "ai";
    try {
      reply = await askAI(next);
    } catch {
      mode = "basic";
      reply = localAnswer(q, lang).text;
    }
    setMsgs([...next, { role: "assistant", text: reply, mode }]);
    setBusy(false);
  }

  return (
    <div dir={dir} className="pointer-events-none fixed inset-0 z-[90]">
      {open && (
        <section
          role="dialog"
          aria-label={u.title}
          className="pointer-events-auto absolute bottom-[5.5rem] end-3 flex h-[min(32rem,calc(100dvh-8rem))] w-[calc(100vw-1.5rem)] max-w-[24rem] flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-card sm:bottom-[4.75rem] sm:end-5"
        >
          <header className="flex items-center gap-3 bg-gradient-to-r from-primary to-secondary px-4 py-3 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15"><Leaf size={18} /></span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{u.title}</p>
              <p className="truncate text-xs text-white/75">{u.sub}</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label={u.close} className="rounded-full p-1.5 hover:bg-white/15"><X size={18} /></button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-cream-light/60 px-3 py-3" aria-live="polite">
            <Bubble role="assistant" text={u.welcome} />
            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {u.chips.map((c) => (
                  <button key={c} onClick={() => send(c)} className="rounded-full border border-accent/50 bg-white px-3 py-1.5 text-start text-xs font-medium text-primary transition hover:bg-accent/15">{c}</button>
                ))}
              </div>
            )}
            {msgs.map((m, i) => (
              <Bubble key={i} role={m.role} text={m.text} mode={m.mode} u={u} />
            ))}
            {busy && (
              <div className="flex"><div className="flex gap-1 rounded-2xl bg-white px-4 py-3 shadow-soft" aria-label="…">
                {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-accent" style={{ animationDelay: `${d * 150}ms` }} />)}
              </div></div>
            )}
            {msgs.length > 0 && !busy && (
              <div className="flex flex-wrap gap-2 pt-1">
                {u.chips.slice(0, 3).map((c) => (
                  <button key={c} onClick={() => send(c)} className="rounded-full border border-accent/40 bg-white px-2.5 py-1 text-xs text-primary hover:bg-accent/15">{c}</button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-center gap-2 border-t border-primary/10 bg-white p-2.5">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={300}
              placeholder={u.placeholder}
              dir="auto"
              className="min-w-0 flex-1 rounded-full border border-primary/15 bg-cream-light/50 px-4 py-2.5 text-sm text-primary outline-none placeholder:text-primary/40 focus:border-accent"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label={u.send} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-white transition enabled:hover:bg-secondary disabled:opacity-40">
              <Send size={17} className={dir === "rtl" ? "-scale-x-100" : ""} />
            </button>
          </form>
        </section>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? u.close : u.open}
        className="pointer-events-auto absolute bottom-[4.25rem] end-3 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-secondary to-primary text-white shadow-glow transition hover:scale-105 sm:bottom-14 sm:end-5"
      >
        {open ? <X size={24} /> : <MessageCircle size={26} />}
      </button>
    </div>
  );
}

function Bubble({ role, text, mode, u }) {
  const mine = role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[88%] whitespace-pre-line break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-soft ${mine ? "bg-primary text-white" : "bg-white text-primary"}`} dir="auto">
        {text}
        {!mine && mode && u && (
          <span className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-primary/45">
            <Sparkles size={10} />{mode === "ai" ? u.ai : u.basic}
          </span>
        )}
      </div>
    </div>
  );
}
