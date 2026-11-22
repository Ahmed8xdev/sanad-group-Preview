"use client";
import { useState } from "react";
import OrgShell from "@/components/OrgShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";
import ExportBtn from "@/components/ExportBtn";
import { A27, A28, A29, A30 } from "@/lib/assets";

const KPIS = [
  { icon: "calendar", label: "الفعاليات القادمة", value: "٨", sub: "↑ ٣ خلال هذا الشهر" },
  { icon: "user", label: "إجمالي المسجلين", value: "١,٢٤٠", sub: "بين مرضى ومتطوعين" },
  { icon: "pin", label: "المناطق المغطاة", value: "١٢", sub: "مدينة ومحافظة" },
];
type Ev = { icon: string; name: string; date: string; loc: string; count: string; status: string; tone: string };
const EVENTS: Ev[] = [
  { icon: "medkit", name: "قافلة الإسكندرية الطبية", date: "١٥ مارس ٢٠٢٤", loc: "الإسكندرية", count: "٢٤٥", status: "قيد التسجيل", tone: "bg-blue-50 text-blue-600" },
  { icon: "heart", name: "يوم الخير - الغردقة", date: "٢٢ مارس ٢٠٢٤", loc: "الغردقة", count: "١٨٠", status: "نشط حاليًا", tone: "bg-[#D9EDDF] text-[#0B3B36]" },
  { icon: "smile", name: "مبادرة عيون أطفالنا", date: "٠٥ إبريل ٢٠٢٤", loc: "القاهرة", count: "٥٦", status: "قادم", tone: "bg-neutral-100 text-neutral-500" },
];
const PATIENTS = [
  { name: "محمد علي حسن", case_: "الحالة: كشف عيون - متابعة", status: "تم الفحص", tone: "bg-[#D9EDDF] text-[#0B3B36]", img: A29 },
  { name: "سارة أحمد محمود", case_: "الحالة: باطنة - طوارئ", status: "في الانتظار", tone: "bg-amber-50 text-amber-600", img: A30 },
];
const VOLUNTEERS = [
  { name: "د. ليلى إبراهيم", role: "تخصص: طب أطفال", since: "منذ ساعتين", img: A27 },
  { name: "عمر خالد", role: "الدور: تنظيم ولوجستيات", since: "متواجد", img: A28 },
];

export default function OrgEvents() {
  const [q, setQ] = useState("");
  const [view, setView] = useState<Ev | null>(null);
  const filtered = EVENTS.filter((e) => q.trim() === "" || e.name.includes(q.trim()) || e.loc.includes(q.trim()));

  return (
    <OrgShell active="إدارة فعاليات يوم الخير">
      <div className="flex items-start justify-between gap-4">
        <button onClick={() => toast("إنشاء الفعاليات غير متاح في النسخة التجريبية")} className="rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold px-5 h-11 inline-flex items-center gap-2"><Icon name="plus" className="w-4.5 h-4.5" />إضافة فعالية جديدة</button>
        <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">إدارة فعاليات يوم الخير</h1><p className="mt-1 text-neutral-500 text-[13.5px]">إدارة وتنظيم القوافل الطبية والمبادرات الخيرية</p></div>
      </div>
      <div className="mt-6 grid sm:grid-cols-3 gap-5">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5">
            <span className="w-11 h-11 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center"><Icon name={k.icon} className="w-5.5 h-5.5" /></span>
            <p className="mt-3 text-[12.5px] text-neutral-500">{k.label}</p>
            <p className="mt-1 text-[24px] font-extrabold text-[#0B3B36]">{k.value}</p>
            <p className="text-[12px] text-[#7FC8A9] font-semibold">{k.sub}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-black/5">
          <div className="relative"><input value={q} onChange={(e) => setQ(e.target.value)} className="h-10 w-64 rounded-xl bg-[#F5FAF7] px-4 pr-10 text-sm outline-none" placeholder="بحث عن فعالية..." /><Icon name="search" className="w-4.5 h-4.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" /></div>
          <h3 className="font-extrabold text-[#0B3B36] text-[15px]">قائمة الفعاليات الحالية</h3>
        </div>
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[760px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">اسم الفعالية</th><th className="p-4 text-right font-semibold">التاريخ</th><th className="p-4 text-right font-semibold">الموقع</th><th className="p-4 text-right font-semibold">عدد المسجلين</th><th className="p-4 text-right font-semibold">الحالة</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{filtered.map((e) => (
            <tr key={e.name} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><span className="w-10 h-10 rounded-lg bg-[#D9EDDF] inline-flex items-center justify-center text-[#0B3B36]"><Icon name={e.icon} className="w-5 h-5" /></span><b className="text-[#0B3B36]">{e.name}</b></span></td>
              <td className="p-4 text-neutral-600">{e.date}</td>
              <td className="p-4 text-neutral-600"><span className="inline-flex items-center gap-1"><Icon name="pin" className="w-3.5 h-3.5 text-neutral-400" />{e.loc}</span></td>
              <td className="p-4 font-bold text-[#0B3B36]">{e.count}</td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${e.tone}`}>{e.status}</span></td>
              <td className="p-4"><button onClick={() => setView(e)}><Icon name="eye" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /></button></td>
            </tr>))}
            {filtered.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-neutral-400">لا توجد فعاليات مطابقة للبحث</td></tr>}
          </tbody></table></div>
      </div>
      <div className="mt-8 grid lg:grid-cols-2 gap-6">
        <section>
          <div className="flex items-center justify-between">
            <ExportBtn label="تصدير PDF" icon="download" method="print" className="rounded-xl border border-black/10 text-[12.5px] font-bold text-[#0B3B36] px-4 h-10 inline-flex items-center gap-1.5" />
            <h3 className="font-extrabold text-[#0B3B36] text-[16px]">قائمة المرضى (يوم الخير - الغردقة)</h3>
          </div>
          <div className="mt-4 space-y-3">
            {PATIENTS.map((p) => (
              <div key={p.name} className="rounded-2xl border border-black/5 bg-white shadow-sm p-4 flex items-center gap-3">
                <img src={p.img} alt="" className="w-11 h-11 rounded-full object-cover" />
                <div className="flex-1"><b className="block text-[#0B3B36] text-[14px]">{p.name}</b><span className="text-[12px] text-neutral-500">{p.case_}</span></div>
                <span className={`rounded-full text-[11.5px] font-bold px-3 py-1 ${p.tone}`}>{p.status}</span>
              </div>
            ))}
          </div>
        </section>
        <section>
          <div className="flex items-center justify-between">
            <button onClick={() => toast("المراسلة الجماعية غير متاحة في النسخة التجريبية")} className="rounded-xl border border-black/10 text-[12.5px] font-bold text-[#0B3B36] px-4 h-10 inline-flex items-center gap-1.5"><Icon name="mail" className="w-4 h-4" />مراسلة الكل</button>
            <h3 className="font-extrabold text-[#0B3B36] text-[16px]">المتطوعون المشاركون</h3>
          </div>
          <div className="mt-4 space-y-3">
            {VOLUNTEERS.map((v) => (
              <div key={v.name} className="rounded-2xl border border-black/5 bg-white shadow-sm p-4 flex items-center gap-3">
                <img src={v.img} alt="" className="w-11 h-11 rounded-full object-cover" />
                <div className="flex-1"><b className="block text-[#0B3B36] text-[14px]">{v.name}</b><span className="text-[12px] text-neutral-500">{v.role}</span></div>
                <span className="text-[12px] text-neutral-400">{v.since}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {view && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setView(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between"><button onClick={() => setView(null)} className="text-neutral-400 hover:text-[#0B3B36]"><Icon name="x" className="w-5 h-5" /></button><h3 className="text-[18px] font-extrabold text-[#0B3B36]">{view.name}</h3></div>
            <div className="mt-4 space-y-2.5 text-[13.5px]">
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.date}</b><span className="text-neutral-500">التاريخ</span></p>
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.loc}</b><span className="text-neutral-500">الموقع</span></p>
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.count} مسجل</b><span className="text-neutral-500">عدد المسجلين</span></p>
              <p className="flex justify-between"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${view.tone}`}>{view.status}</span><span className="text-neutral-500">الحالة</span></p>
            </div>
          </div>
        </div>
      )}
    </OrgShell>
  );
}
