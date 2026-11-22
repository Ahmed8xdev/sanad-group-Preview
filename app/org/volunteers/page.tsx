"use client";
import { useState } from "react";
import OrgShell from "@/components/OrgShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";
import { A27, A28, A61, A62 } from "@/lib/assets";

type V = { name: string; role: string; event: string; img: string; active: boolean };
const SEED: V[] = [
  { name: "د. ليلى إبراهيم", role: "تخصص: طب أطفال", event: "يوم الخير - الغردقة", img: A27, active: true },
  { name: "عمر خالد", role: "الدور: تنظيم ولوجستيات", event: "يوم الخير - الغردقة", img: A28, active: true },
  { name: "د. سارة يوسف", role: "تخصص: باطنة", event: "قافلة الإسكندرية الطبية", img: A61, active: true },
  { name: "محمود حسن", role: "الدور: إسعافات أولية", event: "مبادرة عيون أطفالنا", img: A62, active: false },
  { name: "د. أحمد سمير", role: "تخصص: أسنان", event: "قافلة الإسكندرية الطبية", img: A27, active: true },
  { name: "منى زكي", role: "الدور: تسجيل المرضى", event: "مبادرة عيون أطفالنا", img: A28, active: false },
  { name: "د. هبة مصطفى", role: "تخصص: صيدلة", event: "يوم الخير - الغردقة", img: A61, active: true },
  { name: "كريم فؤاد", role: "الدور: نقل وتوصيل", event: "قافلة الإسكندرية الطبية", img: A62, active: true },
];
const AR = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

export default function OrgVolunteers() {
  const [vols, setVols] = useState(SEED);
  const [q, setQ] = useState("");
  const [del, setDel] = useState<V | null>(null);
  const filtered = vols.filter((v) => q.trim() === "" || v.name.includes(q.trim()) || v.role.includes(q.trim()));

  return (
    <OrgShell active="قائمة المتطوعين">
      <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">قائمة المتطوعين</h1><p className="mt-1 text-neutral-500 text-[13.5px]">إدارة المتطوعين المسجلين في فعاليات يوم الخير.</p></div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-black/5">
          <div className="relative"><input value={q} onChange={(e) => setQ(e.target.value)} className="h-10 w-64 rounded-xl bg-[#F5FAF7] px-4 pr-10 text-sm outline-none" placeholder="بحث باسم المتطوع أو الدور..." /><Icon name="search" className="w-4.5 h-4.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" /></div>
          <h3 className="font-extrabold text-[#0B3B36] text-[15px]">المتطوعون المسجلون</h3>
        </div>
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[720px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">المتطوع</th><th className="p-4 text-right font-semibold">الفعالية</th><th className="p-4 text-right font-semibold">الحالة</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{filtered.map((v) => (
            <tr key={v.name} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><img src={v.img} alt="" className="w-10 h-10 rounded-full object-cover" /><span><b className="block text-[#0B3B36]">{v.name}</b><span className="text-[11.5px] text-neutral-400">{v.role}</span></span></span></td>
              <td className="p-4 text-neutral-600">{v.event}</td>
              <td className="p-4"><span className="flex items-center gap-2">
                <button onClick={() => { setVols((prev) => prev.map((x) => (x === v ? { ...x, active: !x.active } : x))); toast(v.active ? "تم إيقاف المتطوع" : "تم تفعيل المتطوع"); }} aria-label="تبديل الحالة" className={`w-9 h-5 rounded-full relative cursor-pointer ${v.active ? "bg-[#7FC8A9]" : "bg-black/15"}`}><span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow ${v.active ? "right-0.5" : "left-0.5"}`} /></button>
                <span className="text-[12.5px] font-bold text-[#0B3B36]">{v.active ? "نشط" : "موقوف"}</span></span></td>
              <td className="p-4"><button onClick={() => setDel(v)} aria-label="حذف"><Icon name="trash" className="w-4.5 h-4.5 text-red-400 hover:text-red-600" /></button></td>
            </tr>))}
            {filtered.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-neutral-400">لا يوجد متطوعون مطابقون</td></tr>}
          </tbody></table></div>
        <div className="p-4 border-t border-black/5"><span className="text-[12.5px] text-neutral-500">إجمالي {AR[filtered.length - 1] ?? "٠"} متطوعين</span></div>
      </div>

      {del && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setDel(null)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm text-right" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-extrabold text-[#0B3B36] text-[17px]">حذف المتطوع</h3>
            <p className="mt-2 text-[13.5px] text-neutral-500">هل أنت متأكد من حذف "{del.name}" من قائمة المتطوعين؟</p>
            <div className="mt-5 flex gap-3">
              <button onClick={() => { setVols((prev) => prev.filter((x) => x !== del)); setDel(null); toast("تم حذف المتطوع"); }} className="flex-1 rounded-xl bg-red-500 text-white font-bold py-2.5 text-[13.5px]">تأكيد الحذف</button>
              <button onClick={() => setDel(null)} className="flex-1 rounded-xl border border-black/10 font-bold py-2.5 text-[13.5px] text-[#0B3B36]">إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </OrgShell>
  );
}
