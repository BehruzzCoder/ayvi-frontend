import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, LogIn, ShieldCheck, Sparkles, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginCustomer, registerCustomer } from "@/lib/api";
import { setAuthSession } from "@/lib/auth";
import { toast } from "sonner";

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("register");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
  });

  const redirectPath = searchParams.get("redirect") || "/";
  const isRegister = mode === "register";

  const canSubmit = useMemo(() => {
    const hasCommon = form.email.trim() && form.password.trim();
    if (!hasCommon) return false;
    if (!isRegister) return true;
    return form.fullName.trim().length >= 3 && form.phone.trim().length >= 9;
  }, [form, isRegister]);

  const onSubmit = async () => {
    if (!canSubmit) {
      toast.error("Iltimos, barcha majburiy maydonlarni to'ldiring");
      return;
    }
    setLoading(true);
    try {
      if (isRegister) {
        const data = await registerCustomer(form);
        setAuthSession(data.token, data.user);
        toast.success("Tabriklaymiz! Akkaunt muvaffaqiyatli yaratildi");
      } else {
        const data = await loginCustomer(form.email, form.password);
        setAuthSession(data.token, data.user);
        toast.success("Xush kelibsiz, tizimga muvaffaqiyatli kirdingiz");
      }
      navigate(redirectPath);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-24 pb-16 min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50/50">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          <div className="rounded-3xl border border-slate-200 bg-white/95 backdrop-blur-sm shadow-xl p-6 lg:p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">
                  {isRegister ? "Ro'yxatdan o'tish" : "Tizimga kirish"}
                </h1>
                <p className="text-slate-500 mt-1">Buyurtma berish uchun akkauntingiz bo'lishi kerak.</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
                {isRegister ? <UserPlus className="w-6 h-6" /> : <LogIn className="w-6 h-6" />}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl mb-6">
              <button
                className={`h-10 rounded-lg text-sm font-medium transition ${
                  isRegister ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
                onClick={() => setMode("register")}
              >
                Ro'yxatdan o'tish
              </button>
              <button
                className={`h-10 rounded-lg text-sm font-medium transition ${
                  !isRegister ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
                onClick={() => setMode("login")}
              >
                Kirish
              </button>
            </div>

            <div className="space-y-4">
              {isRegister && (
                <>
                  <Input
                    placeholder="To'liq ism"
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                  />
                  <Input
                    placeholder="Telefon (masalan: +998901234567)"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  />
                </>
              )}
              <Input
                placeholder="Email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              />
              <Input
                placeholder="Parol"
                type="password"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                onKeyDown={(e) => e.key === "Enter" && void onSubmit()}
              />
              <Button
                className="w-full h-11 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/20"
                disabled={loading || !canSubmit}
                onClick={onSubmit}
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Tekshirilmoqda...
                  </span>
                ) : isRegister ? (
                  "Akkaunt yaratish"
                ) : (
                  "Tizimga kirish"
                )}
              </Button>
              <p className="text-xs text-slate-500">
                Davom etish orqali siz servis shartlari va maxfiylik siyosatiga rozilik bildirasiz.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-amber-200/60 bg-gradient-to-br from-amber-500 to-amber-600 text-white p-6 lg:p-8 shadow-xl">
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
            <div className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-white/10" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 text-amber-100 bg-white/10 px-3 py-1 rounded-full text-sm mb-4">
                <Sparkles className="w-4 h-4" />
                Premium xizmat
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold leading-tight mb-3">
                Buyurtma jarayoni xavfsiz va juda qulay
              </h2>
              <p className="text-amber-50/95 mb-6">
                Akkaunt bilan siz buyurtmalar tarixini kuzatasiz, tez checkout qilasiz va maxsus takliflarni birinchi bo'lib olasiz.
              </p>

              <div className="space-y-3">
                {[
                  "1 daqiqada ro'yxatdan o'tish",
                  "Xavfsiz autentifikatsiya",
                  "Buyurtma holatini tez kuzatish",
                  "Premium qo'llab-quvvatlash",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                    <span className="text-sm lg:text-base">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/20 bg-white/10 p-4">
                <div className="inline-flex items-center gap-2 text-sm text-amber-100">
                  <ShieldCheck className="w-4 h-4" />
                  Ma'lumotlar himoyalangan
                </div>
                <p className="text-sm text-amber-50 mt-1">
                  Sizning shaxsiy ma'lumotlaringiz va buyurtmalaringiz xavfsiz kanal orqali uzatiladi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
