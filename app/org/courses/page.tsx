"use client";
import { useState } from "react";
import OrgShell from "@/components/OrgShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";
import { A46, A52, A53 } from "@/lib/assets";

type Course = { img: string; name: string; cat: string; teacher: string; students: number; studentsAr: string; price: string; pub: boolean };
const IMGS = [A52, A46, A53];
const SEED: Course[] = [
  { img: A52, name: "أساسيات الإسعافات المتقدمة", cat: "طب طوارئ", teacher: "د. محمد علي", students: 342, studentsAr: "٣٤٢ طالب", price: "٤٥٠ ج.م", pub: true },
  { img: A46, name: "استخدام الأجهزة الطبية الحديثة", cat: "تقنيات طبية", teacher: "أ. سارة أحمد", students: 128, studentsAr: "١٢٨ طالب", price: "٨٥٠ ج.م", pub: false },
  { img: A53, name: "إدارة المجمعات الطبية", cat: "إدارة", teacher: "د. ياسر جلال", students: 64, studentsAr: "٦٤ طالب", price: "١,٢٠٠ ج.م", pub: true },
  { img: A52, name: "التشريح البشري للممارسين", cat: "علوم أساسية", teacher: "د. هبة مصطفى", students: 219, studentsAr: "٢١٩ طالب", price: "٦٥٠ ج.م", pub: true },
  { img: A46, name: "مهارات التواصل مع المرضى", cat: "إدارة", teacher: "د. أحمد سمير", students: 95, studentsAr: "٩٥ طالب", price: "٣٠٠ ج.م", pub: false },
  { img: A53, name: "قراءة الأشعة للمبتدئين", cat: "تقنيات طبية", teacher: "د. منى زكي", students: 187, studentsAr: "١٨٧ طالب", price: "٩٥٠ ج.م", pub: true },
  { img: A52, name: "العناية المركزة: المستوى الأول", cat: "طب طوارئ", teacher: "د. خالد فؤاد", students: 76, studentsAr: "٧٦ طالب", price: "١,١٠٠ ج.م", pub: true },
  { img: A46, name: "مكافحة العدوى في المنشآت", cat: "علوم أساسية", teacher: "أ. رانيا عادل", students: 143, studentsAr: "١٤٣ طالب", price: "٤٠٠ ج.م", pub: false },
];
const KPIS = [
  { label: "إجمالي الكورسات", value: "٨" },
  { label: "الطلاب المسجلين", value: "١,٢٥٤" },
  { label: "متوسط المبيعات", value: "٤,٥٠٠ ج.م" },
  { label: "المحاضرين", value: "٨" },
];
const AR = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
const PER_PAGE = 4;
const CATS = ["كل التصنيفات", "طب طوارئ", "تقنيات طبية", "إدارة", "علوم أساسية"];
const SORTS = ["ترتيب حسب: الأحدث", "ترتيب حسب: الأكثر طلاباً"];

export default function OrgCourses() {
  const [courses, setCourses] = useState(SEED);
  const [cat, setCat] = useState(CATS[0]);
  const [sort, setSort] = useState(SORTS[0]);
  const [page, setPage] = useState(0);
  const [edit, setEdit] = useState<Course | null>(null);
  const [del, setDel] = useState<Course | null>(null);
  const [add, setAdd] = useState(false);
  const [form, setForm] = useState({ name: "", teacher: "", price: "" });

  const filtered = courses
    .filter((c) => cat === CATS[0] || c.cat === cat)
    .sort((a, b) => (sort === SORTS[1] ? b.students - a.students : 0));
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const cur = Math.min(page, pages - 1);
  const rows = filtered.slice(cur * PER_PAGE, cur * PER_PAGE + PER_PAGE);

  const openEdit = (c: Course) => { setForm({ name: c.name, teacher: c.teacher, price: c.price }); setEdit(c); };
  const saveEdit = () => {
    setCourses((prev) => prev.map((x) => (x === edit ? { ...x, name: form.name || x.name, teacher: form.teacher || x.teacher, price: form.price || x.price } : x)));
    setEdit(null);
    toast("تم حفظ التعديلات");
  };
  const saveAdd = () => {
    if (!form.name.trim()) return;
    setCourses((prev) => [{ img: IMGS[prev.length % 3], name: form.name, cat: "علوم أساسية", teacher: form.teacher || "غير محدد", students: 0, studentsAr: "٠ طالب", price: form.price || "٠ ج.م", pub: false }, ...prev]);
    setAdd(false);
    setForm({ name: "", teacher: "", price: "" });
    setPage(0);
    toast("تمت إضافة الكورس كمسودة");
  };

  const field = (label: string, key: "name" | "teacher" | "price", ltr = false) => (
    <label className="block mt-3 text-[12.5px] text-neutral-500">{label}
      <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" dir={ltr ? "ltr" : undefined} />
    </label>
  );

  return (
    <OrgShell active="إدارة الكورسات">
      <div className="flex items-start justify-between gap-4">
        <button onClick={() => { setForm({ name: "", teacher: "", price: "" }); setAdd(true); }} className="rounded-xl bg-[#7FC8A9] text-[#0B3B36] text-[13.5px] font-extrabold px-5 h-11 inline-flex items-center gap-2"><Icon name="plus" className="w-4.5 h-4.5" />إضافة كورس جديد</button>
        <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">إدارة الكورسات التعليمية</h1><p className="mt-1 text-neutral-500 text-[13.5px]">إضافة وتعديل ومراقبة أداء الدورات التدريبية المتاحة.</p></div>
      </div>
      <div className="mt-6 grid grid-cols-2 xl:grid-cols-4 gap-5">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5 text-center">
            <p className="text-[12.5px] text-neutral-500">{k.label}</p>
            <p className="mt-1 text-[24px] font-extrabold text-[#0B3B36]">{k.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex gap-3">
        <select value={cat} onChange={(e) => { setCat(e.target.value); setPage(0); }} className="h-11 rounded-xl border border-black/10 px-4 text-sm bg-white min-w-44">{CATS.map((c) => <option key={c}>{c}</option>)}</select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-11 rounded-xl border border-black/10 px-4 text-sm bg-white min-w-44">{SORTS.map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      <div className="mt-4 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[820px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">الكورس</th><th className="p-4 text-right font-semibold">المحاضر</th><th className="p-4 text-right font-semibold">عدد الطلاب</th><th className="p-4 text-right font-semibold">السعر</th><th className="p-4 text-right font-semibold">الحالة</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.name} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><img src={r.img} alt="" className="w-12 h-12 rounded-xl object-cover" /><span><b className="block text-[#0B3B36]">{r.name}</b><span className="text-[11.5px] text-neutral-400">تصنيف: {r.cat}</span></span></span></td>
              <td className="p-4 text-neutral-600">{r.teacher}</td>
              <td className="p-4 text-neutral-600">{r.studentsAr}</td>
              <td className="p-4 font-bold text-[#0B3B36]">{r.price}</td>
              <td className="p-4"><span className="flex items-center gap-2">
                <button onClick={() => { setCourses((prev) => prev.map((x) => (x === r ? { ...x, pub: !x.pub } : x))); toast(r.pub ? "تم تحويل الكورس إلى مسودة" : "تم نشر الكورس"); }} aria-label="تبديل النشر" className={`w-9 h-5 rounded-full relative cursor-pointer ${r.pub ? "bg-[#7FC8A9]" : "bg-black/15"}`}><span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow ${r.pub ? "right-0.5" : "left-0.5"}`} /></button>
                <span className="text-[12.5px] font-bold text-[#0B3B36]">{r.pub ? "منشور" : "مسودة"}</span></span></td>
              <td className="p-4"><span className="flex gap-3">
                <button onClick={() => openEdit(r)} aria-label="تعديل"><Icon name="edit" className="w-4.5 h-4.5 text-neutral-400 hover:text-[#0B3B36]" /></button>
                <button onClick={() => setDel(r)} aria-label="حذف"><Icon name="trash" className="w-4.5 h-4.5 text-red-400 hover:text-red-600" /></button>
              </span></td>
            </tr>))}
            {rows.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-neutral-400">لا توجد كورسات مطابقة</td></tr>}
          </tbody></table></div>
        <div className="p-4 flex items-center justify-between border-t border-black/5">
          <div className="flex gap-2 items-center">
            <button onClick={() => setPage((v) => Math.min(pages - 1, v + 1))} className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500">&rsaquo;</button>
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} onClick={() => setPage(i)} className={`w-9 h-9 rounded-lg inline-flex items-center justify-center ${i === cur ? "bg-[#0B3B36] text-white font-bold" : "border border-black/10"}`}>{AR[i]}</button>
            ))}
            <button onClick={() => setPage((v) => Math.max(0, v - 1))} className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500">&lsaquo;</button>
          </div>
          <span className="text-[12.5px] text-neutral-500">عرض {AR[rows.length - 1] ?? "٠"} من أصل {AR[filtered.length - 1] ?? "٠"} كورس</span>
        </div>
      </div>
      <div className="mt-8 grid lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
          <h3 className="font-extrabold text-[#0B3B36] text-[16px]">تنبيهات النظام</h3>
          <div className="mt-4 space-y-3">
            <div className="rounded-xl bg-[#F5FAF7] p-4 flex gap-3"><Icon name="warn" className="w-5 h-5 text-amber-500 shrink-0" /><div><b className="block text-[13.5px] text-[#0B3B36]">مراجعة المحتوى مطلوبة</b><p className="text-[12px] text-neutral-500">كورس "طب الطوارئ" يحتاج لتحديث المحاضرة السادسة.</p></div></div>
            <div className="rounded-xl bg-[#F5FAF7] p-4 flex gap-3"><Icon name="info" className="w-5 h-5 text-blue-400 shrink-0" /><div><b className="block text-[13.5px] text-[#0B3B36]">تقرير شهري متاح</b><p className="text-[12px] text-neutral-500">تقرير أداء الكورسات لشهر نوفمبر جاهز للتحميل.</p></div></div>
          </div>
        </section>
        <section className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
          <h3 className="font-extrabold text-[#0B3B36] text-[16px]">طلبات التسجيل الأخيرة</h3>
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-3"><span className="w-10 h-10 rounded-full bg-[#D9EDDF] inline-flex items-center justify-center text-[#0B3B36]"><Icon name="user" className="w-5 h-5" /></span><div className="flex-1"><b className="block text-[13.5px] text-[#0B3B36]">أحمد محمود</b><span className="text-[12px] text-neutral-500">سجل في: أساسيات الإسعافات</span></div><span className="text-[12px] text-[#7FC8A9]">منذ ٥ دقائق</span></div>
            <div className="flex items-center gap-3"><span className="w-10 h-10 rounded-full bg-[#F5E8C8] inline-flex items-center justify-center text-[#0B3B36]"><Icon name="user" className="w-5 h-5" /></span><div className="flex-1"><b className="block text-[13.5px] text-[#0B3B36]">سارة يوسف</b><span className="text-[12px] text-neutral-500">سجلت في: إدارة المجمعات</span></div><span className="text-[12px] text-[#7FC8A9]">منذ ١٢ دقيقة</span></div>
          </div>
        </section>
      </div>

      {(edit || add) && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => { setEdit(null); setAdd(false); }}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md text-right" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between"><button onClick={() => { setEdit(null); setAdd(false); }} aria-label="إغلاق"><Icon name="x" className="w-5 h-5 text-neutral-400" /></button><h3 className="font-extrabold text-[#0B3B36] text-[17px]">{add ? "إضافة كورس جديد" : "تعديل الكورس"}</h3></div>
            {field("اسم الكورس", "name")}
            {field("المحاضر", "teacher")}
            {field("السعر", "price")}
            <button onClick={add ? saveAdd : saveEdit} className="mt-5 w-full rounded-xl bg-[#0B3B36] text-white font-bold py-3 text-[14px]">{add ? "إضافة الكورس" : "حفظ التعديلات"}</button>
          </div>
        </div>
      )}
      {del && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setDel(null)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm text-right" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-extrabold text-[#0B3B36] text-[17px]">حذف الكورس</h3>
            <p className="mt-2 text-[13.5px] text-neutral-500">هل أنت متأكد من حذف "{del.name}"؟ لا يمكن التراجع عن هذا الإجراء.</p>
            <div className="mt-5 flex gap-3">
              <button onClick={() => { setCourses((prev) => prev.filter((x) => x !== del)); setDel(null); toast("تم حذف الكورس"); }} className="flex-1 rounded-xl bg-red-500 text-white font-bold py-2.5 text-[13.5px]">تأكيد الحذف</button>
              <button onClick={() => setDel(null)} className="flex-1 rounded-xl border border-black/10 font-bold py-2.5 text-[13.5px] text-[#0B3B36]">إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </OrgShell>
  );
}
