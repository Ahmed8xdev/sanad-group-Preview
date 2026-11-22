import AdminShell from "@/components/AdminShell";
import { Icon } from "@/components/Icon";
import { A61, A63, A64, A66 } from "@/lib/assets";

const USERS = [
  { name: "محمود إبراهيم", id: "#44321", img: A63, phone: "٠١٢٣٤٥٦٧٨٩٠", email: "m.ibrahim@sanad.eg", joined: "١٥ أكتوبر ٢٠٢٣", active: true },
  { name: "سارة المنصوري", id: "#44322", img: A64, phone: "٠١٥٥٩٩٨٨٤٤٠", email: "sara.m@sanad.eg", joined: "١٢ أكتوبر ٢٠٢٣", active: false },
  { name: "ياسين جمال", id: "#44323", img: A61, phone: "٠١٠٠٢٢٣٣٤٤٥", email: "yassin.g@sanad.eg", joined: "١٠ أكتوبر ٢٠٢٣", active: true },
  { name: "ليلى أحمد", id: "#44324", img: A66, phone: "٠١٥٥١١٢٢٣٣٤", email: "layla.a@sanad.eg", joined: "٠٨ أكتوبر ٢٠٢٣", active: true },
];
const STATS = [
  { icon: "user", label: "المستخدمون النشطون", value: "٩٧٤", tone: "text-[#7FC8A9]" },
  { icon: "user", label: "الحسابات المعطلة", value: "٢٦٦", tone: "text-red-400" },
  { icon: "badge", label: "طلبات تسجيل جديدة", value: "١٨", tone: "text-blue-400" },
];

export default function AdminUsers() {
  return (
    <AdminShell active="/admin/users">
      <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-56"><input className="h-11 w-full rounded-xl bg-[#F5FAF7] px-4 pr-10 text-sm outline-none" placeholder="بحث باسم المستخدم، البريد، أو رقم الهاتف..." /><Icon name="search" className="w-4.5 h-4.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" /></div>
        <button className="h-11 px-4 rounded-xl border border-black/10 text-[13px] font-bold text-[#0B3B36] inline-flex items-center gap-1.5"><Icon name="filter" className="w-4 h-4" />تصفية</button>
        <span className="text-[13px] text-neutral-500">ترتيب حسب: <b className="text-[#0B3B36]">الأحدث انضماماً</b></span>
      </div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[860px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 rounded-tr-2xl text-right font-semibold">اسم المستخدم</th><th className="p-4 text-right font-semibold">رقم الهاتف</th><th className="p-4 text-right font-semibold">البريد الإلكتروني</th><th className="p-4 text-right font-semibold">تاريخ الانضمام</th><th className="p-4 text-right font-semibold">الحالة</th><th className="p-4 rounded-tl-2xl text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{USERS.map((u) => (
            <tr key={u.id} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><img src={u.img} alt="" className="w-10 h-10 rounded-full object-cover" /><span><b className="block text-[#0B3B36]">{u.name}</b><span className="text-[11px] text-neutral-400" dir="ltr">ID: {u.id}</span></span></span></td>
              <td className="p-4 text-neutral-600">{u.phone}</td>
              <td className="p-4 text-neutral-600" dir="ltr">{u.email}</td>
              <td className="p-4 text-neutral-600">{u.joined}</td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${u.active ? "bg-[#D9EDDF] text-[#0B3B36]" : "bg-red-50 text-red-500"}`}>{u.active ? "نشط" : "غير نشط"}</span></td>
              <td className="p-4"><span className="flex gap-3"><Icon name="edit" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /><Icon name="trash" className="w-4.5 h-4.5 text-red-400 cursor-pointer hover:text-red-600" /></span></td>
            </tr>))}</tbody></table></div>
        <div className="p-4 flex items-center justify-between border-t border-black/5">
          <div className="flex gap-2 items-center">
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&rsaquo;</span>
            <span className="w-9 h-9 rounded-lg bg-[#0B3B36] text-white font-bold inline-flex items-center justify-center">١</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer">٢</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer">٣</span>
            <span className="text-neutral-400">...</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer">١٢٥</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&lsaquo;</span>
          </div>
          <span className="text-[12.5px] text-neutral-500">عرض ١ - ٤ من إجمالي ١,٢٥٠ مستخدم</span>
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
    </AdminShell>
  );
}
