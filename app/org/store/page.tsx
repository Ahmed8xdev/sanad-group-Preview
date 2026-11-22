"use client";
import { useState } from "react";
import OrgShell from "@/components/OrgShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";
import { A68, A69, A71, A72 } from "@/lib/assets";

type R = { name: string; id: string; img: string; cat: string; catTone: string; price: string; stock: string; dot: string; seller: string };
const SEED: R[] = [
  { name: "سماعة طبية ديجيتال", id: "SN-88291", img: A68, cat: "أجهزة طبية", catTone: "bg-blue-50 text-blue-600", price: "٤٥٠ ج.م", stock: "متوفر (٢٤)", dot: "bg-[#7FC8A9]", seller: "شركة النيل" },
  { name: "طقم أدوات فحص الأسنان", id: "SN-44120", img: A71, cat: "طب الأسنان", catTone: "bg-purple-50 text-purple-600", price: "١,٢٠٠ ج.م", stock: "منخفض (٥)", dot: "bg-[#F5B301]", seller: "ميديكال إيجيبت" },
  { name: "كمامات طبية فاخرة", id: "SN-88102", img: A69, cat: "مستهلكات", catTone: "bg-[#D9EDDF] text-[#0B3B36]", price: "٨٥ ج.م", stock: "متوفر (١٥٠+)", dot: "bg-[#7FC8A9]", seller: "سند جروب" },
  { name: "أنابيب اختبار مخبرات", id: "SN-33004", img: A72, cat: "مخبرات", catTone: "bg-amber-50 text-amber-600", price: "٣٢٠ ج.م", stock: "نفذ (٠)", dot: "bg-red-500", seller: "ميديكال إيجيبت" },
  { name: "جهاز قياس ضغط رقمي", id: "SN-77410", img: A68, cat: "أجهزة طبية", catTone: "bg-blue-50 text-blue-600", price: "٨٩٠ ج.م", stock: "متوفر (٤٠)", dot: "bg-[#7FC8A9]", seller: "شركة النيل" },
  { name: "قفازات فحص طبية", id: "SN-55230", img: A69, cat: "مستهلكات", catTone: "bg-[#D9EDDF] text-[#0B3B36]", price: "١٢٠ ج.م", stock: "متوفر (٣٠٠+)", dot: "bg-[#7FC8A9]", seller: "سند جروب" },
  { name: "مرآة فحص أسنان مزدوجة", id: "SN-66881", img: A71, cat: "طب الأسنان", catTone: "bg-purple-50 text-purple-600", price: "٢٤٠ ج.م", stock: "منخفض (٧)", dot: "bg-[#F5B301]", seller: "شركة النيل" },
  { name: "حاضنة عينات معملية", id: "SN-90215", img: A72, cat: "مخبرات", catTone: "bg-amber-50 text-amber-600", price: "٢,١٠٠ ج.م", stock: "متوفر (١٢)", dot: "bg-[#7FC8A9]", seller: "ميديكال إيجيبت" },
  { name: "مقياس أكسجين نبضي", id: "SN-31002", img: A68, cat: "أجهزة طبية", catTone: "bg-blue-50 text-blue-600", price: "٣٥٠ ج.م", stock: "نفذ (٠)", dot: "bg-red-500", seller: "سند جروب" },
];
const KPIS = [
  { icon: "box", label: "إجمالي المنتجات", value: "١٤٨" },
  { icon: "grid", label: "التصنيفات", value: "١٢" },
  { icon: "warn", label: "نواقص المخزون", value: "٧" },
  { icon: "wallet2", label: "قيمة المخزون", value: "٨٤,٠٠٠ ج.م" },
];
const CATS = ["الكل", "أجهزة طبية", "طب الأسنان", "مستهلكات", "مخبرات"];
const SELLERS = ["كل البائعين", "شركة النيل", "ميديكال إيجيبت", "سند جروب"];
const AR = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
const PER_PAGE = 4;

export default function OrgStore() {
  const [rows, setRows] = useState(SEED);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("الكل");
  const [seller, setSeller] = useState("كل البائعين");
  const [page, setPage] = useState(0);
  const [edit, setEdit] = useState<R | null>(null);
  const [del, setDel] = useState<R | null>(null);
  const [form, setForm] = useState({ name: "", price: "", stock: "" });

  const filtered = rows.filter((r) =>
    (cat === "الكل" || r.cat === cat) &&
    (seller === "كل البائعين" || r.seller === seller) &&
    (q.trim() === "" || r.name.includes(q.trim()) || r.id.includes(q.trim()))
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const cur = Math.min(page, pages - 1);
  const shown = filtered.slice(cur * PER_PAGE, cur * PER_PAGE + PER_PAGE);

  const openEdit = (r: R) => { setForm({ name: r.name, price: r.price, stock: r.stock }); setEdit(r); };
  const saveEdit = () => {
    setRows((prev) => prev.map((x) => (x.id === edit!.id ? { ...x, name: form.name || x.name, price: form.price || x.price, stock: form.stock || x.stock } : x)));
    setEdit(null);
    toast("تم حفظ بيانات المنتج");
  };
  const confirmDel = () => {
    setRows((prev) => prev.filter((x) => x.id !== del!.id));
    setDel(null);
    toast("تم حذف المنتج");
  };

  return (
    <OrgShell active="إدارة المتجر">
      <div className="flex items-start justify-between gap-4">
        <button onClick={() => toast("إضافة المنتجات غير متاحة في النسخة التجريبية")} className="rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold px-5 h-11 inline-flex items-center gap-2"><Icon name="plus" className="w-4.5 h-4.5" />إضافة منتج جديد</button>
        <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">إدارة المتجر والمنتجات</h1><p className="mt-1 text-neutral-500 text-[13.5px]">إدارة كافة المنتجات الطبية والمستلزمات في سوق سند</p></div>
      </div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm p-4 grid sm:grid-cols-[1fr_170px_170px_auto] gap-3 items-end">
        <label className="block"><span className="text-[12px] text-neutral-500">البحث عن منتج</span><div className="relative mt-1"><input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} className="h-11 w-full rounded-xl bg-[#F5FAF7] px-4 pr-10 text-sm outline-none" placeholder="اسم المنتج أو الباركود..." /><Icon name="search" className="w-4.5 h-4.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" /></div></label>
        <label className="block"><span className="text-[12px] text-neutral-500">التصنيف</span><select value={cat} onChange={(e) => { setCat(e.target.value); setPage(0); }} className="mt-1 h-11 w-full rounded-xl border border-black/10 px-3 text-sm bg-white">{CATS.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="block"><span className="text-[12px] text-neutral-500">البائع</span><select value={seller} onChange={(e) => { setSeller(e.target.value); setPage(0); }} className="mt-1 h-11 w-full rounded-xl border border-black/10 px-3 text-sm bg-white">{SELLERS.map((s) => <option key={s}>{s}</option>)}</select></label>
        <button onClick={() => toast("الفلاتر المتقدمة غير متاحة في النسخة التجريبية")} className="h-11 px-4 rounded-xl border border-black/10 text-[13px] font-bold text-[#0B3B36] inline-flex items-center gap-1.5"><Icon name="filter" className="w-4 h-4" />فلاتر متقدمة</button>
      </div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[900px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">صورة المنتج</th><th className="p-4 text-right font-semibold">اسم المنتج</th><th className="p-4 text-right font-semibold">التصنيف</th><th className="p-4 text-right font-semibold">السعر</th><th className="p-4 text-right font-semibold">المخزون</th><th className="p-4 text-right font-semibold">البائع</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{shown.map((r) => (
            <tr key={r.id} className="border-t border-black/5">
              <td className="p-4"><img src={r.img} alt="" className="w-12 h-12 rounded-xl object-cover" /></td>
              <td className="p-4"><b className="block text-[#0B3B36]">{r.name}</b><span className="text-[11px] text-neutral-400" dir="ltr">ID: {r.id}</span></td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${r.catTone}`}>{r.cat}</span></td>
              <td className="p-4 font-bold text-[#0B3B36]">{r.price}</td>
              <td className="p-4"><span className="flex items-center gap-2 text-neutral-600"><span className={`w-2 h-2 rounded-full ${r.dot}`} />{r.stock}</span></td>
              <td className="p-4 text-neutral-600">{r.seller}</td>
              <td className="p-4"><span className="flex gap-3"><button onClick={() => openEdit(r)}><Icon name="edit" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /></button><button onClick={() => setDel(r)}><Icon name="trash" className="w-4.5 h-4.5 text-red-400 cursor-pointer hover:text-red-600" /></button></span></td>
            </tr>))}
            {shown.length === 0 && <tr><td colSpan={7} className="p-8 text-center text-neutral-400">لا توجد منتجات مطابقة للبحث</td></tr>}
          </tbody></table></div>
        <div className="p-4 flex items-center justify-between border-t border-black/5">
          <div className="flex gap-2 items-center">
            <button disabled={cur === pages - 1} onClick={() => setPage(cur + 1)} className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer disabled:opacity-30">&rsaquo;</button>
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} onClick={() => setPage(i)} className={i === cur ? "w-9 h-9 rounded-lg bg-[#0B3B36] text-white font-bold inline-flex items-center justify-center" : "w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer"}>{AR[i]}</button>
            ))}
            <button disabled={cur === 0} onClick={() => setPage(cur - 1)} className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer disabled:opacity-30">&lsaquo;</button>
          </div>
          <span className="text-[12.5px] text-neutral-500">عرض {AR[shown.length - 1] ?? "٠"} من أصل {filtered.length === 9 ? "٩" : AR[filtered.length - 1] ?? "٠"} منتجات</span>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 xl:grid-cols-4 gap-5">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-xl bg-[#F5FAF7] inline-flex items-center justify-center"><Icon name={k.icon} className="w-5.5 h-5.5 text-[#0B3B36]" /></span>
            <div><p className="text-[12.5px] text-neutral-500">{k.label}</p><p className="text-[22px] font-extrabold text-[#0B3B36]">{k.value}</p></div>
          </div>
        ))}
      </div>

      {edit && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setEdit(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[18px] font-extrabold text-[#0B3B36]">تعديل المنتج</h3>
            <label className="block mt-4 text-[12.5px] text-neutral-500">اسم المنتج<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" /></label>
            <label className="block mt-3 text-[12.5px] text-neutral-500">السعر<input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" /></label>
            <label className="block mt-3 text-[12.5px] text-neutral-500">المخزون<input value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" /></label>
            <div className="mt-5 flex gap-3"><button onClick={saveEdit} className="flex-1 h-11 rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold">حفظ التعديلات</button><button onClick={() => setEdit(null)} className="h-11 px-5 rounded-xl border border-black/10 text-[13.5px] font-bold text-[#0B3B36]">إلغاء</button></div>
          </div>
        </div>
      )}
      {del && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setDel(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[18px] font-extrabold text-[#0B3B36]">حذف المنتج</h3>
            <p className="mt-2 text-[13.5px] text-neutral-500">هل أنت متأكد من حذف "{del.name}"؟ لا يمكن التراجع عن هذا الإجراء.</p>
            <div className="mt-5 flex gap-3"><button onClick={confirmDel} className="flex-1 h-11 rounded-xl bg-red-500 text-white text-[13.5px] font-bold">تأكيد الحذف</button><button onClick={() => setDel(null)} className="h-11 px-5 rounded-xl border border-black/10 text-[13.5px] font-bold text-[#0B3B36]">إلغاء</button></div>
          </div>
        </div>
      )}
    </OrgShell>
  );
}
