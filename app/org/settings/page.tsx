"use client";
import { useState } from "react";
import OrgShell from "@/components/OrgShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";

const ITEMS = [
  { key: "mail", icon: "mail", title: "إشعارات البريد الإلكتروني", desc: "استلام ملخص أسبوعي بالتسجيلات والتبرعات الجديدة.", on: true },
  { key: "events", icon: "calcheck", title: "تنبيهات الفعاليات", desc: "إشعار قبل موعد كل فعالية بـ ٢٤ ساعة.", on: true },
  { key: "auto", icon: "badge", title: "الموافقة التلقائية على المتطوعين", desc: "قبول طلبات التطوع دون مراجعة يدوية.", on: false },
  { key: "public", icon: "eye", title: "إظهار بيانات الفعاليات للعامة", desc: "السماح للزوار بمشاهدة أعداد المسجلين والمناطق المغطاة.", on: true },
];

export default function OrgSettings() {
  const [state, setState] = useState<Record<string, boolean>>(Object.fromEntries(ITEMS.map((i) => [i.key, i.on])));
  return (
    <OrgShell active="إعدادات النظام">
      <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">إعدادات النظام</h1><p className="mt-1 text-neutral-500 text-[13.5px]">التحكم في تفضيلات حساب المنظمة وإشعاراتها.</p></div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm p-6 space-y-4 max-w-2xl">
        {ITEMS.map((i) => (
          <div key={i.key} className="flex items-center gap-4 border-b border-black/5 pb-4 last:border-0 last:pb-0">
            <span className="w-11 h-11 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center shrink-0"><Icon name={i.icon} className="w-5.5 h-5.5" /></span>
            <div className="flex-1 text-right"><b className="block text-[#0B3B36] text-[14px]">{i.title}</b><p className="text-[12px] text-neutral-500">{i.desc}</p></div>
            <button onClick={() => { setState((s) => ({ ...s, [i.key]: !s[i.key] })); toast(state[i.key] ? "تم إيقاف الإعداد" : "تم تفعيل الإعداد"); }} aria-label={"تبديل " + i.title} className={`w-11 h-6 rounded-full relative cursor-pointer shrink-0 ${state[i.key] ? "bg-[#7FC8A9]" : "bg-black/15"}`}><span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow ${state[i.key] ? "right-1" : "left-1"}`} /></button>
          </div>
        ))}
        <button onClick={() => toast("تم حفظ الإعدادات")} className="mt-2 w-full rounded-xl bg-[#0B3B36] text-white font-bold py-3 text-[14px]">حفظ الإعدادات</button>
      </div>
    </OrgShell>
  );
}
