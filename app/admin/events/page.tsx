import AdminShell from "@/components/AdminShell";
import { Icon } from "@/components/Icon";

const KPIS = [
  { icon: "calendar", label: "فعاليات نشطة", sub: "هذا الشهر", value: "١٢ فعالية" },
  { icon: "user", label: "المرضى المسجلين", value: "٨٥٠ مريض", badge: "+١٥٪" },
  { icon: "medkit", label: "عيادات مشاركة", value: "٢٤ عيادة" },
  { icon: "heart", label: "إجمالي التبرعات المحققة", value: "١٢٥,٠٠٠ ج.م", badge: "مكتمل" },
];
const EVENTS = [
  { icon: "tag", title: "قافلة العيون الخيرية", desc: "كشف وتوفير نظارات طبية", loc: "مستشفى نور الحياة - القاهرة", date: "٢٥ أكتوبر ٢٠٢٣", time: "٠٩:٠٠ ص - ٠٤:٠٠ م", count: "١٤٥", pct: 72, status: "نشط الآن", tone: "bg-[#D9EDDF] text-[#0B3B36]", bar: "bg-[#7FC8A9]" },
  { icon: "shieldCheck", title: "يوم صحة الطفل", desc: "تطعيمات وفحوصات دورية", loc: "مجمع عيادات الشفاء - طنطا", date: "٣٠ أكتوبر ٢٠٢٣", time: "١٠:٠٠ ص - ٠٢:٠٠ م", count: "٨٦", pct: 45, status: "قيد التحضير", tone: "bg-amber-50 text-amber-600", bar: "bg-[#0B3B36]" },
  { icon: "heart", title: "حملة سلامة القلب", desc: "كشوفات رسم قلب وضغط", loc: "المستشفى التخصصي - المنصورة", date: "١٢ أكتوبر ٢٠٢٣", time: "٠٨:٠٠ ص - ٠٦:٠٠ م", count: "٢١٠", pct: 100, status: "مكتمل", tone: "bg-neutral-100 text-neutral-500", bar: "bg-neutral-400" },
];
const SPECS = ["أسنان", "عيون", "أطفال", "باطنة", "جلدية"];

export default function AdminEvents() {
  return (
    <AdminShell active="/admin/events">
      <div className="flex items-start justify-between gap-4">
        <button className="rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold px-5 h-11 inline-flex items-center gap-2"><Icon name="plus" className="w-4.5 h-4.5" />إنشاء فعالية جديدة</button>
        <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">إدارة فعاليات يوم الخير</h1><p className="mt-1 text-neutral-500 text-[13.5px]">تنظيم ومتابعة القوافل الطبية والفعاليات الخيرية المستمرة.</p></div>
      </div>
      <div className="mt-6 grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-black/5 bg-white shadow-sm p-5">
            <div className="flex items-center justify-between"><span className="w-11 h-11 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center"><Icon name={k.icon} className="w-5.5 h-5.5" /></span>{k.badge && <span className="text-[12px] font-bold text-[#7FC8A9]" dir="ltr">{k.badge}</span>}</div>
            <p className="mt-3 text-[12.5px] text-neutral-500">{k.label}{k.sub && <span className="block text-[11px]">{k.sub}</span>}</p>
            <p className="mt-1 text-[22px] font-extrabold text-[#0B3B36]">{k.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-black/5">
          <button className="h-10 px-4 rounded-xl border border-black/10 text-[13px] font-bold text-[#0B3B36] inline-flex items-center gap-1.5"><Icon name="filter" className="w-4 h-4" />تصفية النتائج</button>
          <div className="flex items-center gap-2 text-[13px]">
            <b className="text-[#0B3B36] text-[15px] ml-2">قائمة الفعاليات</b>
            <span className="rounded-lg bg-[#0B3B36] text-white px-3 py-1.5 font-bold">الكل</span>
            <span className="rounded-lg px-3 py-1.5 text-neutral-500 cursor-pointer hover:bg-neutral-50">نشط</span>
            <span className="rounded-lg px-3 py-1.5 text-neutral-500 cursor-pointer hover:bg-neutral-50">مكتمل</span>
          </div>
        </div>
        <div className="overflow-x-auto"><table className="w-full text-[13.5px] min-w-[900px]">
          <thead><tr className="bg-[#F5FAF7] text-neutral-500"><th className="p-4 text-right font-semibold">عنوان الفعالية</th><th className="p-4 text-right font-semibold">الموقع (المستشفى/العيادة)</th><th className="p-4 text-right font-semibold">التاريخ والوقت</th><th className="p-4 text-right font-semibold">المرضى المسجلين</th><th className="p-4 text-right font-semibold">الحالة</th><th className="p-4 text-right font-semibold">الإجراءات</th></tr></thead>
          <tbody>{EVENTS.map((e) => (
            <tr key={e.title} className="border-t border-black/5">
              <td className="p-4"><span className="flex items-center gap-3"><span className="w-10 h-10 rounded-lg bg-[#D9EDDF] inline-flex items-center justify-center text-[#0B3B36]"><Icon name={e.icon} className="w-5 h-5" /></span><span><b className="block text-[#0B3B36]">{e.title}</b><span className="text-[11.5px] text-neutral-400">{e.desc}</span></span></span></td>
              <td className="p-4 text-neutral-600">{e.loc}</td>
              <td className="p-4 text-neutral-600">{e.date}<span className="block text-[11.5px] text-neutral-400">{e.time}</span></td>
              <td className="p-4"><span className="flex items-center gap-2"><span className="w-20 h-1.5 rounded-full bg-black/5 overflow-hidden"><span className={`block h-full rounded-full ${e.bar}`} style={{ width: `${e.pct}%` }} /></span><b className="text-[#0B3B36]">{e.count}</b></span></td>
              <td className="p-4"><span className={`rounded-full text-[12px] font-bold px-3 py-1 ${e.tone}`}>{e.status}</span></td>
              <td className="p-4"><span className="flex gap-3">{e.status === "مكتمل" ? <><Icon name="eye" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /><Icon name="chart" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /></> : <><Icon name="edit" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /><Icon name="share" className="w-4.5 h-4.5 text-neutral-400 cursor-pointer hover:text-[#0B3B36]" /></>}<Icon name="trash" className="w-4.5 h-4.5 text-red-400 cursor-pointer hover:text-red-600" /></span></td>
            </tr>))}</tbody></table></div>
        <div className="p-4 flex items-center justify-between border-t border-black/5">
          <div className="flex gap-2 items-center">
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&rsaquo;</span>
            <span className="w-9 h-9 rounded-lg bg-[#0B3B36] text-white font-bold inline-flex items-center justify-center">١</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center cursor-pointer">٢</span>
            <span className="w-9 h-9 rounded-lg border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&lsaquo;</span>
          </div>
          <span className="text-[12.5px] text-neutral-500">عرض ٣ من أصل ٢٤ فعالية</span>
        </div>
      </div>
      <div className="mt-6 grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
          <div className="flex items-center justify-between"><span className="rounded-full bg-[#F5FAF7] text-[12px] text-neutral-500 px-3 py-1">آخر ٦ أشهر</span><div className="text-right"><h3 className="font-extrabold text-[#0B3B36] text-[16px]">تغطية المرضى المستفيدين</h3><p className="text-[18px] font-extrabold text-[#0B3B36] mt-1">٨,٤٥٠ مستفيد <span className="text-[12px] font-bold text-[#7FC8A9]">+١٢٪ إجمالي سنوي</span></p></div></div>
          <svg viewBox="0 0 500 180" className="mt-4 w-full"><defs><linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B3B36" stopOpacity=".18" /><stop offset="1" stopColor="#0B3B36" stopOpacity="0" /></linearGradient></defs><path d="M0,150 C50,145 70,130 110,120 C150,110 170,80 210,70 C250,60 280,75 320,55 C360,35 390,50 430,30 C460,15 480,12 500,8 L500,180 L0,180 Z" fill="url(#eg)" /><path d="M0,150 C50,145 70,130 110,120 C150,110 170,80 210,70 C250,60 280,75 320,55 C360,35 390,50 430,30 C460,15 480,12 500,8" fill="none" stroke="#0B3B36" strokeWidth="3" /></svg>
          <div className="flex justify-between text-[11px] text-neutral-400 mt-1"><span>أكتوبر</span><span>سبتمبر</span><span>أغسطس</span><span>يوليو</span><span>يونيو</span><span>مايو</span></div>
        </div>
        <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
          <div className="flex items-center justify-between"><a className="text-[12.5px] font-semibold text-[#0B3B36] hover:underline cursor-pointer">تحميل التقرير</a><div className="text-right"><h3 className="font-extrabold text-[#0B3B36] text-[16px]">توزيع التخصصات الطبية</h3><p className="text-[12px] text-neutral-500">أكثر التخصصات طلبًا في فعاليات "يوم الخير"</p></div></div>
          <div className="mt-6 flex items-end justify-around gap-4 h-44">
            {SPECS.map((s, i) => (
              <div key={s} className="flex flex-col items-center gap-2 flex-1">
                <div className={`w-full max-w-14 rounded-t-xl ${i === 1 ? "bg-[#0B3B36]" : "bg-[#D9EDDF]"}`} style={{ height: 70 + i * 18 }} />
                <span className="text-[12px] text-neutral-500">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
