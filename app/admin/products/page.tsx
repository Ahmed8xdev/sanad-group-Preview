import AdminShell from "@/components/AdminShell";
import { Icon } from "@/components/Icon";

const KPIS = [
  { icon: "box", label: "إجمالي العناصر", value: "١,٤٣٢ عنصر" },
  { icon: "badge", label: "منشور حاليا", value: "١,٢٨٠ منشور" },
  { icon: "edit", label: "مسودات", value: "١٥٢ عنصر" },
];
const ITEMS = [
  { icon: "medkit", name: "سماعة طبية ليتمان كلاسيك III", id: "PRD-4521", cat: "أجهزة طبية", provider: "شركة النصر الطبية", price: "٤,٥٠٠ ج.م", pub: true },
  { icon: "grad", name: "دورة الإنعاش القلبي الرئوي (BLS)", id: "CRS-9820", cat: "تدريب طبي", provider: "د. خالد محمود", price: "١,٢٠٠ ج.م", pub: false },
  { icon: "shieldCheck", name: "علبة كمامات جراحية (٥٠ قطعة)", id: "PRD-1102", cat: "مستلزمات وقاية", provider: "ميديكال إكسبريس", price: "١٥٠ ج.م", pub: true },
];

export default function AdminProducts() {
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
          <button className="h-10 px-4 rounded-xl border border-black/10 text-[13px] font-bold text-[#0B3B36] inline-flex items-center gap-1.5"><Icon name="filter" className="w-4 h-4" />تصفية متقدمة</button>
          <div className="flex items-center gap-2 text-[13px]">
            <b className="text-[#0B3B36] text-[15px] ml-2">قائمة العناصر</b>
            <span className="rounded-lg bg-[#0B3B36] text-white px-3 py-1.5 font-bold">الكل</span>
            <span className="rounded-lg px-3 py-1.5 text-neutral-500 cursor-pointer hover:bg-neutral-50">المنشورة</span>
            <span className="rounded-lg px-3 py-1.5 text-neutral-500 cursor-pointer hover:bg-neutral-50">المسودات</span>
          </div>
        </div>
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[820px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">العنصر</th><th className="p-4 text-right font-semibold">التصنيف</th><th className="p-4 text-right font-semibold">المزود / المحاضر</th><th className="p-4 text-right font-semibold">السعر</th><th className="p-4 text-right font-semibold">الحالة</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{ITEMS.map((it) => (
            <tr key={it.id} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><span className="w-10 h-10 rounded-lg bg-[#D9EDDF] inline-flex items-center justify-center text-[#0B3B36]"><Icon name={it.icon} className="w-5 h-5" /></span><span><b className="block text-[#0B3B36]">{it.name}</b><span className="text-[11px] text-neutral-400" dir="ltr">ID: {it.id}</span></span></span></td>
              <td className="p-4 text-neutral-600">{it.cat}</td><td className="p-4 text-neutral-600">{it.provider}</td>
              <td className="p-4 font-bold text-[#0B3B36]">{it.price}</td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${it.pub ? "bg-[#D9EDDF] text-[#0B3B36]" : "bg-neutral-100 text-neutral-500"}`}>{it.pub ? "منشور" : "مسودة"}</span></td>
              <td className="p-4"><span className="flex gap-3"><Icon name="edit" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /><Icon name="eye" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /><Icon name="trash" className="w-4.5 h-4.5 text-red-400 cursor-pointer hover:text-red-600" /></span></td>
            </tr>))}</tbody></table></div>
        <div className="p-4 flex items-center justify-between border-t border-black/5">
          <div className="flex gap-2 items-center">
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&rsaquo;</span>
            <span className="w-9 h-9 rounded-lg bg-[#0B3B36] text-white font-bold inline-flex items-center justify-center">١</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer">٢</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer">٣</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&lsaquo;</span>
          </div>
          <span className="text-[12.5px] text-neutral-500">عرض ١ - ١٠ من أصل ١,٤٣٢ عنصر</span>
        </div>
      </div>
    </AdminShell>
  );
}
