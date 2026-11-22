import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { A44, A45, A46, A47, A48, A49 } from "@/lib/assets";

const COURSES = [
  { img: A44, hours: "10 ساعات معتمدة", cat: "السريرية", rating: "4.8", title: "أساسيات الرعاية الحرجة لحديثي الولادة", desc: "دليل شامل للأطباء والممرضين للتعامل مع الحالات الحرجة في وحدة العناية المركزة...", dur: "12 ساعة", students: "+1.2k" },
  { img: A45, hours: "8 ساعات معتمدة", cat: "الإدارية", rating: "4.9", title: "إدارة الأزمات والقيادة الصحية", desc: "تطوير المهارات القيادية اللازمة لإدارة الفرق الطبية بكفاءة خلال الظروف الطارئة...", dur: "", students: "", enrolled: 65 },
  { img: A46, hours: "5 ساعات معتمدة", cat: "الأخلاقيات", rating: "4.7", title: "أخلاقيات الممارسة الطبية الحديثة", desc: "دراسة معمقة للتحديات الأخلاقية في العصر الرقمي والتعامل مع خصوصية بيانات المرض...", dur: "4 ساعات", students: "850+" },
  { img: A47, hours: "15 ساعة معتمدة", cat: "الأشعة", rating: "5.0", title: "تفسير صور الأشعة المقطعية المتقدمة", desc: "كورس تدريبي مكثف على قراءة وتحليل نتائج الأشعة المقطعية لمختلف مناطق الجسم بدقة.", dur: "18 ساعة", students: "500+" },
  { img: A48, hours: "7 ساعات معتمدة", cat: "الصيدلة", rating: "4.6", title: "التفاعلات الدوائية والتطبيقات السريرية", desc: "فهم أعمق للتفاعلات الدوائية المعقدة وكيفية تحسين الوصفات الطبية لسلامة...", dur: "9 ساعات", students: "+2.1k" },
  { img: A49, hours: "6 ساعات معتمدة", cat: "السياسات", rating: "4.8", title: "حوكمة الأنظمة الصحية والجودة", desc: "آليات تطبيق معايير الجودة العالمية في المستشفيات والمراكز الطبية لتحقيق أفضل...", dur: "8 ساعات", students: "+1.5k" },
];

const CATS = ["جميع الدورات", "السريرية", "الإدارية", "الأخلاقيات الحيوية", "طب الطوارئ"];
const PATH = [
  { icon: "stairs", t: "المستوى التأسيسي", d: "بناء المعرفة القاعدية في تخصصك الصحي." },
  { icon: "trend", t: "المستوى المتوسط", d: "تعميق المهارات السريرية والتشخيصية." },
  { icon: "award", t: "المستوى المتقدم", d: "التخصص الدقيق والتعامل مع الحالات المعقدة." },
  { icon: "trophy", t: "البورد الخبير", d: "الاعتماد المهني الأعلى والقيادة العلمية." },
];

export default function CourseCatalogPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1320px] px-4 lg:px-8 pt-8">
          <div className="rounded-3xl bg-[#F0F5F2] px-6 py-16 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9EDDF] text-[#14524A] text-[13px] font-bold px-4 py-2"><Icon name="eye" className="w-4 h-4" />أكاديمية التدريب الطبي المتطور</span>
            <h1 className="mt-5 text-[38px] lg:text-[48px] font-extrabold text-[#0B3B36]">اكتشف دوراتنا الطبية المتخصصة</h1>
            <p className="mt-4 text-neutral-600 text-[15px] leading-8 max-w-2xl mx-auto">نقدم أفضل البرامج التدريبية المعتمدة في مجالات التمريض، الإسعافات الأولية، والإدارة الطبية لتطوير مهاراتك المهنية والارتقاء بمسيرتك العملية.</p>
            <div className="mt-8 mx-auto max-w-xl rounded-2xl bg-white shadow-md flex items-center p-2 gap-2">
              <div className="flex-1 flex items-center gap-2 px-3 text-neutral-400">
                <input className="w-full h-11 text-sm outline-none bg-transparent text-right" placeholder="ابحث عن كورس طبي، مدرب، أو تخصص..." />
                <Icon name="search" className="w-5 h-5 shrink-0" />
              </div>
              <button className="rounded-xl bg-[#0B3B36] text-white font-bold px-6 h-11 shrink-0 hover:bg-[#14524A] transition">ابحث الآن</button>
            </div>
          </div>
        </section>

        {/* Listing */}
        <section className="mx-auto max-w-[1200px] px-4 lg:px-8 py-14">
          <div className="text-[13px] text-neutral-400"><span className="hover:text-[#0B3B36] cursor-pointer">الرئيسية</span> <span className="mx-1">&lsaquo;</span> <span className="text-[#0B3B36] font-semibold">الدورات التعليمية</span></div>
          <div className="mt-6 flex items-start justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-[28px] font-extrabold text-[#0B3B36]">اكتشف دوراتك التعليمية</h2>
              <p className="mt-2 text-neutral-500 text-[14px]">طور مهاراتك الطبية من خلال محتوى تعليمي معتمد ومخصص للممارسين الصحيين.</p>
            </div>
            <div className="flex rounded-full border border-black/10 p-1 text-[13px]">
              <span className="rounded-full bg-[#0B3B36] text-white font-bold px-4 py-2 cursor-pointer inline-flex items-center gap-1"><Icon name="chart" className="w-3.5 h-3.5" />الأحدث</span>
              <span className="px-4 py-2 text-neutral-600 cursor-pointer">الأكثر شهرة</span>
              <span className="px-4 py-2 text-neutral-600 cursor-pointer">الأعلى تقييماً</span>
            </div>
          </div>
          <div className="mt-6 flex gap-6 border-b border-black/5 text-[14px] overflow-x-auto">
            {CATS.map((c, i) => (
              <span key={c} className={`pb-3 whitespace-nowrap cursor-pointer ${i === 0 ? "font-bold text-[#0B3B36] border-b-2 border-[#0B3B36]" : "text-neutral-500"}`}>{c}</span>
            ))}
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.map((c) => (
              <article key={c.title} className="rounded-3xl border border-black/5 bg-white shadow-sm overflow-hidden">
                <div className="relative">
                  <img src={c.img} alt="" className="w-full h-44 object-cover" />
                  <span className="absolute top-3 right-3 rounded-full bg-white/95 text-[11px] font-bold text-[#0B3B36] px-3 py-1 shadow">{c.hours}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#F0F5F2] text-[#14524A] text-[11px] font-bold px-3 py-1">{c.cat}</span>
                    <span className="text-[13px] font-bold text-neutral-700 inline-flex items-center gap-1">{c.rating}<Icon name="star" className="w-4 h-4 text-[#F5B301]" /></span>
                  </div>
                  <h3 className="mt-3 font-bold text-[16px] text-[#0B3B36] leading-snug">{c.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-6 text-neutral-500">{c.desc}</p>
                  {c.enrolled ? (
                    <>
                      <div className="mt-4 flex items-center justify-between text-[12px] font-semibold text-neutral-600"><span>مستوى التقدم</span><span className="text-[#0B3B36]" dir="ltr">{c.enrolled}%</span></div>
                      <div className="mt-1.5 h-2 rounded-full bg-[#F0F5F2] overflow-hidden"><div className="h-full rounded-full bg-[#0B3B36]" style={{ width: `${c.enrolled}%` }} /></div>
                      <button className="mt-4 w-full rounded-xl bg-[#F0F5F2] text-[#0B3B36] font-bold h-11 hover:bg-[#D9EDDF] transition">استمر في التعلم</button>
                    </>
                  ) : (
                    <>
                      <div className="mt-4 pt-3 border-t border-black/5 flex items-center gap-4 text-[12.5px] text-neutral-500">
                        <span className="inline-flex items-center gap-1"><Icon name="clock" className="w-4 h-4" />{c.dur}</span>
                        <span className="inline-flex items-center gap-1"><Icon name="users" className="w-4 h-4" /><span dir="ltr">{c.students}</span> طالب</span>
                      </div>
                      <button className="mt-4 w-full rounded-xl bg-[#0B3B36] text-white font-bold h-11 hover:bg-[#14524A] transition">سجل الآن</button>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center items-center gap-2" dir="ltr">
            <span className="w-10 h-10 rounded-xl border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&lsaquo;</span>
            <span className="w-10 h-10 rounded-xl border border-black/10 inline-flex items-center justify-center text-neutral-600 cursor-pointer">12</span>
            <span className="text-neutral-400 px-1">...</span>
            <span className="w-10 h-10 rounded-xl border border-black/10 inline-flex items-center justify-center text-neutral-600 cursor-pointer">3</span>
            <span className="w-10 h-10 rounded-xl border border-black/10 inline-flex items-center justify-center text-neutral-600 cursor-pointer">2</span>
            <span className="w-10 h-10 rounded-xl bg-[#0B3B36] text-white font-bold inline-flex items-center justify-center cursor-pointer">1</span>
            <span className="w-10 h-10 rounded-xl border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&rsaquo;</span>
          </div>
        </section>

        {/* Path */}
        <section className="mx-auto max-w-[1200px] px-4 lg:px-8 pb-20">
          <div className="rounded-3xl bg-[#0B3B36] px-6 py-14">
            <h2 className="text-center text-[28px] font-extrabold text-white">مسار التطوير المهني</h2>
            <p className="text-center text-white/70 mt-3 text-[14px] leading-7 max-w-2xl mx-auto">صممنا مسارات تعليمية متسلسلة لتأخذك من الأساسيات إلى مرحلة الاعتماد كخبير بورد في تخصصك.</p>
            <div className="mt-12 relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="hidden lg:block absolute top-9 right-[12%] left-[12%] border-t border-white/20" />
              {PATH.map((p, i) => (
                <div key={p.t} className="relative text-center">
                  <span className={`mx-auto w-[72px] h-[72px] rounded-full inline-flex items-center justify-center relative z-10 ${i === 0 ? "bg-white text-[#0B3B36]" : "bg-white/15 text-white border border-white/20"}`}><Icon name={p.icon} className="w-7 h-7" /></span>
                  <h3 className="mt-4 font-bold text-white text-[17px]">{p.t}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-6 text-white/60 max-w-[220px] mx-auto">{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
