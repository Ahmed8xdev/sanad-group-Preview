"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import Link from "next/link";
import { A21, A22, A59, A60 } from "@/lib/assets";

const PAY = [
  { id: "card", label: "بطاقة بنكية", icon: "card" },
  { id: "fawry", label: "فوري", icon: "printer" },
  { id: "vodafone", label: "فودافون كاش", icon: "wallet2" },
  { id: "apple", label: "Apple Pay", icon: "bank" },
];

export default function CheckoutPage() {
  const [pay, setPay] = useState("card");
  const [done, setDone] = useState(false);
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1320px] px-4 lg:px-8 py-12 relative">
        <div className="fixed top-24 left-4 z-40 rounded-xl bg-[#0B3B36] text-white text-[13px] font-semibold px-5 py-3.5 shadow-lg flex items-center gap-2">
          <Icon name="check" className="w-4 h-4 text-[#7FC8A9]" />تم تطبيق الخصم بنجاح! لقد وفرت 100.5 ج.م عبر الكارت الطبي.
        </div>
        <h1 className="text-[30px] font-extrabold text-[#0B3B36]">إتمام الطلب</h1>
        {/* stepper */}
        <div className="mt-6 flex items-center gap-3 text-[13px]">
          <span className="inline-flex items-center gap-2 font-bold text-[#7FC8A9]"><span className="w-7 h-7 rounded-full bg-[#7FC8A9] text-white inline-flex items-center justify-center"><Icon name="check" className="w-3.5 h-3.5" /></span>مراجعة السلة</span>
          <span className="w-10 h-px bg-black/15" />
          <span className="inline-flex items-center gap-2 font-bold text-[#0B3B36]"><span className="w-7 h-7 rounded-full bg-[#0B3B36] text-white inline-flex items-center justify-center">2</span>بيانات المريض</span>
          <span className="w-10 h-px bg-black/15" />
          <span className="inline-flex items-center gap-2 text-neutral-400"><span className="w-7 h-7 rounded-full border border-black/20 inline-flex items-center justify-center">3</span>الدفع</span>
        </div>

        <div className="mt-8 grid lg:grid-cols-[1fr_400px] gap-8 items-start">
          <div className="space-y-6">
            <section className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
              <h2 className="font-extrabold text-[#0B3B36] text-[17px] flex items-center gap-2"><Icon name="user" className="w-5 h-5" />بيانات المريض</h2>
              <div className="mt-5 grid sm:grid-cols-2 gap-4">
                <label className="block"><span className="text-[13px] font-semibold text-[#0B3B36]">الاسم الكامل</span><input className="mt-1.5 w-full h-12 rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-[#7FC8A9]" placeholder="الاسم كما هو في البطاقة" /></label>
                <label className="block"><span className="text-[13px] font-semibold text-[#0B3B36]">رقم الهاتف</span><input className="mt-1.5 w-full h-12 rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-[#7FC8A9]" placeholder="01XXXXXXXXX" dir="ltr" /></label>
                <label className="block"><span className="text-[13px] font-semibold text-[#0B3B36]">البريد الإلكتروني</span><input className="mt-1.5 w-full h-12 rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-[#7FC8A9]" placeholder="example@mail.com" dir="ltr" /></label>
                <label className="block"><span className="text-[13px] font-semibold text-[#0B3B36]">كود الكارت الطبي <span className="text-neutral-400 font-normal">(اختياري)</span></span><input className="mt-1.5 w-full h-12 rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-[#7FC8A9]" placeholder="MD-12345" dir="ltr" /></label>
                <label className="block sm:col-span-2"><span className="text-[13px] font-semibold text-[#0B3B36]">العنوان بالتفصيل</span><input className="mt-1.5 w-full h-12 rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-[#7FC8A9]" placeholder="الشارع، رقم المبنى، الدور، الشقة" /></label>
                <label className="block sm:col-span-2"><span className="text-[13px] font-semibold text-[#0B3B36]">ملاحظات طبية</span><textarea className="mt-1.5 w-full h-24 rounded-xl border border-black/10 p-4 text-sm outline-none focus:border-[#7FC8A9]" placeholder="أي ملاحظات ينبغي أن يعرفها الطبيب..." /></label>
              </div>
            </section>

            <section className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
              <h2 className="font-extrabold text-[#0B3B36] text-[17px] flex items-center gap-2"><Icon name="card" className="w-5 h-5" />طريقة الدفع</h2>
              <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
                {PAY.map((m) => (
                  <button key={m.id} onClick={() => setPay(m.id)} className={`rounded-xl border-2 p-4 flex flex-col items-center gap-2 transition ${pay === m.id ? "border-[#0B3B36] bg-[#D9EDDF]/50" : "border-black/10 hover:border-black/25"}`}>
                    <Icon name={m.icon} className={`w-6 h-6 ${pay === m.id ? "text-[#0B3B36]" : "text-neutral-400"}`} />
                    <span className={`text-[13px] font-bold ${pay === m.id ? "text-[#0B3B36]" : "text-neutral-500"}`} dir={m.id === "apple" ? "ltr" : "rtl"}>{m.label}</span>
                  </button>
                ))}
              </div>
              {pay === "card" && (
                <div className="mt-5 grid sm:grid-cols-2 gap-4">
                  <label className="block sm:col-span-2"><span className="text-[13px] font-semibold text-[#0B3B36]">رقم البطاقة</span>
                    <div className="mt-1.5 relative"><input className="w-full h-12 rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-[#7FC8A9]" placeholder="0000 0000 0000 0000" dir="ltr" />
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 flex gap-1"><img src={A21} alt="" className="h-5 rounded" /><img src={A22} alt="" className="h-5 rounded" /></span></div></label>
                  <label className="block"><span className="text-[13px] font-semibold text-[#0B3B36]">تاريخ الانتهاء</span><input className="mt-1.5 w-full h-12 rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-[#7FC8A9]" placeholder="MM/YY" dir="ltr" /></label>
                  <label className="block"><span className="text-[13px] font-semibold text-[#0B3B36]">CVV</span><input className="mt-1.5 w-full h-12 rounded-xl border border-black/10 px-4 text-sm outline-none focus:border-[#7FC8A9]" placeholder="123" dir="ltr" /></label>
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
              <h2 className="font-extrabold text-[#0B3B36] text-[17px] flex items-center gap-2"><Icon name="percent" className="w-5 h-5" />كود خصم</h2>
              <div className="mt-4 flex gap-2">
                <input className="flex-1 h-11 rounded-xl border border-black/10 px-4 text-sm outline-none" placeholder="أدخل كود الخصم" />
                <button className="h-11 px-5 rounded-xl bg-[#0B3B36] text-white text-[13px] font-bold">تطبيق</button>
              </div>
            </section>
          </div>

          <aside className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
            <h2 className="font-extrabold text-[#0B3B36] text-[17px]">ملخص الطلب</h2>
            <div className="mt-4 space-y-4">
              <div className="flex items-center gap-3"><img src={A59} alt="" className="w-14 h-14 rounded-xl object-cover" /><div className="flex-1"><p className="text-[13.5px] font-bold text-[#0B3B36]">استشارة طبيب جلدية</p><p className="text-[12px] text-neutral-500">د. أحمد محمد</p></div><span className="font-bold text-[#0B3B36] text-[14px]">450 ج.م</span></div>
              <div className="flex items-center gap-3"><img src={A60} alt="" className="w-14 h-14 rounded-xl object-cover" /><div className="flex-1"><p className="text-[13.5px] font-bold text-[#0B3B36]">تحليل صورة دم كاملة</p><p className="text-[12px] text-neutral-500">معامل البرج</p></div><span className="font-bold text-[#0B3B36] text-[14px]">220 ج.م</span></div>
            </div>
            <dl className="mt-5 space-y-3 text-[14px] border-t border-black/5 pt-4">
              <div className="flex justify-between"><dt className="text-neutral-500">المجموع الفرعي</dt><dd className="font-bold text-[#0B3B36]">670 ج.م</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">خصم الكارت الطبي (15%)</dt><dd className="font-bold text-[#7FC8A9]">-100.5 ج.م</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">الضرائب والرسوم</dt><dd className="font-bold text-[#0B3B36]">25 ج.م</dd></div>
              <div className="border-t border-black/5 pt-3 flex justify-between"><dt className="font-extrabold text-[#0B3B36]">الإجمالي</dt><dd className="font-extrabold text-[#0B3B36] text-[18px]">594.5 ج.م</dd></div>
            </dl>
            <button onClick={() => setDone(true)} className="mt-5 w-full rounded-xl bg-[#7FC8A9] text-[#0B3B36] font-extrabold py-3.5 inline-flex items-center justify-center gap-2 hover:bg-[#6cb899] transition"><Icon name="lock" className="w-4.5 h-4.5" />دفع الآن</button>
            <p className="mt-3 text-[11.5px] text-neutral-400 text-center leading-5">بالضغط على دفع الآن أنت توافق على الشروط والأحكام وسياسة الخصوصية</p>
            <div className="mt-4 flex justify-center gap-5 text-[11.5px] text-neutral-500">
              <span className="inline-flex items-center gap-1"><Icon name="headset" className="w-3.5 h-3.5 text-[#7FC8A9]" />دعم 24/7</span>
              <span className="inline-flex items-center gap-1"><Icon name="lock" className="w-3.5 h-3.5 text-[#7FC8A9]" />تشفير SSL</span>
              <span className="inline-flex items-center gap-1"><Icon name="shieldCheck" className="w-3.5 h-3.5 text-[#7FC8A9]" />دفع آمن 100%</span>
            </div>
          </aside>
        </div>
      </main>
      <Footer />

      {done && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">
            <span className="mx-auto w-20 h-20 rounded-full bg-[#D9EDDF] text-[#0B3B36] flex items-center justify-center"><Icon name="check" className="w-10 h-10" /></span>
            <h2 className="mt-5 text-[22px] font-extrabold text-[#0B3B36]">تم الدفع بنجاح!</h2>
            <p className="mt-2 text-[13.5px] leading-7 text-neutral-500">شكراً لثقتك بسند. تم تأكيد طلبك وسيصلك تأكيد عبر البريد الإلكتروني والرسائل النصية.</p>
            <div className="mt-4 rounded-xl bg-[#F5FAF7] p-4 text-[13px] text-neutral-600 flex justify-between"><span>رقم الطلب</span><span className="font-extrabold text-[#0B3B36]" dir="ltr">#SND-2024-1847</span></div>
            <div className="mt-6 flex flex-col gap-2.5">
              <Link href="/account" className="rounded-xl bg-[#0B3B36] text-white font-bold py-3">الذهاب إلى لوحة التحكم</Link>
              <button onClick={() => setDone(false)} className="rounded-xl border border-black/10 text-[#0B3B36] font-bold py-3">متابعة التسوق</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
