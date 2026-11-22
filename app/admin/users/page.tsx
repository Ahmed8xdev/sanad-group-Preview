"use client";
import { useState } from "react";
import AdminShell from "@/components/AdminShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";
import { A61, A62, A63, A64, A65, A66 } from "@/lib/assets";

type U = { name: string; id: string; img: string; phone: string; email: string; joined: string; active: boolean };
const SEED: U[] = [
  { name: "محمود إبراهيم", id: "#44321", img: A63, phone: "٠١٢٣٤٥٦٧٨٩٠", email: "m.ibrahim@sanad.eg", joined: "١٥ أكتوبر ٢٠٢٣", active: true },
  { name: "سارة المنصوري", id: "#44322", img: A64, phone: "٠١٥٥٩٩٨٨٤٤٠", email: "sara.m@sanad.eg", joined: "١٢ أكتوبر ٢٠٢٣", active: false },
  { name: "ياسين جمال", id: "#44323", img: A61, phone: "٠١٠٠٢٢٣٣٤٤٥", email: "yassin.g@sanad.eg", joined: "١٠ أكتوبر ٢٠٢٣", active: true },
  { name: "ليلى أحمد", id: "#44324", img: A66, phone: "٠١٥٥١١٢٢٣٣٤", email: "layla.a@sanad.eg", joined: "٠٨ أكتوبر ٢٠٢٣", active: true },
  { name: "عمر الشريف", id: "#44325", img: A62, phone: "٠١٢٢٣٤٤٥٥٦٦", email: "omar.s@sanad.eg", joined: "٠٥ أكتوبر ٢٠٢٣", active: true },
  { name: "منى حسن", id: "#44326", img: A65, phone: "٠١١١٢٢٣٣٤٤٥", email: "mona.h@sanad.eg", joined: "٠١ أكتوبر ٢٠٢٣", active: false },
  { name: "كريم فؤاد", id: "#44327", img: A61, phone: "٠١٠٩٩٨٨٧٧٦", email: "karim.f@sanad.eg", joined: "٢٨ سبتمبر ٢٠٢٣", active: true },
  { name: "هدى سالم", id: "#44328", img: A64, phone: "٠١٥٥٤٤٣٣٢٢١", email: "hoda.s@sanad.eg", joined: "٢٥ سبتمبر ٢٠٢٣", active: true },
  { name: "طارق النجار", id: "#44329", img: A63, phone: "٠١٢٧٧٦٦٥٥٤", email: "tarek.n@sanad.eg", joined: "٢٠ سبتمبر ٢٠٢٣", active: false },
  { name: "نور الهدى", id: "#44330", img: A66, phone: "٠١١٩٩٨٨٧٧٦٦", email: "nour.h@sanad.eg", joined: "١٥ سبتمبر ٢٠٢٣", active: true },
];
const STATS = [
  { icon: "user", label: "المستخدمون النشطون", value: "٩٧٤", tone: "text-[#7FC8A9]" },
  { icon: "user", label: "الحسابات المعطلة", value: "٢٦٦", tone: "text-red-400" },
  { icon: "badge", label: "طلبات تسجيل جديدة", value: "١٨", tone: "text-blue-400" },
];
const AR = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩", "١٠"];
const PER_PAGE = 4;
const FILTERS = ["الكل", "نشط", "غير نشط"];

export default function AdminUsers() {
  const [users, setUsers] = useState(SEED);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("الكل");
  const [page, setPage] = useState(0);
  const [edit, setEdit] = useState<U | null>(null);
  const [del, setDel] = useState<U | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  const filtered = users.filter((u) =>
    (filter === "الكل" || (filter === "نشط") === u.active) &&
    (q.trim() === "" || u.name.includes(q.trim()) || u.email.includes(q.trim()) || u.phone.includes(q.trim()) || u.id.includes(q.trim()))
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const cur = Math.min(page, pages - 1);
  const rows = filtered.slice(cur * PER_PAGE, cur * PER_PAGE + PER_PAGE);

  const openEdit = (u: U) => { setForm({ name: u.name, phone: u.phone, email: u.email }); setEdit(u); };
  const saveEdit = () => {
    setUsers((prev) => prev.map((x) => (x.id === edit!.id ? { ...x, name: form.name || x.name, phone: form.phone || x.phone, email: form.email || x.email } : x)));
    setEdit(null);
    toast("تم حفظ بيانات المستخدم");
  };
  const confirmDel = () => {
    setUsers((prev) => prev.filter((x) => x.id !== del!.id));
    setDel(null);
    toast("تم حذف المستخدم");
  };
  const cycleFilter = () => {
    const next = FILTERS[(FILTERS.indexOf(filter) + 1) % FILTERS.length];
    setFilter(next);
    setPage(0);
  };

  return (
    <AdminShell active="/admin/users">
      <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-56"><input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} className="h-11 w-full rounded-xl bg-[#F5FAF7] px-4 pr-10 text-sm outline-none" placeholder="بحث باسم المستخدم، البريد، أو رقم الهاتف..." /><Icon name="search" className="w-4.5 h-4.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" /></div>
        <button onClick={cycleFilter} className={`h-11 px-4 rounded-xl border text-[13px] font-bold inline-flex items-center gap-1.5 ${filter === "الكل" ? "border-black/10 text-[#0B3B36]" : "border-[#0B3B36] bg-[#0B3B36] text-white"}`}><Icon name="filter" className="w-4 h-4" />تصفية{filter !== "الكل" && `: ${filter}`}</button>
        <span className="text-[13px] text-neutral-500">ترتيب حسب: <b className="text-[#0B3B36]">الأحدث انضماماً</b></span>
      </div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[860px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 rounded-tr-2xl text-right font-semibold">اسم المستخدم</th><th className="p-4 text-right font-semibold">رقم الهاتف</th><th className="p-4 text-right font-semibold">البريد الإلكتروني</th><th className="p-4 text-right font-semibold">تاريخ الانضمام</th><th className="p-4 text-right font-semibold">الحالة</th><th className="p-4 rounded-tl-2xl text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{rows.map((u) => (
            <tr key={u.id} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><img src={u.img} alt="" className="w-10 h-10 rounded-full object-cover" /><span><b className="block text-[#0B3B36]">{u.name}</b><span className="text-[11px] text-neutral-400" dir="ltr">ID: {u.id}</span></span></span></td>
              <td className="p-4 text-neutral-600">{u.phone}</td>
              <td className="p-4 text-neutral-600" dir="ltr">{u.email}</td>
              <td className="p-4 text-neutral-600">{u.joined}</td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${u.active ? "bg-[#D9EDDF] text-[#0B3B36]" : "bg-red-50 text-red-500"}`}>{u.active ? "نشط" : "غير نشط"}</span></td>
              <td className="p-4"><span className="flex gap-3"><button onClick={() => openEdit(u)}><Icon name="edit" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /></button><button onClick={() => setDel(u)}><Icon name="trash" className="w-4.5 h-4.5 text-red-400 cursor-pointer hover:text-red-600" /></button></span></td>
            </tr>))}
            {rows.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-neutral-400">لا توجد نتائج مطابقة للبحث</td></tr>}
          </tbody></table></div>
        <div className="p-4 flex items-center justify-between border-t border-black/5">
          <div className="flex gap-2 items-center">
            <button disabled={cur === pages - 1} onClick={() => setPage(cur + 1)} className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer disabled:opacity-30">&rsaquo;</button>
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} onClick={() => setPage(i)} className={i === cur ? "w-9 h-9 rounded-lg bg-[#0B3B36] text-white font-bold inline-flex items-center justify-center" : "w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer"}>{AR[i]}</button>
            ))}
            <button disabled={cur === 0} onClick={() => setPage(cur - 1)} className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer disabled:opacity-30">&lsaquo;</button>
          </div>
          <span className="text-[12.5px] text-neutral-500">عرض {AR[rows.length - 1] ?? "٠"} من إجمالي {filtered.length === 10 ? "١٠" : AR[filtered.length - 1] ?? "٠"} مستخدم</span>
        </div>
      </div>
      <div className="mt-6 grid sm:grid-cols-3 gap-5">
        {STATS.map((s) => (
          <div key={s.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-xl bg-[#F5FAF7] inline-flex items-center justify-center"><Icon name={s.icon} className={`w-5.5 h-5.5 ${s.tone}`} /></span>
            <div><p className="text-[12.5px] text-neutral-500">{s.label}</p><p className="text-[22px] font-extrabold text-[#0B3B36]">{s.value}</p></div>
          </div>
        ))}
      </div>

      {edit && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setEdit(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[18px] font-extrabold text-[#0B3B36]">تعديل بيانات المستخدم</h3>
            <label className="block mt-4 text-[12.5px] text-neutral-500">الاسم<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" /></label>
            <label className="block mt-3 text-[12.5px] text-neutral-500">رقم الهاتف<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" /></label>
            <label className="block mt-3 text-[12.5px] text-neutral-500">البريد الإلكتروني<input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" dir="ltr" /></label>
            <div className="mt-5 flex gap-3"><button onClick={saveEdit} className="flex-1 h-11 rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold">حفظ التعديلات</button><button onClick={() => setEdit(null)} className="h-11 px-5 rounded-xl border border-black/10 text-[13.5px] font-bold text-[#0B3B36]">إلغاء</button></div>
          </div>
        </div>
      )}
      {del && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setDel(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-right" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[18px] font-extrabold text-[#0B3B36]">حذف المستخدم</h3>
            <p className="mt-2 text-[13.5px] text-neutral-500">هل أنت متأكد من حذف "{del.name}"؟ لا يمكن التراجع عن هذا الإجراء.</p>
            <div className="mt-5 flex gap-3"><button onClick={confirmDel} className="flex-1 h-11 rounded-xl bg-red-500 text-white text-[13.5px] font-bold">تأكيد الحذف</button><button onClick={() => setDel(null)} className="h-11 px-5 rounded-xl border border-black/10 text-[13.5px] font-bold text-[#0B3B36]">إلغاء</button></div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
