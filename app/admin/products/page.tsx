"use client";
import { useState } from "react";
import AdminShell from "@/components/AdminShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";

const KPIS = [
  { icon: "box", label: "إجمالي العناصر", value: "١,٤٣٢ عنصر" },
  { icon: "badge", label: "منشور حاليا", value: "١,٢٨٠ منشور" },
  { icon: "edit", label: "مسودات", value: "١٥٢ عنصر" },
];
type It = { icon: string; name: string; id: string; cat: string; provider: string; price: string; pub: boolean };
const SEED: It[] = [
  { icon: "medkit", name: "سماعة طبية ليتمان كلاسيك III", id: "PRD-4521", cat: "أجهزة طبية", provider: "شركة النصر الطبية", price: "٤,٥٠٠ ج.م", pub: true },
  { icon: "grad", name: "دورة الإنعاش القلبي الرئوي (BLS)", id: "CRS-9820", cat: "تدريب طبي", provider: "د. خالد محمود", price: "١,٢٠٠ ج.م", pub: false },
  { icon: "shieldCheck", name: "علبة كمامات جراحية (٥٠ قطعة)", id: "PRD-1102", cat: "مستلزمات وقاية", provider: "ميديكال إكسبريس", price: "١٥٠ ج.م", pub: true },
  { icon: "medkit", name: "جهاز قياس ضغط أومرون", id: "PRD-3380", cat: "أجهزة طبية", provider: "شركة النصر الطبية", price: "١,٨٥٠ ج.م", pub: true },
  { icon: "grad", name: "دورة الإسعافات الأولية المتقدمة", id: "CRS-7741", cat: "تدريب طبي", provider: "د. سارة أحمد", price: "٩٥٠ ج.م", pub: false },
  { icon: "shieldCheck", name: "قفازات نيتريل (١٠٠ قطعة)", id: "PRD-2210", cat: "مستلزمات وقاية", provider: "ميديكال إكسبريس", price: "٢٨٠ ج.م", pub: true },
  { icon: "medkit", name: "مقياس أكسجين النبض", id: "PRD-9015", cat: "أجهزة طبية", provider: "الهدى للمستلزمات", price: "٦٢٠ ج.م", pub: false },
  { icon: "grad", name: "دورة رعاية كبار السن", id: "CRS-5518", cat: "تدريب طبي", provider: "د. محمد السيد", price: "١,٥٠٠ ج.م", pub: true },
];
const TABS = ["الكل", "المنشورة", "المسودات"];
const AR = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
const PER_PAGE = 3;

export default function AdminProducts() {
  const [items, setItems] = useState(SEED);
  const [tab, setTab] = useState("الكل");
  const [page, setPage] = useState(0);
  const [view, setView] = useState<It | null>(null);
  const [edit, setEdit] = useState<It | null>(null);
  const [del, setDel] = useState<It | null>(null);
  const [adv, setAdv] = useState(false);
  const [catF, setCatF] = useState("الكل");
  const [provF, setProvF] = useState("الكل");
  const [form, setForm] = useState({ name: "", price: "", provider: "" });

  const cats = ["الكل", ...Array.from(new Set(items.map((i) => i.cat)))];
  const provs = ["الكل", ...Array.from(new Set(items.map((i) => i.provider)))];
  const filtered = items.filter((it) => (tab === "الكل" || (tab === "المنشورة" ? it.pub : !it.pub)) && (catF === "الكل" || it.cat === catF) && (provF === "الكل" || it.provider === provF));
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const cur = Math.min(page, pages - 1);
  const rows = filtered.slice(cur * PER_PAGE, cur * PER_PAGE + PER_PAGE);

  const openEdit = (it: It) => { setForm({ name: it.name, price: it.price, provider: it.provider }); setEdit(it); };
  const saveEdit = () => {
    setItems((prev) => prev.map((x) => (x.id === edit!.id ? { ...x, name: form.name || x.name, price: form.price || x.price, provider: form.provider || x.provider } : x)));
    setEdit(null);
    toast("تم حفظ بيانات العنصر");
  };
  const confirmDel = () => {
    setItems((prev) => prev.filter((x) => x.id !== del!.id));
    setDel(null);
    toast("تم حذف العنصر");
  };

  return (
    <AdminShell active="/admin/products">
      <div className="flex items-start justify-between gap-4">
        <span className="rounded-xl border border-black/10 p-2 inline-flex gap-1 text-neutral-500"><Icon name="grid" className="w-5 h-5 cursor-pointer hover:text-[#0B3B36]" /><Icon name="filter" className="w-5 h-5 cursor-pointer hover:text-[#0B3B36]" /></span>
        <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">إدارة المنتجات والدورات</h1><p className="mt-1 text-neutral-500 text-[13.5px]">تحكم في محتوى المتجر والدورات الطبية المتاحة على المنصة.</p></div>
      </div>
      <div className="mt-6 grid sm:grid-cols-3 gap-5">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center"><Icon name={k.icon} className="w-5.5 h-5.5" /></span>
            <div><p className="text-[12.5px] text-neutral-500">{k.label}</p><p className="text-[22px] font-extrabold text-[#0B3B36]">{k.value}</p></div>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-black/5">
          <button onClick={() => setAdv((v) => !v)} className="h-10 px-4 rounded-xl border border-black/10 text-[13px] font-bold text-[#0B3B36] inline-flex items-center gap-1.5"><Icon name="filter" className="w-4 h-4" />تصفية متقدمة</button>
          <div className="flex items-center gap-2 text-[13px]">
            <b className="text-[#0B3B36] text-[15px] ml-2">قائمة العناصر</b>
            {TABS.map((t) => (
              <button key={t} onClick={() => { setTab(t); setPage(0); }} className={tab === t ? "rounded-lg bg-[#0B3B36] text-white px-3 py-1.5 font-bold" : "rounded-lg px-3 py-1.5 text-neutral-500 cursor-pointer hover:bg-neutral-50"}>{t}</button>
            ))}
          </div>
        </div>
        {adv && (
          <div className="p-4 border-b border-black/5 bg-[#F5FAF7] flex flex-wrap items-center gap-3 text-[13px]">
            <label className="flex items-center gap-2 font-semibold text-[#0B3B36]">التصنيف
              <select value={catF} onChange={(e) => { setCatF(e.target.value); setPage(0); }} className="h-10 rounded-xl border border-black/10 bg-white px-3">{cats.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className="flex items-center gap-2 font-semibold text-[#0B3B36]">المزود
              <select value={provF} onChange={(e) => { setProvF(e.target.value); setPage(0); }} className="h-10 rounded-xl border border-black/10 bg-white px-3">{provs.map((c) => <option key={c}>{c}</option>)}</select></label>
            <button onClick={() => { setCatF("الكل"); setProvF("الكل"); setPage(0); }} className="h-10 px-4 rounded-xl border border-black/10 bg-white font-bold text-[#0B3B36]">إعادة ضبط</button>
          </div>
        )}
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[820px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">العنصر</th><th className="p-4 text-right font-semibold">التصنيف</th><th className="p-4 text-right font-semibold">المزود / المحاضر</th><th className="p-4 text-right font-semibold">السعر</th><th className="p-4 text-right font-semibold">الحالة</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{rows.map((it) => (
            <tr key={it.id} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><span className="w-10 h-10 rounded-lg bg-[#D9EDDF] inline-flex items-center justify-center text-[#0B3B36]"><Icon name={it.icon} className="w-5 h-5" /></span><span><b className="block text-[#0B3B36]">{it.name}</b><span className="text-[11px] text-neutral-400" dir="ltr">ID: {it.id}</span></span></span></td>
              <td className="p-4 text-neutral-600">{it.cat}</td><td className="p-4 text-neutral-600">{it.provider}</td>
              <td className="p-4 font-bold text-[#0B3B36]">{it.price}</td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${it.pub ? "bg-[#D9EDDF] text-[#0B3B36]" : "bg-neutral-100 text-neutral-500"}`}>{it.pub ? "منشور" : "مسودة"}</span></td>
              <td className="p-4"><span className="flex gap-3"><button onClick={() => openEdit(it)}><Icon name="edit" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /></button><button onClick={() => setView(it)}><Icon name="eye" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /></button><button onClick={() => setDel(it)}><Icon name="trash" className="w-4.5 h-4.5 text-red-400 cursor-pointer hover:text-red-600" /></button></span></td>
            </tr>))}
            {rows.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-neutral-400">لا توجد عناصر في هذه القائمة</td></tr>}
          </tbody></table></div>
        <div className="p-4 flex items-center justify-between border-t border-black/5">
          <div className="flex gap-2 items-center">
            <button disabled={cur === pages - 1} onClick={() => setPage(cur + 1)} className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer disabled:opacity-30">&rsaquo;</button>
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} onClick={() => setPage(i)} className={i === cur ? "w-9 h-9 rounded-lg bg-[#0B3B36] text-white font-bold inline-flex items-center justify-center" : "w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer"}>{AR[i]}</button>
            ))}
            <button disabled={cur === 0} onClick={() => setPage(cur - 1)} className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer disabled:opacity-30">&lsaquo;</button>
          </div>
          <span className="text-[12.5px] text-neutral-500">عرض {AR[rows.length - 1] ?? "٠"} من أصل {filtered.length === 8 ? "٨" : AR[filtered.length - 1] ?? "٠"} عناصر</span>
        </div>
      </div>

      {view && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setView(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between"><button onClick={() => setView(null)} className="text-neutral-400 hover:text-[#0B3B36]"><Icon name="x" className="w-5 h-5" /></button><h3 className="text-[18px] font-extrabold text-[#0B3B36]">{view.name}</h3></div>
            <div className="mt-4 space-y-2.5 text-[13.5px]">
              <p className="flex justify-between"><b className="text-[#0B3B36]" dir="ltr">{view.id}</b><span className="text-neutral-500">المعرف</span></p>
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.cat}</b><span className="text-neutral-500">التصنيف</span></p>
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.provider}</b><span className="text-neutral-500">المزود / المحاضر</span></p>
              <p className="flex justify-between"><b className="text-[#0B3B36]">{view.price}</b><span className="text-neutral-500">السعر</span></p>
              <p className="flex justify-between"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${view.pub ? "bg-[#D9EDDF] text-[#0B3B36]" : "bg-neutral-100 text-neutral-500"}`}>{view.pub ? "منشور" : "مسودة"}</span><span className="text-neutral-500">الحالة</span></p>
            </div>
          </div>
        </div>
      )}
      {edit && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setEdit(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[18px] font-extrabold text-[#0B3B36]">تعديل العنصر</h3>
            <label className="block mt-4 text-[12.5px] text-neutral-500">الاسم<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" /></label>
            <label className="block mt-3 text-[12.5px] text-neutral-500">السعر<input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" /></label>
            <label className="block mt-3 text-[12.5px] text-neutral-500">المزود / المحاضر<input value={form.provider} onChange={(e) => setForm({ ...form, provider: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" /></label>
            <div className="mt-5 flex gap-3"><button onClick={saveEdit} className="flex-1 h-11 rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold">حفظ التعديلات</button><button onClick={() => setEdit(null)} className="h-11 px-5 rounded-xl border border-black/10 text-[13.5px] font-bold text-[#0B3B36]">إلغاء</button></div>
          </div>
        </div>
      )}
      {del && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setDel(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[18px] font-extrabold text-[#0B3B36]">حذف العنصر</h3>
            <p className="mt-2 text-[13.5px] text-neutral-500">هل أنت متأكد من حذف "{del.name}"؟ لا يمكن التراجع عن هذا الإجراء.</p>
            <div className="mt-5 flex gap-3"><button onClick={confirmDel} className="flex-1 h-11 rounded-xl bg-red-500 text-white text-[13.5px] font-bold">تأكيد الحذف</button><button onClick={() => setDel(null)} className="h-11 px-5 rounded-xl border border-black/10 text-[13.5px] font-bold text-[#0B3B36]">إلغاء</button></div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
