import AdminShell from "@/components/AdminShell";
import { Icon } from "@/components/Icon";

const KPIS = [
  { icon: "user", label: "المستخدمون النشطون كليًا", value: "٢٤,٨٠٠", delta: "+١٢.٥٪" },
  { icon: "bag", label: "متوسط قيمة الطلب", value: "١,٤٥٠ ج.م", delta: "+٨.٤٪" },
  { icon: "store", label: "المزودون الموثقون", value: "١٢٠", delta: "+٦" },
  { icon: "heart", label: "فعاليات نشطة هذا الشهر", value: "١٢", delta: "+٣" },
];
export default function AdminHome() {
  return (
    <AdminShell active="/admin">
      <h1 className="text-[28px] font-extrabold text-[#0B3B36]">لوحة التحكم</h1>
      <p className="mt-1 text-neutral-500 text-[14px]">نظرة عامة على أداء منصة سند لشهر أكتوبر ٢٠٢٣</p>
      <div className="mt-6 grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5">
            <div className="flex items-center justify-between"><span className="w-11 h-11 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center"><Icon name={k.icon} className="w-5.5 h-5.5" /></span><span className="text-[12px] font-bold text-[#7FC8A9]" dir="ltr">{k.delta}</span></div>
            <p className="mt-3 text-[13px] text-neutral-500">{k.label}</p>
            <p className="mt-1 text-[24px] font-extrabold text-[#0B3B36]">{k.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm p-6">
        <div className="flex items-center justify-between"><span className="rounded-full bg-[#F5FAF7] text-[12px] text-neutral-500 px-3 py-1">سنة ٢٠٢٣</span><div className="text-right"><h3 className="font-extrabold text-[#0B3B36] text-[16px]">توجهات المبيعات الشهرية</h3><p className="text-[12px] text-neutral-500">تطور حجم المبيعات خلال الـ ٧ أشهر الماضية</p></div></div>
        <svg viewBox="0 0 600 220" className="mt-4 w-full"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B3B36" stopOpacity=".18" /><stop offset="1" stopColor="#0B3B36" stopOpacity="0" /></linearGradient></defs><path d="M0,190 C60,180 90,150 140,145 C190,140 210,120 260,105 C310,90 340,100 390,75 C440,50 470,60 520,40 C560,25 580,20 600,15 L600,220 L0,220 Z" fill="url(#hg)" /><path d="M0,190 C60,180 90,150 140,145 C190,140 210,120 260,105 C310,90 340,100 390,75 C440,50 470,60 520,40 C560,25 580,20 600,15" fill="none" stroke="#0B3B36" strokeWidth="3" /></svg>
        <div className="flex justify-between text-[11px] text-neutral-400 mt-1"><span>أكتوبر</span><span>سبتمبر</span><span>أغسطس</span><span>يوليو</span><span>يونيو</span><span>مايو</span><span>أبريل</span></div>
      </div>
    </AdminShell>
  );
}
