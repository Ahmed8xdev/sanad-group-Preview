"use client";
import { useState } from "react";
import OrgShell from "@/components/OrgShell";
import { Icon } from "@/components/Icon";
import ExportBtn from "@/components/ExportBtn";

const KPIS = [
  { icon: "wallet2", label: "إجمالي المبيعات", value: "٢٤٥,٨٠٠ ج.م", sub: "↑١٢٪ مقارنة بالشهر السابق" },
  { icon: "percent", label: "عمولات المنصة", value: "٣٦,٤٥٠ ج.م", sub: "من مبيعات التجار" },
  { icon: "grad", label: "إيرادات الدورات", value: "٨٩,٢٠٠ ج.م", sub: "أكثر من ١٥٠ مشترك جديد" },
];
const SOURCES = [
  { label: "المتجر الطبي (منتجات)", value: "١٢٠,١٥٠ ج.م", pct: 100, bar: "bg-[#0B3B36]" },
  { label: "الدورات التدريبية", value: "٨٩,٢٠٠ ج.م", pct: 74, bar: "bg-[#7FC8A9]" },
  { label: "الخدمات الاستشارية", value: "٣٦,٤٥٠ ج.م", pct: 30, bar: "bg-[#93B8B0]" },
];
type Trx = { id: string; amount: string; type: string; icon: string; date: string; status: string; tone: string };
const OK = { status: "مكتملة", tone: "bg-[#D9EDDF] text-[#0B3B36]" };
const PEND = { status: "قيد المعالجة", tone: "bg-blue-50 text-blue-600" };
const TRX: Trx[] = [
  { id: "#TRX-9921", amount: "١,٢٥٠ ج.م", type: "منتج طبي", icon: "bag", date: "٢٠٢٤/٠٥/١٥ - ٠٩:٣٠ ص", ...OK },
  { id: "#TRX-9920", amount: "٤٥٠ ج.م", type: "دورة تدريبية", icon: "grad", date: "٢٠٢٤/٠٥/١٥ - ٠٨:١٥ ص", ...OK },
  { id: "#TRX-9919", amount: "٣,٨٠٠ ج.م", type: "منتج طبي", icon: "bag", date: "٢٠٢٤/٠٥/١٤ - ١١:٤٥ م", ...PEND },
  { id: "#TRX-9918", amount: "١٢٠ ج.م", type: "دورة تدريبية", icon: "grad", date: "٢٠٢٤/٠٥/١٤ - ٠٧:٢٠ م", ...OK },
  { id: "#TRX-9917", amount: "٩٨٠ ج.م", type: "منتج طبي", icon: "bag", date: "٢٠٢٤/٠٥/١٤ - ٠٣:١٠ م", ...OK },
  { id: "#TRX-9916", amount: "٢,١٠٠ ج.م", type: "خدمة استشارية", icon: "wallet2", date: "٢٠٢٤/٠٥/١٣ - ١٠:٠٠ ص", ...PEND },
  { id: "#TRX-9915", amount: "٦٧٥ ج.م", type: "دورة تدريبية", icon: "grad", date: "٢٠٢٤/٠٥/١٣ - ٠٩:٢٥ ص", ...OK },
  { id: "#TRX-9914", amount: "١,٥٤٠ ج.م", type: "منتج طبي", icon: "bag", date: "٢٠٢٤/٠٥/١٢ - ٠٨:٤٠ م", ...OK },
  { id: "#TRX-9913", amount: "٣٢٠ ج.م", type: "خدمة استشارية", icon: "wallet2", date: "٢٠٢٤/٠٥/١٢ - ٠١:١٥ م", ...PEND },
  { id: "#TRX-9912", amount: "٥,٢٠٠ ج.م", type: "منتج طبي", icon: "bag", date: "٢٠٢٤/٠٥/١١ - ١٢:٠٠ م", ...OK },
];
const WEEK = [35, 50, 60, 75, 95, 65, 50];
const MONTH = [40, 55, 45, 70, 85, 60, 75];
const DAYS = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
const FILTERS = ["الكل", "مكتملة", "قيد المعالجة"];
const STEP = 4;

export default function OrgReports() {
  const [shown, setShown] = useState(STEP);
  const [filter, setFilter] = useState(FILTERS[0]);
  const [range, setRange] = useState(0);

  const filtered = TRX.filter((t) => filter === "الكل" || t.status === filter);
  const rows = filtered.slice(0, shown);
  const bars = range === 0 ? WEEK : MONTH;

  return (
    <OrgShell active="التقارير والإحصائيات">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-2">
          <ExportBtn label="تصدير CSV" icon="download" method="csv" rows={[["المعرف", "النوع", "المبلغ", "التاريخ", "الحالة"], ...filtered.map((t) => [t.id, t.type, t.amount, t.date, t.status])]} filename="sanad-transactions.csv" dark />
          <ExportBtn label="تصدير PDF" icon="printer" method="print" />
        </div>
        <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">التقارير المالية</h1><p className="mt-1 text-neutral-500 text-[13.5px]">نظرة شاملة على أداء المنصة المالي لهذا الشهر</p></div>
      </div>
      <div className="mt-6 grid sm:grid-cols-3 gap-5">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5">
            <span className="w-11 h-11 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center"><Icon name={k.icon} className="w-5.5 h-5.5" /></span>
            <p className="mt-3 text-[12.5px] text-neutral-500">{k.label}</p>
            <p className="mt-1 text-[22px] font-extrabold text-[#0B3B36]">{k.value}</p>
            <p className="text-[12px] text-[#7FC8A9] font-semibold">{k.sub}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
          <h3 className="font-extrabold text-[#0B3B36] text-[16px]">توزيع مصادر الدخل</h3>
          <div className="mt-5 space-y-5">
            {SOURCES.map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-[13px]"><span className="font-bold text-[#0B3B36]">{s.value}</span><span className="text-neutral-600">{s.label}</span></div>
                <div className="mt-2 h-2 rounded-full bg-black/5 overflow-hidden"><div className={`h-full rounded-full ${s.bar}`} style={{ width: `${s.pct}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
          <div className="flex items-center justify-between">
            <button onClick={() => setRange((v) => 1 - v)} className="rounded-lg border border-black/10 text-[12px] px-3 py-1.5 text-neutral-500 hover:border-[#0B3B36] hover:text-[#0B3B36]">{range === 0 ? "آخر ٧ أيام" : "آخر ٣٠ يوم"} ▾</button>
            <h3 className="font-extrabold text-[#0B3B36] text-[16px]">تحليل الإيرادات الأسبوعي</h3>
          </div>
          <div className="mt-6 flex items-end justify-around gap-3 h-40">
            {bars.map((h, i) => (
              <div key={i} className="flex flex-col items-center gap-2 flex-1">
                <div className={`w-full max-w-10 rounded-t-lg ${i === 4 ? "bg-[#0B3B36]" : "bg-[#D9EDDF]"}`} style={{ height: h * 1.4 }} />
                <span className={`text-[11px] ${i === 4 ? "font-bold text-[#0B3B36]" : "text-neutral-400"}`}>{DAYS[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-black/5">
          <button onClick={() => { setFilter(FILTERS[(FILTERS.indexOf(filter) + 1) % FILTERS.length]); setShown(STEP); }} className="text-[12.5px] font-semibold text-[#0B3B36] hover:underline">فلترة النتائج{filter !== "الكل" && `: ${filter}`}</button>
          <h3 className="font-extrabold text-[#0B3B36] text-[16px]">آخر العمليات المالية</h3>
        </div>
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[760px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">رقم العملية</th><th className="p-4 text-right font-semibold">المبلغ</th><th className="p-4 text-right font-semibold">النوع</th><th className="p-4 text-right font-semibold">التاريخ</th><th className="p-4 text-right font-semibold">الحالة</th></tr></thead>
          <tbody>{rows.map((t) => (
            <tr key={t.id} className="border-t border-black/5">
              <td className="p-4 font-bold text-[#0B3B36]" dir="ltr">{t.id}</td>
              <td className="p-4 font-bold text-[#0B3B36]">{t.amount}</td>
              <td className="p-4"><span className="inline-flex items-center gap-2 text-neutral-600"><Icon name={t.icon} className="w-4 h-4 text-neutral-400" />{t.type}</span></td>
              <td className="p-4 text-neutral-600">{t.date}</td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${t.tone}`}>{t.status}</span></td>
            </tr>))}
            {rows.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-neutral-400">لا توجد عمليات مطابقة</td></tr>}
          </tbody></table></div>
        {shown < filtered.length && (
          <div className="p-4 text-center border-t border-black/5"><button onClick={() => setShown((v) => v + STEP)} className="rounded-xl border border-black/10 text-[13px] font-bold text-[#0B3B36] px-6 py-2.5 hover:border-[#0B3B36]">تحميل المزيد من العمليات</button></div>
        )}
      </div>
    </OrgShell>
  );
}
