"use client";
import { useState } from "react";
import OrgShell from "@/components/OrgShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";
import { A29, A30, A63, A64 } from "@/lib/assets";

type Pt = { name: string; case_: string; age: string; phone: string; event: string; img: string; status: string; tone: string };
const OK = { status: "تم الفحص", tone: "bg-[#D9EDDF] text-[#0B3B36]" };
const WAIT = { status: "في الانتظار", tone: "bg-amber-50 text-amber-600" };
const SEED: Pt[] = [
  { name: "محمد علي حسن", case_: "كشف عيون - متابعة", age: "٤٥ سنة", phone: "01001234567", event: "يوم الخير - الغردقة", img: A29, ...OK },
  { name: "سارة أحمد محمود", case_: "باطنة - طوارئ", age: "٣٢ سنة", phone: "01112223334", event: "يوم الخير - الغردقة", img: A30, ...WAIT },
  { name: "خديجة محمود", case_: "قياس ضغط وسكر", age: "٦٠ سنة", phone: "01223334445", event: "قافلة الإسكندرية الطبية", img: A63, ...OK },
  { name: "حسن إبراهيم", case_: "كشف أسنان", age: "٢٨ سنة", phone: "01005556667", event: "قافلة الإسكندرية الطبية", img: A64, ...WAIT },
  { name: "أم كلثوم سيد", case_: "كشف قلب", age: "٥٥ سنة", phone: "01556667778", event: "مبادرة عيون أطفالنا", img: A29, ...OK },
  { name: "يوسف عادل", case_: "فحص نظر", age: "١٢ سنة", phone: "01098887776", event: "مبادرة عيون أطفالنا", img: A30, ...WAIT },
  { name: "فاطمة الزهراء", case_: "متابعة حمل", age: "٣٠ سنة", phone: "01129998887", event: "يوم الخير - الغردقة", img: A63, ...OK },
  { name: "عبد الرحمن علي", case_: "كشف عظام", age: "٥٠ سنة", phone: "01012344321", event: "قافلة الإسكندرية الطبية", img: A64, ...OK },
];
const AR = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

export default function OrgPatients() {
  const [patients, setPatients] = useState(SEED);
  const [q, setQ] = useState("");
  const [view, setView] = useState<Pt | null>(null);
  const [del, setDel] = useState<Pt | null>(null);
  const filtered = patients.filter((p) => q.trim() === "" || p.name.includes(q.trim()) || p.case_.includes(q.trim()));

  return (
    <OrgShell active="قائمة المرضى">
      <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">قائمة المرضى</h1><p className="mt-1 text-neutral-500 text-[13.5px]">المسجلون للكشف في فعاليات يوم الخير والقوافل الطبية.</p></div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-black/5">
          <div className="relative"><input value={q} onChange={(e) => setQ(e.target.value)} className="h-10 w-64 rounded-xl bg-[#F5FAF7] px-4 pr-10 text-sm outline-none" placeholder="بحث باسم المريض أو الحالة..." /><Icon name="search" className="w-4.5 h-4.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" /></div>
          <h3 className="font-extrabold text-[#0B3B36] text-[15px]">المرضى المسجلون</h3>
        </div>
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[760px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">المريض</th><th className="p-4 text-right font-semibold">الفعالية</th><th className="p-4 text-right font-semibold">الحالة</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{filtered.map((p) => (
            <tr key={p.name} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><img src={p.img} alt="" className="w-10 h-10 rounded-full object-cover" /><span><b className="block text-[#0B3B36]">{p.name}</b><span className="text-[11.5px] text-neutral-400">الحالة: {p.case_}</span></span></span></td>
              <td className="p-4 text-neutral-600">{p.event}</td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${p.tone}`}>{p.status}</span></td>
              <td className="p-4"><span className="flex gap-3">
                <button onClick={() => setView(p)} aria-label="عرض"><Icon name="eye" className="w-4.5 h-4.5 text-neutral-400 hover:text-[#0B3B36]" /></button>
                <button onClick={() => setDel(p)} aria-label="حذف"><Icon name="trash" className="w-4.5 h-4.5 text-red-400 hover:text-red-600" /></button>
              </span></td>
            </tr>))}
            {filtered.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-neutral-400">لا يوجد مرضى مطابقون</td></tr>}
          </tbody></table></div>
        <div className="p-4 border-t border-black/5"><span className="text-[12.5px] text-neutral-500">إجمالي {AR[filtered.length - 1] ?? "٠"} مرضى</span></div>
      </div>

      {view && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setView(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between"><button onClick={() => setView(null)} aria-label="إغلاق" className="text-neutral-400 hover:text-[#0B3B36]"><Icon name="x" className="w-5 h-5" /></button><h3 className="text-[18px] font-extrabold text-[#0B3B36]">{view.name}</h3></div>
            <div className="mt-4 space-y-2.5 text-[13.5px]">
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.case_}</b><span className="text-neutral-500">الحالة</span></p>
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.age}</b><span className="text-neutral-500">العمر</span></p>
              <p className="flex justify-between"><b className="text-[#0B3B36]" dir="ltr">{view.phone}</b><span className="text-neutral-500">الهاتف</span></p>
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.event}</b><span className="text-neutral-500">الفعالية</span></p>
              <p className="flex justify-between"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${view.tone}`}>{view.status}</span><span className="text-neutral-500">حالة الفحص</span></p>
            </div>
          </div>
        </div>
      )}
      {del && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setDel(null)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm text-right" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-extrabold text-[#0B3B36] text-[17px]">حذف المريض</h3>
            <p className="mt-2 text-[13.5px] text-neutral-500">هل أنت متأكد من حذف "{del.name}" من قائمة المرضى؟</p>
            <div className="mt-5 flex gap-3">
              <button onClick={() => { setPatients((prev) => prev.filter((x) => x !== del)); setDel(null); toast("تم حذف المريض"); }} className="flex-1 rounded-xl bg-red-500 text-white font-bold py-2.5 text-[13.5px]">تأكيد الحذف</button>
              <button onClick={() => setDel(null)} className="flex-1 rounded-xl border border-black/10 font-bold py-2.5 text-[13.5px] text-[#0B3B36]">إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </OrgShell>
  );
}
