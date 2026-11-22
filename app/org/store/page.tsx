import OrgShell from "@/components/OrgShell";
import { Icon } from "@/components/Icon";
import { A68, A69, A71, A72 } from "@/lib/assets";

const ROWS = [
  { name: "سماعة طبية ديجيتال", id: "SN-88291", img: A68, cat: "أجهزة طبية", catTone: "bg-blue-50 text-blue-600", price: "٤٥٠ ج.م", stock: "متوفر (٢٤)", dot: "bg-[#7FC8A9]", seller: "شركة النيل" },
  { name: "طقم أدوات فحص الأسنان", id: "SN-44120", img: A71, cat: "طب الأسنان", catTone: "bg-purple-50 text-purple-600", price: "١,٢٠٠ ج.م", stock: "منخفض (٥)", dot: "bg-[#F5B301]", seller: "ميديكال إيجيبت" },
  { name: "كمامات طبية فاخرة", id: "SN-88102", img: A69, cat: "مستهلكات", catTone: "bg-[#D9EDDF] text-[#0B3B36]", price: "٨٥ ج.م", stock: "متوفر (١٥٠+)", dot: "bg-[#7FC8A9]", seller: "سند جروب" },
  { name: "أنابيب اختبار مخبرات", id: "SN-33004", img: A72, cat: "مخبرات", catTone: "bg-amber-50 text-amber-600", price: "٣٢٠ ج.م", stock: "نفذ (٠)", dot: "bg-red-500", seller: "ميديكال إيجيبت" },
];
const KPIS = [
  { icon: "box", label: "إجمالي المنتجات", value: "١٤٨" },
  { icon: "grid", label: "التصنيفات", value: "١٢" },
  { icon: "warn", label: "نواقص المخزون", value: "٧" },
  { icon: "wallet2", label: "قيمة المخزون", value: "٨٤,٠٠٠ ج.م" },
];

export default function OrgStore() {
  return (
    <OrgShell active="إدارة المتجر">
      <div className="flex items-start justify-between gap-4">
        <button className="rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold px-5 h-11 inline-flex items-center gap-2"><Icon name="plus" className="w-4.5 h-4.5" />إضافة منتج جديد</button>
        <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">إدارة المتجر والمنتجات</h1><p className="mt-1 text-neutral-500 text-[13.5px]">إدارة كافة المنتجات الطبية والمستلزمات في سوق سند</p></div>
      </div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm p-4 grid sm:grid-cols-[1fr_170px_170px_auto] gap-3 items-end">
        <label className="block"><span className="text-[12px] text-neutral-500">البحث عن منتج</span><div className="relative mt-1"><input className="h-11 w-full rounded-xl bg-[#F5FAF7] px-4 pr-10 text-sm outline-none" placeholder="اسم المنتج أو الباركود..." /><Icon name="search" className="w-4.5 h-4.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" /></div></label>
        <label className="block"><span className="text-[12px] text-neutral-500">التصنيف</span><select className="mt-1 h-11 w-full rounded-xl border border-black/10 px-3 text-sm bg-white"><option>الكل</option></select></label>
        <label className="block"><span className="text-[12px] text-neutral-500">البائع</span><select className="mt-1 h-11 w-full rounded-xl border border-black/10 px-3 text-sm bg-white"><option>كل البائعين</option></select></label>
        <button className="h-11 px-4 rounded-xl border border-black/10 text-[13px] font-bold text-[#0B3B36] inline-flex items-center gap-1.5"><Icon name="filter" className="w-4 h-4" />فلاتر متقدمة</button>
      </div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[900px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">صورة المنتج</th><th className="p-4 text-right font-semibold">اسم المنتج</th><th className="p-4 text-right font-semibold">التصنيف</th><th className="p-4 text-right font-semibold">السعر</th><th className="p-4 text-right font-semibold">المخزون</th><th className="p-4 text-right font-semibold">البائع</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{ROWS.map((r) => (
            <tr key={r.id} className="border-t border-black/5">
              <td className="p-4"><img src={r.img} alt="" className="w-12 h-12 rounded-xl object-cover" /></td>
              <td className="p-4"><b className="block text-[#0B3B36]">{r.name}</b><span className="text-[11px] text-neutral-400" dir="ltr">ID: {r.id}</span></td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${r.catTone}`}>{r.cat}</span></td>
              <td className="p-4 font-bold text-[#0B3B36]">{r.price}</td>
              <td className="p-4"><span className="flex items-center gap-2 text-neutral-600"><span className={`w-2 h-2 rounded-full ${r.dot}`} />{r.stock}</span></td>
              <td className="p-4 text-neutral-600">{r.seller}</td>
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
          <span className="text-[12.5px] text-neutral-500">عرض ١ إلى ٤ من أصل ١٤٨ منتج</span>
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
    </OrgShell>
  );
}
