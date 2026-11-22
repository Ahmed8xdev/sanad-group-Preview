"use client";
import { useState } from "react";
import AdminShell from "@/components/AdminShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";
import ExportBtn from "@/components/ExportBtn";

const KPIS = [
  { icon: "bag", label: "متوسط قيمة الطلب", value: "١,٤٥٠ ج.م", delta: "+٨.٤٪", up: true },
  { icon: "user", label: "المستخدمون النشطون كليًا", value: "٢٤,٨٠٠", delta: "+١٢.٥٪", up: true },
  { icon: "share", label: "معدل التحويل", value: "٣.٨٪", delta: "-١.٢٪", up: false },
  { icon: "badge", label: "معدل رضا العملاء", value: "٤.٩/٥", delta: "+٤.٢٪", up: true },
];
const CITIES = [
  { n: "القاهرة", v: "١٢.٥ك", h: 150 },
  { n: "الإسكندرية", v: "٨.٢ك", h: 115 },
  { n: "المنصورة", v: "١.٦ك", h: 105, hot: true },
  { n: "الجيزة", v: "٤.٩ك", h: 90 },
  { n: "أسيوط", v: "٣.٨ك", h: 80 },
  { n: "طنطا", v: "٢.٥ك", h: 70 },
];
const MORE_CITIES = [
  { n: "الزقازيق", v: "٢.١ك", h: 64 },
  { n: "بورسعيد", v: "١.٨ك", h: 58 },
  { n: "سوهاج", v: "١.٤ك", h: 50 },
  { n: "المنيا", v: "١.١ك", h: 42 },
];
const EXPORT_TXNS = [["الشركة", "المنتج", "المبلغ", "الحالة", "التاريخ"],
["أكمل جروب", "جهاز استشعار ضغط", "٥٬٤٠٠ ج.م", "مكتمل", "٢٠٢٣/١١/١٥"],
["ميدكير", "طقم أسنان", "٢٬٨٠٠ ج.م", "قيد المعالجة", "٢٠٢٣/١١/١٤"],
["الأمل", "سماعة طبية", "١٬٢٠٠ ج.م", "مكتمل", "٢٠٢٣/١١/١٣"]];
type Cat = { name: string; icon: string; sales: string; orders: string; rating: string; status: string; growth: string };
const CATS: Cat[] = [
  { name: "الأجهزة الطبية المتخصصة", icon: "medkit", sales: "٨٤٠,٠٠٠ ج.م", orders: "١,٢٤٠ طلب", rating: "٤.٨/٥", status: "أداء مرتفع", growth: "+١٨٪ هذا الشهر" },
  { name: "الأدوية والمكملات", icon: "medkit", sales: "٤٢٥,٠٠٠ ج.م", orders: "٣,٨٥٠ طلب", rating: "٤.٥/٥", status: "أداء مستقر", growth: "+٦٪ هذا الشهر" },
  { name: "المستلزمات الاستهلاكية", icon: "bag", sales: "٢٦٠,٠٠٠ ج.م", orders: "٢,١٠٠ طلب", rating: "٤.٦/٥", status: "أداء مستقر", growth: "+٩٪ هذا الشهر" },
  { name: "الأجهزة المعملية", icon: "medkit", sales: "١٨٥,٠٠٠ ج.م", orders: "٤٦٠ طلب", rating: "٤.٧/٥", status: "أداء مرتفع", growth: "+٢٢٪ هذا الشهر" },
  { name: "الأثاث الطبي", icon: "bag", sales: "٩٨,٠٠٠ ج.م", orders: "٢١٠ طلب", rating: "٤.٣/٥", status: "أداء مستقر", growth: "+٣٪ هذا الشهر" },
];

export default function AdminReports() {
  const [q, setQ] = useState("");
  const [search, setSearch] = useState("");
  const [detail, setDetail] = useState<Cat | null>(null);
  const [geoAll, setGeoAll] = useState(false);

  const cats = CATS.filter((c) => (q.trim() === "" || c.name.includes(q.trim())) && (search.trim() === "" || c.name.includes(search.trim()) || c.status.includes(search.trim())));
  const cities = (geoAll || search.trim() ? [...CITIES, ...MORE_CITIES] : CITIES).filter((c) => search.trim() === "" || c.n.includes(search.trim()) || CATS.some((k) => k.name.includes(search.trim())));

  const downloadCat = (c: Cat) => {
    const csv = "﻿" + [["الفئة", "إجمالي المبيعات", "عدد الطلبات", "متوسط التقييم", "الحالة"].join(","), [c.name, c.sales, c.orders, c.rating, c.status].join(",")].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "sanad-category.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast("تم تنزيل الملف");
  };

  return (
    <AdminShell active="/admin/reports">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative">
          <input value={search} onChange={(e) => setSearch(e.target.value)} className="h-10 w-72 rounded-xl bg-[#F5FAF7] px-4 pr-10 text-sm outline-none" placeholder="بحث في البيانات التحليلية..." />
          <Icon name="search" className="w-4.5 h-4.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
        <div className="flex items-center gap-3">
          <ExportBtn label="تصدير PDF" icon="file" method="print" dark />
          <ExportBtn label="تصدير Excel" icon="file" method="csv" rows={EXPORT_TXNS} filename="sanad-admin-report.csv" dark />
          <span className="w-10 h-10 inline-flex items-center justify-center text-neutral-500"><Icon name="bell" className="w-5 h-5" /></span>
        </div>
      </div>
      <h1 className="mt-8 text-[28px] font-extrabold text-[#0B3B36]">التقارير والتحليلات المتقدمة</h1>
      <p className="mt-1 text-neutral-500 text-[14px]">تحليل البيانات وتوجهات السوق لشهر أكتوبر ٢٠٢٣</p>

      <div className="mt-6 grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5">
            <div className="flex items-center justify-between"><span className="w-11 h-11 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center"><Icon name={k.icon} className="w-5.5 h-5.5" /></span><span className={`text-[12px] font-bold rounded-full px-2.5 py-1 ${k.up ? "bg-[#E7F6EE] text-[#3D9B6E]" : "bg-[#FDECEC] text-red-500"}`} dir="ltr">{k.delta}</span></div>
            <p className="mt-3 text-[13px] text-neutral-500">{k.label}</p>
            <p className="mt-1 text-[24px] font-extrabold text-[#0B3B36]">{k.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-[340px_1fr] gap-6">
        <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
          <h3 className="font-extrabold text-[#0B3B36] text-[16px]">توزيع الفئات</h3>
          <div className="mt-4 flex justify-center">
            <div className="relative w-44 h-44 rounded-full" style={{ background: "conic-gradient(#0B3B36 0 45%, #7FC8A9 45% 75%, #D9EDDF 75% 100%)" }}>
              <div className="absolute inset-6 rounded-full bg-white flex flex-col items-center justify-center"><span className="text-[22px] font-extrabold text-[#0B3B36]">١٠٠٪</span><span className="text-[11px] text-neutral-500">إجمالي الفئات</span></div>
            </div>
          </div>
          <ul className="mt-5 space-y-2.5 text-[13px]">
            <li className="flex items-center justify-between"><span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#0B3B36]" />الأجهزة الطبية</span><span className="font-bold text-[#0B3B36]">٤٥٪</span></li>
            <li className="flex items-center justify-between"><span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#7FC8A9]" />الأدوية</span><span className="font-bold text-[#0B3B36]">٣٠٪</span></li>
            <li className="flex items-center justify-between"><span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#D9EDDF]" />أخرى</span><span className="font-bold text-[#0B3B36]">٢٥٪</span></li>
          </ul>
        </div>
        <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
          <div className="flex items-center justify-between"><span className="rounded-full bg-[#F5FAF7] text-[12px] text-neutral-500 px-3 py-1">سنة ٢٠٢٣</span><div className="text-right"><h3 className="font-extrabold text-[#0B3B36] text-[16px]">توجهات المبيعات الشهرية</h3><p className="text-[12px] text-neutral-500">تطور حجم المبيعات خلال الـ ٧ أشهر الماضية</p></div></div>
          <svg viewBox="0 0 600 220" className="mt-4 w-full"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B3B36" stopOpacity=".18" /><stop offset="1" stopColor="#0B3B36" stopOpacity="0" /></linearGradient></defs><path d="M0,190 C60,180 90,150 140,145 C190,140 210,120 260,105 C310,90 340,100 390,75 C440,50 470,60 520,40 C560,25 580,20 600,15 L600,220 L0,220 Z" fill="url(#ag)" /><path d="M0,190 C60,180 90,150 140,145 C190,140 210,120 260,105 C310,90 340,100 390,75 C440,50 470,60 520,40 C560,25 580,20 600,15" fill="none" stroke="#0B3B36" strokeWidth="3" /></svg>
          <div className="flex justify-between text-[11px] text-neutral-400 mt-1"><span>أكتوبر</span><span>سبتمبر</span><span>أغسطس</span><span>يوليو</span><span>يونيو</span><span>مايو</span><span>أبريل</span></div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm p-6">
        <div className="flex items-center justify-between">
          <button onClick={() => setGeoAll((v) => !v)} className="text-[12.5px] font-semibold text-[#0B3B36] hover:underline">{geoAll ? "عرض مختصر" : "عرض التقرير الجغرافي المفصل"}</button>
          <div className="text-right"><h3 className="font-extrabold text-[#0B3B36] text-[16px]">نمو المستخدمين حسب المدينة</h3><p className="text-[12px] text-neutral-500">المناطق الأكثر نشاطًا في المنصة</p></div>
        </div>
        <div className="mt-6 flex items-end justify-around gap-4 h-52">
          {cities.map((c) => (
            <div key={c.n} className="flex flex-col items-center gap-2 flex-1">
              <span className="text-[12px] font-bold text-[#0B3B36]">{c.v}</span>
              <div className={`w-full max-w-16 rounded-t-xl ${"hot" in c && c.hot ? "bg-[#0B3B36]" : "bg-[#D9EDDF]"}`} style={{ height: c.h }} />
              <span className="text-[12px] text-neutral-500">{c.n}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm p-6">
        <div className="flex items-center justify-between">
          <input value={q} onChange={(e) => setQ(e.target.value)} className="h-10 w-56 rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" placeholder="فلترة الفئات..." />
          <h3 className="font-extrabold text-[#0B3B36] text-[16px]">أداء الفئات الرئيسية</h3>
        </div>
        <div className="mt-4 overflow-x-auto"><table className="w-full text-[13.5px] min-w-[720px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-3 rounded-r-xl text-right font-semibold">الفئة</th><th className="p-3 text-right font-semibold">إجمالي المبيعات</th><th className="p-3 text-right font-semibold">عدد الطلبات</th><th className="p-3 text-right font-semibold">متوسط التقييم</th><th className="p-3 text-right font-semibold">الحالة العامة</th><th className="p-3 rounded-l-xl text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{cats.map((c) => (
            <tr key={c.name} className="border-t border-black/5">
              <td className="p-3"><span className="flex items-center gap-2.5 font-bold text-[#0B3B36]"><span className="w-9 h-9 rounded-lg bg-[#F5FAF7] inline-flex items-center justify-center"><Icon name={c.icon} className="w-4.5 h-4.5" /></span>{c.name}</span></td>
              <td className="p-3 font-bold text-[#0B3B36]">{c.sales}</td><td className="p-3 text-neutral-600">{c.orders}</td><td className="p-3 text-neutral-600">{c.rating}</td>
              <td className="p-3"><span className="rounded-full bg-[#D9EDDF] text-[#0B3B36] text-[12px] font-bold px-3 py-1">{c.status}</span></td>
              <td className="p-3"><span className="flex gap-2">
                <button onClick={() => setDetail(c)} aria-label="عرض التفاصيل"><Icon name="chart" className="w-4.5 h-4.5 text-neutral-400 hover:text-[#0B3B36]" /></button>
                <button onClick={() => downloadCat(c)} aria-label="تنزيل"><Icon name="download" className="w-4.5 h-4.5 text-neutral-400 hover:text-[#0B3B36]" /></button>
              </span></td>
            </tr>))}
            {cats.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-neutral-400">لا توجد فئات مطابقة</td></tr>}
          </tbody></table></div>
      </div>

      {detail && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setDetail(null)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md text-right" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between"><button onClick={() => setDetail(null)} aria-label="إغلاق"><Icon name="x" className="w-5 h-5 text-neutral-400" /></button><h3 className="font-extrabold text-[#0B3B36] text-[17px]">{detail.name}</h3></div>
            <dl className="mt-4 space-y-3 text-[13.5px]">
              <div className="flex justify-between"><dt className="text-neutral-500">إجمالي المبيعات</dt><dd className="font-bold text-[#0B3B36]">{detail.sales}</dd></div>
              <div className="flex justify-between border-t border-black/5 pt-3"><dt className="text-neutral-500">عدد الطلبات</dt><dd className="font-bold text-[#0B3B36]">{detail.orders}</dd></div>
              <div className="flex justify-between border-t border-black/5 pt-3"><dt className="text-neutral-500">متوسط التقييم</dt><dd className="font-bold text-[#0B3B36]" dir="ltr">{detail.rating}</dd></div>
              <div className="flex justify-between border-t border-black/5 pt-3"><dt className="text-neutral-500">النمو</dt><dd className="font-bold text-[#3D9B6E]">{detail.growth}</dd></div>
              <div className="flex justify-between border-t border-black/5 pt-3"><dt className="text-neutral-500">الحالة العامة</dt><dd className="font-bold text-[#0B3B36]">{detail.status}</dd></div>
            </dl>
            <button onClick={() => { downloadCat(detail); }} className="mt-5 w-full rounded-xl bg-[#0B3B36] text-white font-bold py-3 text-[14px]">تنزيل تقرير الفئة</button>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
