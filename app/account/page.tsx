"use client";
import { useState } from "react";
import UserShell from "@/components/UserShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";
import { A68, A69 } from "@/lib/assets";
import Link from "next/link";

const KPIS = [
  { icon: "grad", label: "الدورات النشطة", value: "٤", sub: "+٣ دورة جديدة هذا الشهر" },
  { icon: "bag", label: "إجمالي الطلبات", value: "١٢", sub: "من المتجر الطبي" },
  { icon: "card", label: "حالة البطاقة", value: "نشطة", sub: "صالحة حتى ٢٠٢٥/١٢", green: true },
];
const ORDERS = [
  { name: "سماعة طبية ديجيتال", id: "#88291", price: "٤٥٠ ج.م", status: "في الطريق", tone: "bg-blue-50 text-blue-600", img: A68 },
  { name: "كمامات طبية فاخرة", id: "#88102", price: "٨٥ ج.م", status: "تم التوصيل", tone: "bg-[#D9EDDF] text-[#0B3B36]", img: A69 },
  { name: "جهاز قياس ضغط الدم", id: "#87934", price: "١,٢٠٠ ج.م", status: "تم التوصيل", tone: "bg-[#D9EDDF] text-[#0B3B36]", img: A68 },
  { name: "قفازات طبية - عبوة ١٠٠", id: "#87566", price: "١٢٠ ج.م", status: "تم التوصيل", tone: "bg-[#D9EDDF] text-[#0B3B36]", img: A69 },
  { name: "ترمومتر رقمي", id: "#87412", price: "٢٣٠ ج.م", status: "ملغي", tone: "bg-neutral-100 text-neutral-500", img: A68 },
];

export default function AccountPage() {
  const [all, setAll] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [info, setInfo] = useState({ name: "أحمد محمود السعدني", blood: "O+", allergy: "بنسلين", insurance: "بوبا - فئة أ" });
  const [form, setForm] = useState(info);

  const orders = all ? ORDERS : ORDERS.slice(0, 2);
  const save = () => {
    setInfo({ name: form.name || info.name, blood: form.blood || info.blood, allergy: form.allergy || info.allergy, insurance: form.insurance || info.insurance });
    setEditOpen(false);
    toast("تم تحديث البيانات");
  };
  const field = (label: string, key: keyof typeof form, ltr = false) => (
    <label className="block mt-3 text-[12.5px] text-neutral-500">{label}
      <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" dir={ltr ? "ltr" : undefined} />
    </label>
  );

  return (
    <UserShell active="لوحة التحكم">
      <div className="rounded-3xl bg-[#0B3B36] p-8 relative overflow-hidden">
        <span className="absolute -left-8 -bottom-10 opacity-10"><Icon name="medkit" className="w-48 h-48 text-white" /></span>
        <h1 className="text-[26px] font-extrabold text-white">مرحباً بك مجدداً، أحمد!</h1>
        <p className="mt-2 text-white/70 text-[14px] leading-7 max-w-lg">لديك ٣ دورات قيد الإنجاز وطلب واحد في الطريق إليك. تابع نشاطك من هنا.</p>
        <Link href="/courses/details" className="mt-5 inline-block rounded-xl bg-[#7FC8A9] text-[#0B3B36] font-bold px-6 py-3 text-[14px] hover:bg-[#6cb899] transition">استكمال آخر درس</Link>
      </div>
      <div className="mt-6 grid sm:grid-cols-3 gap-5">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5">
            <span className="w-11 h-11 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center"><Icon name={k.icon} className="w-5.5 h-5.5" /></span>
            <p className="mt-3 text-[12.5px] text-neutral-500">{k.label}</p>
            <p className={`mt-1 text-[24px] font-extrabold ${k.green ? "text-[#7FC8A9]" : "text-[#0B3B36]"}`}>{k.value}</p>
            <p className="text-[12px] text-[#7FC8A9] font-semibold">{k.sub}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid lg:grid-cols-2 gap-6">
        <section>
          <div className="flex items-center justify-between"><button onClick={() => setAll((v) => !v)} className="text-[12.5px] font-semibold text-[#0B3B36] hover:underline">{all ? "عرض أقل" : "عرض الكل"}</button><h3 className="font-extrabold text-[#0B3B36] text-[16px]">آخر الطلبات</h3></div>
          <div className="mt-4 space-y-3">
            {orders.map((o) => (
              <div key={o.id} className="rounded-2xl border border-black/5 bg-white shadow-sm p-4 flex items-center gap-3">
                <img src={o.img} alt="" className="w-14 h-14 rounded-xl object-cover" />
                <div className="flex-1"><b className="block text-[#0B3B36] text-[14px]">{o.name}</b><span className="text-[12px] text-neutral-500">رقم الطلب: {o.id}</span></div>
                <div className="text-left"><b className="block text-[#0B3B36] text-[14px]">{o.price}</b><span className={`rounded-full text-[11px] font-bold px-2.5 py-0.5 ${o.tone}`}>{o.status}</span></div>
              </div>
            ))}
          </div>
        </section>
        <section>
          <div className="flex items-center justify-between"><Link href="/courses" className="text-[12.5px] font-semibold text-[#0B3B36] hover:underline">دوراتي</Link><h3 className="font-extrabold text-[#0B3B36] text-[16px]">واصل التعلم</h3></div>
          <div className="mt-4 rounded-2xl border border-black/5 bg-white shadow-sm p-5">
            <div className="flex items-center justify-between"><span className="text-[12px] font-bold text-[#7FC8A9]">٦٥٪</span><b className="text-[#0B3B36] text-[14.5px]">أساسيات الإسعافات الأولية المتقدمة</b></div>
            <div className="mt-3 h-2 rounded-full bg-black/5 overflow-hidden"><div className="h-full w-[65%] rounded-full bg-[#7FC8A9]" /></div>
            <p className="mt-3 text-[12px] text-neutral-500">المحاضرة القادمة: كيفية التعامل مع الحروق</p>
            <Link href="/courses/details" className="mt-4 block text-center rounded-xl bg-[#0B3B36] text-white font-bold py-3 text-[13.5px]">استكمال الدورة</Link>
          </div>
        </section>
      </div>
      <section className="mt-8">
        <h3 className="font-extrabold text-[#0B3B36] text-[16px] text-center">نظرة سريعة على البطاقة الطبية</h3>
        <div className="mt-5 grid lg:grid-cols-[1fr_320px] gap-6 items-start">
          <div className="rounded-3xl bg-gradient-to-br from-[#0B3B36] to-[#0d4a43] p-7 relative overflow-hidden max-w-xl">
            <span className="absolute -left-10 top-1/2 -translate-y-1/2 w-52 h-52 rounded-full bg-white/5" />
            <div className="flex items-start justify-between">
              <span className="w-9 h-9 rounded-full border-2 border-white/40 inline-flex items-center justify-center"><span className="w-3.5 h-3.5 rounded-full bg-white/70" /></span>
              <div className="text-right"><p className="text-white/60 text-[11px] tracking-widest" dir="ltr">SANAD MEDICAL CARD</p><p className="text-white font-extrabold text-[18px] mt-1">{info.name}</p></div>
            </div>
            <div className="mt-8 flex items-end justify-between">
              <div><p className="text-white/60 text-[11px]">صالحة</p><p className="text-white font-bold" dir="ltr">12/25</p></div>
              <div className="text-right"><p className="text-white/60 text-[11px]">رقم العضوية</p><p className="text-white font-bold tracking-wider" dir="ltr">**** **** **** 4291</p></div>
            </div>
          </div>
          <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
            <h4 className="font-extrabold text-[#0B3B36] text-[15px]">المعلومات الحيوية</h4>
            <dl className="mt-4 space-y-3 text-[13.5px]">
              <div className="flex justify-between"><dt className="text-neutral-500">فصيلة الدم</dt><dd className="font-bold text-[#0B3B36]" dir="ltr">{info.blood}</dd></div>
              <div className="flex justify-between border-t border-black/5 pt-3"><dt className="text-neutral-500">الحساسية</dt><dd className="font-bold text-red-500">{info.allergy}</dd></div>
              <div className="flex justify-between border-t border-black/5 pt-3"><dt className="text-neutral-500">التأمين</dt><dd className="font-bold text-[#0B3B36]">{info.insurance}</dd></div>
            </dl>
            <button onClick={() => { setForm(info); setEditOpen(true); }} className="mt-4 text-[12.5px] font-semibold text-[#0B3B36] inline-flex items-center gap-1.5 hover:underline"><Icon name="edit" className="w-4 h-4" />تحديث البيانات</button>
          </div>
        </div>
      </section>

      {editOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setEditOpen(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md text-right" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between"><button onClick={() => setEditOpen(false)} aria-label="إغلاق"><Icon name="x" className="w-5 h-5 text-neutral-400" /></button><h3 className="font-extrabold text-[#0B3B36] text-[17px]">تحديث البيانات</h3></div>
            {field("الاسم الكامل", "name")}
            {field("فصيلة الدم", "blood", true)}
            {field("الحساسية", "allergy")}
            {field("التأمين", "insurance")}
            <button onClick={save} className="mt-5 w-full rounded-xl bg-[#0B3B36] text-white font-bold py-3 text-[14px]">حفظ التعديلات</button>
          </div>
        </div>
      )}
    </UserShell>
  );
}
