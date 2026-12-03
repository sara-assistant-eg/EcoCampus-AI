import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import { useLanguage } from "../i18n/LanguageContext";
import { useAuth } from "../auth/AuthContext";

const UI = {
  en: {
    signin: "Sign in", signup: "Create account", email: "Email", pw: "Password", pwHint: "At least 8 characters. Choose your own, it is never shared with anyone else.",
    go1: "Sign in", go2: "Create account", to2: "No account yet? Create one", to1: "Already have an account? Sign in",
    note: "Real account (Supabase Auth, free plan). The dashboard data after login is still illustrative.",
    short: "Password must be at least 8 characters.", back: "Back to home",
    bad: "Wrong email or password.", created: "Account created. If a confirmation email was sent, open it, then sign in.", err: "Something went wrong: ",
  },
  ar: {
    signin: "تسجيل الدخول", signup: "إنشاء حساب", email: "البريد الإلكتروني", pw: "كلمة المرور", pwHint: "8 أحرف على الأقل. اختر كلمة مرورك بنفسك ولا تُشارك مع أحد.",
    go1: "دخول", go2: "إنشاء الحساب", to2: "ليس لديك حساب؟ أنشئ واحداً", to1: "لديك حساب؟ سجّل الدخول",
    note: "حساب حقيقي (Supabase Auth، الخطة المجانية). بيانات لوحة التحكم بعد الدخول ما زالت توضيحية.",
    short: "كلمة المرور يجب ألا تقل عن 8 أحرف.", back: "العودة للرئيسية",
    bad: "البريد أو كلمة المرور غير صحيحة.", created: "تم إنشاء الحساب. إن وصلتك رسالة تأكيد فافتحها ثم سجّل الدخول.", err: "حدث خطأ: ",
  },
};

export default function LoginPage() {
  const { lang } = useLanguage();
  const t = UI[lang] || UI.en;
  const { session, signIn, signUp } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const dest = loc.state?.from || "/dashboard";

  if (session) return <Navigate to={dest} replace />;

  async function submit(e) {
    e.preventDefault();
    setMsg(null);
    if (pw.length < 8) return setMsg({ bad: true, text: t.short });
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await signIn(email.trim(), pw);
        if (error) setMsg({ bad: true, text: /invalid/i.test(error.message) ? t.bad : t.err + error.message });
        else nav(dest, { replace: true });
      } else {
        const { data, error } = await signUp(email.trim(), pw);
        if (error) setMsg({ bad: true, text: t.err + error.message });
        else if (data.session) nav(dest, { replace: true });
        else setMsg({ bad: false, text: t.created });
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative min-h-screen bg-cream">
      <div className="absolute inset-x-0 top-0 h-24 bg-primary" />
      <Navbar />
      <main className="relative mx-auto flex w-full max-w-md flex-col px-4 pb-24 pt-32">
        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
          <h1 className="text-2xl font-bold text-primary">{mode === "signin" ? t.signin : t.signup}</h1>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-primary">
              {t.email}
              <span className="relative mt-1 block">
                <Mail className="pointer-events-none absolute start-3 top-3 h-4 w-4 text-primary/50" />
                <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-primary/15 py-2.5 pe-3 ps-10 outline-none focus:border-secondary" dir="ltr" />
              </span>
            </label>
            <label className="block text-sm font-medium text-primary">
              {t.pw}
              <span className="relative mt-1 block">
                <Lock className="pointer-events-none absolute start-3 top-3 h-4 w-4 text-primary/50" />
                <input type="password" required minLength={8} autoComplete={mode === "signin" ? "current-password" : "new-password"} value={pw} onChange={(e) => setPw(e.target.value)}
                  className="w-full rounded-xl border border-primary/15 py-2.5 pe-3 ps-10 outline-none focus:border-secondary" dir="ltr" />
              </span>
              {mode === "signup" && <span className="mt-1 block text-xs text-primary/60">{t.pwHint}</span>}
            </label>
            {msg && <p className={`rounded-lg px-3 py-2 text-sm ${msg.bad ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"}`}>{msg.text}</p>}
            <button disabled={busy} className="w-full rounded-xl bg-primary py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60">
              {mode === "signin" ? t.go1 : t.go2}
            </button>
          </form>
          <button type="button" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMsg(null); }} className="mt-4 text-sm font-medium text-secondary">
            {mode === "signin" ? t.to2 : t.to1}
          </button>
          <p className="mt-6 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">{t.note}</p>
        </div>
        <Link to="/" className="mt-4 text-center text-sm text-primary/70">{t.back}</Link>
      </main>
    </div>
  );
}
