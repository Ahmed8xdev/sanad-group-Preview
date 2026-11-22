"use client";
import { useState } from "react";
import AdminShell from "@/components/AdminShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";
import ExportBtn from "@/components/ExportBtn";

type P = { init: string; name: string; joined: string; cat: string; catTone: string; products: string; revenue: string; verified: boolean };
const SEED: P[] = [
  { init: "م.ش", name: "مؤسسة ميديكال شوب", joined: "٢٠٢٣/٠١/١٢", cat: "أجهزة طبية", catTone: "bg-blue-50 text-blue-600", products: "١٥٦ منتج", revenue: "٤٥,٨٠٠ ج.م", verified: true },
  { init: "ن.ط", name: "شركة النخبة الطبية", joined: "٢٠٢٣/٠٨/٠٨", cat: "مستلزمات عامة", catTone: "bg-purple-50 text-purple-600", products: "٤٢ منتج", revenue: "١٢,٤٠٠ ج.م", verified: false },
  { init: "د.س", name: "دلتا سكان للأشعة", joined: "٢٠٢٣/١٠/٠٥", cat: "أجهزة الأشعة", catTone: "bg-blue-50 text-blue-600", products: "١٨ منتج", revenue: "٨٩,٠٠٠ ج.م", verified: true },
  { init: "ف.م", name: "فارما لينك", joined: "٢٠٢٣/٠١/١٠", cat: "أدوية", catTone: "bg-[#D9EDDF] text-[#0B3B36]", products: "+٥٠٠ منتج", revenue: "١٢٠,٥٠٠ ج.م", verified: true },
  { init: "أ.ط", name: "الأمل الطبية", joined: "٢٠٢٣/٠٣/١٥", cat: "مستلزمات عامة", catTone: "bg-purple-50 text-purple-600", products: "٣٢ منتج", revenue: "٢١,٧٠٠ ج.م", verified: true },
  { init: "ص.أ", name: "صحتي أولاً", joined: "٢٠٢٣/٠٦/٢٢", cat: "أجهزة طبية", catTone: "bg-blue-50 text-blue-600", products: "١٥ منتج", revenue: "٦,٩٠٠ ج.م", verified: false },
  { init: "م.ل", name: "ميديكير لاين", joined: "٢٠٢٣/٠٨/٠٨", cat: "أدوية", catTone: "bg-[#D9EDDF] text-[#0B3B36]", products: "١٨ منتج", revenue: "٨,٣٠٠ ج.م", verified: false },
  { init: "أ.ج", name: "أكمل جروب", joined: "٢٠٢٣/٠١/١٢", cat: "أجهزة طبية", catTone: "bg-blue-50 text-blue-600", products: "٢٤ منتج", revenue: "١٢,٥٠٠ ج.م", verified: true },
  { init: "ر.م", name: "رويال ميديكال", joined: "٢٠٢٣/١١/٠١", cat: "مستلزمات عامة", catTone: "bg-purple-50 text-purple-600", products: "٩ منتج", revenue: "٣,٢٠٠ ج.م", verified: false },
];
const STATS = [
  { icon: "trend", label: "إجمالي المبيعات (هذا الشهر)", value: "٨٥٠,٠٠٠ ج.م" },
  { icon: "badge", label: "طلبات توثيق معلقة", value: "١٤ طلب" },
  { icon: "box", label: "منتجات جديدة بانتظار الموافقة", value: "٢٦ منتج" },
];
const TABS = ["الكل", "الموثقين", "قيد المراجعة"];
const AR = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
const PER_PAGE = 4;

export default function AdminProviders() {
  const [providers, setProviders] = useState(SEED);
  const [tab, setTab] = useState("الكل");
  const [page, setPage] = useState(0);
  const [view, setView] = useState<P | null>(null);
  const [approve, setApprove] = useState<P | null>(null);
  const [del, setDel] = useState<P | null>(null);

  const filtered = providers.filter((p) => tab === "الكل" || (tab === "الموثقين" ? p.verified : !p.verified));
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const cur = Math.min(page, pages - 1);
  const rows = filtered.slice(cur * PER_PAGE, cur * PER_PAGE + PER_PAGE);
  const countOf = (t: string) => providers.filter((p) => t === "الكل" || (t === "الموثقين" ? p.verified : !p.verified)).length;

  const toggleVerified = (p: P) => {
    setProviders((prev) => prev.map((x) => (x.name === p.name ? { ...x, verified: !x.verified } : x)));
    toast(p.verified ? "تم إلغاء توثيق المورد" : "تم توثيق المورد");
  };
  const [add, setAdd] = useState(false);
  const [form, setForm] = useState({ name: "", cat: "أجهزة طبية" });
  const saveAdd = () => {
    if (!form.name.trim()) return;
    const parts = form.name.trim().split(/\s+/);
    const init = (parts[0]?.[0] ?? "م") + "." + (parts[1]?.[0] ?? "س");
    setProviders((prev) => [{ init, name: form.name, joined: "٢٠٢٤/٠٥/١٥", cat: form.cat, catTone: "bg-blue-50 text-blue-600", products: "٠ منتج", revenue: "٠ ج.م", verified: false }, ...prev]);
    setAdd(false);
    setTab("الكل");
    setPage(0);
    toast("تمت إضافة المورد قيد المراجعة");
  };

  return (
    <AdminShell active="/admin/providers">
      <div className="flex items-start justify-between gap-4">
        <button onClick={() => { setForm({ name: "", cat: "أجهزة طبية" }); setAdd(true); }} className="rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold px-5 h-11 inline-flex items-center gap-2"><Icon name="plus" className="w-4.5 h-4.5" />إضافة مورد جديد</button>
        <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">إدارة الموردين</h1><p className="mt-1 text-neutral-500 text-[13.5px]">إدارة بائعي المنتجات الطبية والمستلزمات ومتابعة توثيقهم.</p></div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button onClick={() => { setTab("الكل"); setPage(0); toast("تم إعادة ضبط التصفية"); }} className="h-10 px-4 rounded-xl border border-black/10 text-[13px] font-bold text-[#0B3B36] inline-flex items-center gap-1.5"><Icon name="filter" className="w-4 h-4" />تصفية</button>
          <ExportBtn label="تصدير" icon="download" method="csv" rows={[["الاسم","الحالة","المنتجات","إجمالي المبيعات","تاريخ الانضمام"],["أكمل جروب","نشط","٢٤","١٢٬٥٠٠ ج.م","٢٠٢٣/٠١/١٢"],["ميديكير لاين","معلق","١٨","٨٬٣٠٠ ج.م","٢٠٢٣/٠٨/٠٨"],["الأمل الطبية","نشط","٣٢","٢١٬٧٠٠ ج.م","٢٠٢٣/١٠/٠٥"],["صحتي أولاً","نشط","١٥","٦٬٩٠٠ ج.م","٢٠٢٣/٠١/١٠"]]} filename="sanad-providers.csv" />
        </div>
        <div className="flex gap-5 text-[13.5px] font-semibold border-b border-black/5">
          {TABS.map((t) => (
            <button key={t} onClick={() => { setTab(t); setPage(0); }} className={tab === t ? "pb-2 border-b-2 border-[#0B3B36] text-[#0B3B36] inline-flex items-center gap-1" : "pb-2 text-neutral-500 cursor-pointer inline-flex items-center gap-1"}>
              {t} ({AR[countOf(t) - 1] ?? "٠"})
              {t === "قيد المراجعة" && <span className="w-4 h-4 rounded-full bg-[#F5B301] text-white text-[10px] inline-flex items-center justify-center">!</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[900px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">اسم المورد</th><th className="p-4 text-right font-semibold">التخصص / الفئة</th><th className="p-4 text-right font-semibold">إجمالي المنتجات</th><th className="p-4 text-right font-semibold">إجمالي المبيعات</th><th className="p-4 text-right font-semibold">حالة التوثيق</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{rows.map((p) => (
            <tr key={p.name} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-[#D9EDDF] inline-flex items-center justify-center font-bold text-[#0B3B36] text-[13px]">{p.init}</span><span><b className="block text-[#0B3B36]">{p.name}</b><span className="text-[11px] text-neutral-400">تاريخ الانضمام: {p.joined}</span></span></span></td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${p.catTone}`}>{p.cat}</span></td>
              <td className="p-4 font-bold text-[#0B3B36]">{p.products}</td>
              <td className="p-4 font-bold text-[#0B3B36]">{p.revenue}</td>
              <td className="p-4"><span className="flex items-center gap-2"><button onClick={() => toggleVerified(p)} className={`w-9 h-5 rounded-full relative cursor-pointer ${p.verified ? "bg-[#7FC8A9]" : "bg-black/15"}`}><span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow ${p.verified ? "right-0.5" : "left-0.5"}`} /></button><span className={`text-[12px] font-bold ${p.verified ? "text-[#0B3B36]" : "text-amber-600"}`}>{p.verified ? "موثّق" : "قيد المراجعة"}</span></span></td>
              <td className="p-4"><span className="flex items-center gap-2">{p.verified ? <button onClick={() => setView(p)} className="rounded-lg border border-black/10 text-[12px] font-bold text-[#0B3B36] px-3 py-1.5 inline-flex items-center gap-1"><Icon name="store" className="w-3.5 h-3.5" />عرض المتجر</button> : <button onClick={() => setApprove(p)} className="rounded-lg bg-[#F5A301] text-white text-[12px] font-bold px-3 py-1.5 inline-flex items-center gap-1"><Icon name="badge" className="w-3.5 h-3.5" />توثيق المستندات</button>}<button onClick={() => setDel(p)}><Icon name="dots" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-red-500" /></button></span></td>
            </tr>))}
            {rows.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-neutral-400">لا توجد نتائج في هذه القائمة</td></tr>}
          </tbody></table></div>
        <div className="p-4 flex items-center justify-between border-t border-black/5">
          <div className="flex gap-2 items-center">
            <button disabled={cur === pages - 1} onClick={() => setPage(cur + 1)} className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer disabled:opacity-30">&rsaquo;</button>
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} onClick={() => setPage(i)} className={i === cur ? "w-9 h-9 rounded-lg bg-[#0B3B36] text-white font-bold inline-flex items-center justify-center" : "w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer"}>{AR[i]}</button>
            ))}
            <button disabled={cur === 0} onClick={() => setPage(cur - 1)} className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer disabled:opacity-30">&lsaquo;</button>
          </div>
          <span className="text-[12.5px] text-neutral-500">عرض {AR[rows.length - 1] ?? "٠"} من أصل {AR[filtered.length - 1] ?? "٠"} مورد</span>
        </div>
      </div>
      <div className="mt-6 grid sm:grid-cols-3 gap-5">
        {STATS.map((s) => (
          <div key={s.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-xl bg-[#D9EDDF] inline-flex items-center justify-center"><Icon name={s.icon} className="w-5.5 h-5.5" /></span>
            <div><p className="text-[12.5px] text-neutral-500">{s.label}</p><p className="text-[22px] font-extrabold text-[#0B3B36]">{s.value}</p></div>
          </div>
        ))}
      </div>

      {add && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setAdd(false)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between"><button onClick={() => setAdd(false)} aria-label="إغلاق" className="text-neutral-400 hover:text-[#0B3B36]"><Icon name="x" className="w-5 h-5" /></button><h3 className="text-[18px] font-extrabold text-[#0B3B36]">إضافة مورد جديد</h3></div>
            <label className="block mt-4 text-[12.5px] text-neutral-500">اسم المورد<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" /></label>
            <label className="block mt-3 text-[12.5px] text-neutral-500">التصنيف<select value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-3 text-sm outline-none"><option>أجهزة طبية</option><option>مستلزمات عامة</option><option>أدوية</option><option>أجهزة الأشعة</option></select></label>
            <div className="mt-5 flex gap-3"><button onClick={saveAdd} className="flex-1 h-11 rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold">إضافة المورد</button><button onClick={() => setAdd(false)} className="h-11 px-5 rounded-xl border border-black/10 text-[13.5px] font-bold text-[#0B3B36]">إلغاء</button></div>
          </div>
        </div>
      )}
      {view && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setView(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between"><button onClick={() => setView(null)} className="text-neutral-400 hover:text-[#0B3B36]"><Icon name="x" className="w-5 h-5" /></button><h3 className="text-[18px] font-extrabold text-[#0B3B36]">متجر {view.name}</h3></div>
            <div className="mt-4 space-y-2.5 text-[13.5px]">
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.cat}</b><span className="text-neutral-500">التخصص</span></p>
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.products}</b><span className="text-neutral-500">إجمالي المنتجات</span></p>
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.revenue}</b><span className="text-neutral-500">إجمالي المبيعات</span></p>
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.joined}</b><span className="text-neutral-500">تاريخ الانضمام</span></p>
            </div>
            <p className="mt-4 text-[12px] text-neutral-400">كتالوج المتجر الكامل غير متاح في النسخة التجريبية.</p>
          </div>
        </div>
      )}
      {approve && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setApprove(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[18px] font-extrabold text-[#0B3B36]">توثيق المستندات</h3>
            <p className="mt-2 text-[13.5px] text-neutral-500">تأكيد توثيق مستندات "{approve.name}" ومنحه شارة المورد الموثّق؟</p>
            <div className="mt-5 flex gap-3"><button onClick={() => { toggleVerified(approve); setApprove(null); }} className="flex-1 h-11 rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold">تأكيد التوثيق</button><button onClick={() => setApprove(null)} className="h-11 px-5 rounded-xl border border-black/10 text-[13.5px] font-bold text-[#0B3B36]">إلغاء</button></div>
          </div>
        </div>
      )}
      {del && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setDel(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[18px] font-extrabold text-[#0B3B36]">حذف المورد</h3>
            <p className="mt-2 text-[13.5px] text-neutral-500">هل أنت متأكد من حذف "{del.name}"؟ لا يمكن التراجع عن هذا الإجراء.</p>
            <div className="mt-5 flex gap-3"><button onClick={() => { setProviders((prev) => prev.filter((x) => x.name !== del.name)); setDel(null); toast("تم حذف المورد"); }} className="flex-1 h-11 rounded-xl bg-red-500 text-white text-[13.5px] font-bold">تأكيد الحذف</button><button onClick={() => setDel(null)} className="h-11 px-5 rounded-xl border border-black/10 text-[13.5px] font-bold text-[#0B3B36]">إلغاء</button></div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
