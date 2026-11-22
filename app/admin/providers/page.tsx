import AdminShell from "@/components/AdminShell";
import { Icon } from "@/components/Icon";
import ExportBtn from "@/components/ExportBtn";

const PROVIDERS = [
  { init: "م.ش", name: "مؤسسة ميديكال شوب", joined: "٢٠٢٣/٠١/١٢", cat: "أجهزة طبية", catTone: "bg-blue-50 text-blue-600", products: "١٥٦ منتج", revenue: "٤٥,٨٠٠ ج.م", verified: true },
  { init: "ن.ط", name: "شركة النخبة الطبية", joined: "٢٠٢٣/٠٨/٠٨", cat: "مستلزمات عامة", catTone: "bg-purple-50 text-purple-600", products: "٤٢ منتج", revenue: "١٢,٤٠٠ ج.م", verified: false },
  { init: "د.س", name: "دلتا سكان للأشعة", joined: "٢٠٢٣/١٠/٠٥", cat: "أجهزة الأشعة", catTone: "bg-blue-50 text-blue-600", products: "١٨ منتج", revenue: "٨٩,٠٠٠ ج.م", verified: true },
  { init: "ف.م", name: "فارما لينك", joined: "٢٠٢٣/٠١/١٠", cat: "أدوية", catTone: "bg-[#D9EDDF] text-[#0B3B36]", products: "+٥٠٠ منتج", revenue: "١٢٠,٥٠٠ ج.م", verified: true },
];
const STATS = [
  { icon: "trend", label: "إجمالي المبيعات (هذا الشهر)", value: "٨٥٠,٠٠٠ ج.م" },
  { icon: "badge", label: "طلبات توثيق معلقة", value: "١٤ طلب" },
  { icon: "box", label: "منتجات جديدة بانتظار الموافقة", value: "٢٦ منتج" },
];

export default function AdminProviders() {
  return (
    <AdminShell active="/admin/providers">
      <div className="flex items-start justify-between gap-4">
        <button className="rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold px-5 h-11 inline-flex items-center gap-2"><Icon name="plus" className="w-4.5 h-4.5" />إضافة مورد جديد</button>
        <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">إدارة الموردين</h1><p className="mt-1 text-neutral-500 text-[13.5px]">إدارة بائعي المنتجات الطبية والمستلزمات ومتابعة توثيقهم.</p></div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button className="h-10 px-4 rounded-xl border border-black/10 text-[13px] font-bold text-[#0B3B36] inline-flex items-center gap-1.5"><Icon name="filter" className="w-4 h-4" />تصفية</button>
          <ExportBtn label="تصدير" icon="download" method="csv" rows={[["الاسم","الحالة","المنتجات","إجمالي المبيعات","تاريخ الانضمام"],["أكمل جروب","نشط","٢٤","١٢٬٥٠٠ ج.م","٢٠٢٣/٠١/١٢"],["ميديكير لاين","معلق","١٨","٨٬٣٠٠ ج.م","٢٠٢٣/٠٨/٠٨"],["الأمل الطبية","نشط","٣٢","٢١٬٧٠٠ ج.م","٢٠٢٣/١٠/٠٥"],["صحتي أولاً","نشط","١٥","٦٬٩٠٠ ج.م","٢٠٢٣/٠١/١٠"]]} filename="sanad-providers.csv" />
        </div>
        <div className="flex gap-5 text-[13.5px] font-semibold border-b border-black/5">
          <span className="pb-2 border-b-2 border-[#0B3B36] text-[#0B3B36]">الكل (١٤٢)</span>
          <span className="pb-2 text-neutral-500 cursor-pointer">الموثقين (١٢٠)</span>
          <span className="pb-2 text-neutral-500 cursor-pointer inline-flex items-center gap-1">قيد المراجعة (٢٢) <span className="w-4 h-4 rounded-full bg-[#F5B301] text-white text-[10px] inline-flex items-center justify-center">!</span></span>
        </div>
      </div>
      <div className="mt-4 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[900px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">اسم المورد</th><th className="p-4 text-right font-semibold">التخصص / الفئة</th><th className="p-4 text-right font-semibold">إجمالي المنتجات</th><th className="p-4 text-right font-semibold">إجمالي المبيعات</th><th className="p-4 text-right font-semibold">حالة التوثيق</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{PROVIDERS.map((p) => (
            <tr key={p.name} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-[#D9EDDF] inline-flex items-center justify-center font-bold text-[#0B3B36] text-[13px]">{p.init}</span><span><b className="block text-[#0B3B36]">{p.name}</b><span className="text-[11px] text-neutral-400">تاريخ الانضمام: {p.joined}</span></span></span></td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${p.catTone}`}>{p.cat}</span></td>
              <td className="p-4 font-bold text-[#0B3B36]">{p.products}</td>
              <td className="p-4 font-bold text-[#0B3B36]">{p.revenue}</td>
              <td className="p-4"><span className="flex items-center gap-2"><span className={`w-9 h-5 rounded-full relative cursor-pointer ${p.verified ? "bg-[#7FC8A9]" : "bg-black/15"}`}><span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow ${p.verified ? "right-0.5" : "left-0.5"}`} /></span><span className={`text-[12px] font-bold ${p.verified ? "text-[#0B3B36]" : "text-amber-600"}`}>{p.verified ? "موثّق" : "قيد المراجعة"}</span></span></td>
              <td className="p-4"><span className="flex items-center gap-2">{p.verified ? <button className="rounded-lg border border-black/10 text-[12px] font-bold text-[#0B3B36] px-3 py-1.5 inline-flex items-center gap-1"><Icon name="store" className="w-3.5 h-3.5" />عرض المتجر</button> : <button className="rounded-lg bg-[#F5A301] text-white text-[12px] font-bold px-3 py-1.5 inline-flex items-center gap-1"><Icon name="badge" className="w-3.5 h-3.5" />توثيق المستندات</button>}<Icon name="dots" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer" /></span></td>
            </tr>))}</tbody></table></div>
        <div className="p-4 flex items-center justify-between border-t border-black/5">
          <div className="flex gap-2 items-center">
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&rsaquo;</span>
            <span className="w-9 h-9 rounded-lg bg-[#0B3B36] text-white font-bold inline-flex items-center justify-center">١</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer">٢</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer">٣</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&lsaquo;</span>
          </div>
          <span className="text-[12.5px] text-neutral-500">عرض ١-٤ من أصل ١٤٢ مورد</span>
        </div>
      </div>
      <div className="mt-6 grid sm:grid-cols-3 gap-5">
        {STATS.map((s) => (
          <div key={s.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center"><Icon name={s.icon} className="w-5.5 h-5.5" /></span>
            <div><p className="text-[12.5px] text-neutral-500">{s.label}</p><p className="text-[22px] font-extrabold text-[#0B3B36]">{s.value}</p></div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
