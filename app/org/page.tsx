import OrgShell from "@/components/OrgShell";
import { Icon } from "@/components/Icon";

const KPIS = [
  { icon: "calendar", label: "الفعاليات القادمة", value: "٨", sub: "↑ ٣ خلال هذا الشهر" },
  { icon: "user", label: "إجمالي المسجلين", value: "١,٢٤٠", sub: "بين مرضى ومتطوعين" },
  { icon: "pin", label: "المناطق المغطاة", value: "١٢", sub: "مدينة ومحافظة" },
];
export default function OrgHome() {
  return (
    <OrgShell active="الرئيسية">
      <h1 className="text-[26px] font-extrabold text-[#0B3B36]">الرئيسية</h1>
      <p className="mt-1 text-neutral-500 text-[13.5px]">نظرة عامة على نشاط المؤسسة في منصة سند.</p>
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
    </OrgShell>
  );
}
