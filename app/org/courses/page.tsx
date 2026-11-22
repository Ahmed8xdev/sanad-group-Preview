import OrgShell from "@/components/OrgShell";
import { Icon } from "@/components/Icon";
import { A46, A52, A53 } from "@/lib/assets";

const KPIS = [
  { label: "إجمالي الكورسات", value: "٢٤" },
  { label: "الطلاب المسجلين", value: "١,٨٥٠" },
  { label: "متوسط المبيعات", value: "٤,٥٠٠ ج.م" },
  { label: "المحاضرين", value: "١٢" },
];
const ROWS = [
  { img: A52, name: "أساسيات الإسعافات المتقدمة", cat: "تصنيف: طب طوارئ", teacher: "د. محمد علي", students: "٣٤٢ طالب", price: "٤٥٠ ج.م", pub: true },
  { img: A46, name: "استخدام الأجهزة الطبية الحديثة", cat: "تصنيف: تقنيات طبية", teacher: "أ. سارة أحمد", students: "١٢٨ طالب", price: "٨٥٠ ج.م", pub: false },
  { img: A53, name: "إدارة المجمعات الطبية", cat: "تصنيف: إدارة", teacher: "د. ياسر جلال", students: "٦٤ طالب", price: "١,٢٠٠ ج.م", pub: true },
];

export default function OrgCourses() {
  return (
    <OrgShell active="إدارة الكورسات">
      <div className="flex items-start justify-between gap-4">
        <button className="rounded-xl bg-[#7FC8A9] text-[#0B3B36] text-[13.5px] font-extrabold px-5 h-11 inline-flex items-center gap-2"><Icon name="plus" className="w-4.5 h-4.5" />إضافة كورس جديد</button>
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
        <select className="h-11 rounded-xl border border-black/10 px-4 text-sm bg-white min-w-44"><option>كل التصنيفات</option></select>
        <select className="h-11 rounded-xl border border-black/10 px-4 text-sm bg-white min-w-44"><option>ترتيب حسب: الأحدث</option></select>
      </div>
      <div className="mt-4 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[820px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">الكورس</th><th className="p-4 text-right font-semibold">المحاضر</th><th className="p-4 text-right font-semibold">عدد الطلاب</th><th className="p-4 text-right font-semibold">السعر</th><th className="p-4 text-right font-semibold">الحالة</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{ROWS.map((r) => (
            <tr key={r.name} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><img src={r.img} alt="" className="w-12 h-12 rounded-xl object-cover" /><span><b className="block text-[#0B3B36]">{r.name}</b><span className="text-[11.5px] text-neutral-400">{r.cat}</span></span></span></td>
              <td className="p-4 text-neutral-600">{r.teacher}</td>
              <td className="p-4 text-neutral-600">{r.students}</td>
              <td className="p-4 font-bold text-[#0B3B36]">{r.price}</td>
              <td className="p-4"><span className="flex items-center gap-2"><span className={`w-9 h-5 rounded-full relative cursor-pointer ${r.pub ? "bg-[#7FC8A9]" : "bg-black/15"}`}><span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow ${r.pub ? "right-0.5" : "left-0.5"}`} /></span><span className="text-[12.5px] font-bold text-[#0B3B36]">{r.pub ? "منشور" : "مسودة"}</span></span></td>
              <td className="p-4"><span className="flex gap-3"><Icon name="edit" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /><Icon name="trash" className="w-4.5 h-4.5 text-red-400 cursor-pointer hover:text-red-600" /></span></td>
            </tr>))}</tbody></table></div>
        <div className="p-4 flex items-center justify-between border-t border-black/5">
          <div className="flex gap-2 items-center">
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&rsaquo;</span>
            <span className="w-9 h-9 rounded-lg bg-[#0B3B36] text-white font-bold inline-flex items-center justify-center">١</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer">٢</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer">٣</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&lsaquo;</span>
          </div>
          <span className="text-[12.5px] text-neutral-500">عرض ٣ من أصل ٢٤ كورس</span>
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
    </OrgShell>
  );
}
