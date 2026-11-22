"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { A9 } from "@/lib/assets";

export default function LoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"user" | "provider">("user");
  const [signup, setSignup] = useState(false);
  const social = (n: string) => { toast(`تم تسجيل الدخول عبر ${n} (محاكاة تجريبية)`); router.push("/account"); };
  return (
    <div className="min-h-screen bg-[#D9EDDF]/60 flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl overflow-hidden grid md:grid-cols-2">
          {/* form */}
          <div className="p-8 lg:p-10 order-2">
            <div className="grid grid-cols-2 rounded-xl bg-[#F5FAF7] p-1 text-[13.5px] font-bold">
              <button onClick={() => setTab("user")} className={`py-2.5 rounded-lg transition ${tab === "user" ? "bg-white shadow text-[#0B3B36]" : "text-neutral-500"}`}>مستخدم</button>
              <button onClick={() => setTab("provider")} className={`py-2.5 rounded-lg transition ${tab === "provider" ? "bg-white shadow text-[#0B3B36]" : "text-neutral-500"}`}>مزود خدمة</button>
            </div>
            <h1 className="mt-6 text-[24px] font-extrabold text-[#0B3B36]">{signup ? "إنشاء حساب جديد" : "تسجيل الدخول"}</h1>
            <p className="mt-1 text-[13px] text-neutral-500">أدخل بياناتك للوصول إلى حسابك الطبي</p>
            <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); router.push("/account"); }}>
              {signup && <label className="block"><span className="text-[13px] font-semibold text-[#0B3B36]">الاسم الكامل</span><input className="mt-1.5 w-full h-12 rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-[#7FC8A9] text-right" placeholder="الاسم" /></label>}
              <label className="block"><span className="text-[13px] font-semibold text-[#0B3B36]">رقم الجوال أو البريد الإلكتروني</span><span className="relative block mt-1.5"><input className="w-full h-12 rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-[#7FC8A9] text-right" placeholder="مثال: user@sanad.com" /><Icon name="user" className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" /></span></label>
              <label className="block"><span className="flex items-center justify-between"><span className="text-[13px] font-semibold text-[#0B3B36]">كلمة المرور</span><a onClick={() => toast("سيتم إرسال رابط الاستعادة إلى جوالك")} className="text-[12.5px] font-semibold text-[#4CAF7D] hover:underline cursor-pointer">نسيت كلمة المرور؟</a></span><span className="relative block mt-1.5"><input type="password" className="w-full h-12 rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-[#7FC8A9] text-right" placeholder="••••••••" /><Icon name="lock" className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" /></span></label>
              <div>
                <p className="text-[12.5px] text-neutral-500">سيتم إرسال رمز التحقق (OTP) لجوالك المسجل</p>
                <div className="mt-2 flex gap-3" dir="ltr">{[0, 1, 2, 3].map((i) => <input key={i} maxLength={1} className="w-12 h-12 rounded-xl border border-black/10 text-center text-lg font-bold text-[#0B3B36] outline-none focus:border-[#7FC8A9]" />)}</div>
              </div>
              <button type="submit" className="block text-center w-full rounded-xl bg-[#7FC8A9] text-[#0B3B36] font-extrabold py-3.5 hover:bg-[#6cb899] transition">{signup ? "إنشاء الحساب" : "تسجيل الدخول"}</button>
            </form>
            <div className="mt-6 flex items-center gap-3 text-[12px] text-neutral-400"><span className="flex-1 h-px bg-black/10" />أو عبر<span className="flex-1 h-px bg-black/10" /></div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button onClick={() => social("جوجل")} className="h-11 rounded-xl border border-black/10 font-bold text-[13px] text-neutral-600 hover:bg-neutral-50 transition inline-flex items-center justify-center gap-2">جوجل <span dir="ltr" className="text-[#D94F3D] font-extrabold">GOOGLE</span></button>
              <button onClick={() => social("فيسبوك")} className="h-11 rounded-xl border border-black/10 font-bold text-[13px] text-neutral-600 hover:bg-neutral-50 transition inline-flex items-center justify-center gap-2">فيسبوك <span className="w-4 h-4 rounded-full bg-[#3B5998] text-white inline-flex items-center justify-center text-[10px] font-extrabold">f</span></button>
            </div>
            <p className="mt-6 text-center text-[13px] text-neutral-500">{signup ? "لديك حساب بالفعل؟" : "ليس لديك حساب؟"} <a onClick={() => setSignup((v) => !v)} className="font-bold text-[#0B3B36] hover:underline cursor-pointer">{signup ? "تسجيل الدخول" : "إنشاء حساب جديد"}</a></p>
          </div>
          {/* side panel */}
          <div className="relative order-1 bg-[#0B3B36] min-h-[260px] md:min-h-0">
            <img src={A9} alt="" className="absolute inset-0 w-full h-full object-cover opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B3B36] via-[#0B3B36]/40 to-transparent" />
            <div className="absolute bottom-0 right-0 p-8 text-right">
              <h2 className="text-[24px] font-extrabold text-white">أهلاً بك في سند</h2>
              <p className="mt-2 text-[13px] leading-7 text-white/75">انضم إلى مجتمعنا الصحي المتطور واحصل على أفضل الرعاية الطبية بلمسة زر واحدة.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
