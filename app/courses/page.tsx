import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { A9, A43, A42, A34 } from "@/lib/assets";

const TABS = ["جميع الدورات", "السريرية", "الإدارية", "الأخلاقيات الحيوية"];

const COURSES = [
  { img: A43, badge: "ساعتان معتمدتان", title: "دعم القلب المتقدم (ACLS)", meta: ["14 ساعة", "1,200+"] },
  { img: A42, badge: "5 ساعات معتمدة", title: "القيادة في الرعاية الصحية", meta: ["8 أسابيع", "850+"] },
  { img: A34, badge: "3 ساعات معتمدة", title: "التصوير التشخيصي الحديث", meta: ["20 ساعة", "400+"] },
];

const PATH = [
  { icon: "grad", title: "التأسيس", desc: "بناء المعرفة النظرية والسريرية الأساسية", filled: false },
  { icon: "stetho", title: "التخصص", desc: "تركيز الخبرات في مجالات طبية دقيقة", filled: false },
  { icon: "chart", title: "القيادة", desc: "تطوير مهارات الإدارة والقيادة الصحية", filled: false },
  { icon: "award", title: "مجلس الخبراء", desc: "الاعتماد الدولي والتميز المهني الأقصى", filled: true },
];

export default function CoursesPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <img src={A9} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative mx-auto max-w-[1320px] px-4 lg:px-8 pt-28 pb-40 text-center">
            <h1 className="text-[38px] lg:text-[52px] leading-[1.25] font-extrabold text-white">
              أتقن خبرتك الطبية
              <br />
              <span className="bg-[#0B3B36]/70 px-3 rounded">مع سند</span>
            </h1>
            <p className="mt-6 text-white/85 text-[15px] leading-8 max-w-2xl mx-auto">
              تطور الرعاية الصحية من خلال التوجيه المهني. اكتشف دوراتنا المصممة خصيصاً للتميز السريري والإتقان الإداري في القطاع الصحي.
            </p>
            <div className="mt-8 flex gap-3 justify-center">
              <a href="/courses/details" className="rounded-xl bg-[#0B3B36] text-white font-bold px-7 h-12 inline-flex items-center gap-2 hover:bg-[#14524A] transition">
                <Icon name="checkCircle" className="w-4 h-4" /> استكمل آخر درس
              </a>
              <a href="#catalog" className="rounded-xl bg-white/15 border border-white/40 text-white font-semibold px-7 h-12 inline-flex items-center backdrop-blur hover:bg-white/25 transition">تصفح الكل</a>
            </div>
          </div>
        </section>

        {/* Continue learning card */}
        <section className="mx-auto max-w-[1100px] px-4 lg:px-8 -mt-20 relative z-10">
          <div className="rounded-3xl bg-white shadow-xl p-6 lg:p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="relative w-24 h-24 shrink-0">
              <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#E5EFEA" strokeWidth="10" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="#14524A" strokeWidth="10" strokeDasharray="264" strokeDashoffset="66" strokeLinecap="round" />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-extrabold text-[#0B3B36] text-lg" dir="ltr">75%</span>
            </div>
            <div className="flex-1 text-center md:text-right">
              <div className="text-[12px] text-neutral-400">لوحة التحكم الخاصة بك</div>
              <h3 className="font-extrabold text-[20px] text-[#0B3B36] mt-1">أخلاقيات الممارسة السريرية</h3>
              <p className="text-[13px] text-neutral-500 mt-1">متبقي 3 دروس للحصول على الشهادة المعتمدة</p>
            </div>
            <div className="rounded-2xl bg-[#F5F1EA] px-6 py-4 text-center shrink-0">
              <div className="text-[26px] font-extrabold text-[#0B3B36]" dir="ltr">12</div>
              <div className="text-[12px] text-neutral-500">ساعات معتمدة</div>
            </div>
            <a href="/courses/details" className="shrink-0 rounded-xl bg-[#0B3B36] text-white font-bold px-8 h-12 inline-flex items-center gap-2 hover:bg-[#14524A] transition">
              متابعة التعلم <span>←</span>
            </a>
          </div>
        </section>

        {/* Catalog */}
        <section id="catalog" className="mx-auto max-w-[1320px] px-4 lg:px-8 pt-20 pb-8">
          <h2 className="text-[32px] font-extrabold text-[#0B3B36]">استكشف البرامج التدريبية</h2>
          <p className="mt-2 text-neutral-500 text-[15px]">اختر من بين مئات الدورات المتخصصة لتطوير مهاراتك</p>
          <div className="mt-6 max-w-full overflow-x-auto pb-1"><div className="inline-flex rounded-2xl bg-[#F8F6F2] p-1.5 gap-1">
            {TABS.map((t, i) => (
              <button key={t} className={`shrink-0 rounded-xl px-6 h-10 text-sm font-semibold transition ${i === 0 ? "bg-[#0B3B36] text-white" : "text-neutral-600 hover:text-[#0B3B36]"}`}>{t}</button>
            ))}
          </div></div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {COURSES.map((c) => (
              <article key={c.title} className="rounded-3xl border border-black/5 overflow-hidden bg-white shadow-sm hover:shadow-md transition">
                <div className="relative h-48">
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 right-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0B3B36]">{c.badge}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[17px] text-[#0B3B36] text-center">{c.title}</h3>
                  <div className="mt-3 flex items-center justify-center gap-5 text-[12px] text-neutral-400">
                    <span className="inline-flex items-center gap-1"><Icon name="clock" className="w-3.5 h-3.5" />{c.meta[0]}</span>
                    <span className="inline-flex items-center gap-1"><Icon name="users" className="w-3.5 h-3.5" /><span dir="ltr">{c.meta[1]}</span> متدرب</span>
                  </div>
                  <a href="/courses/details" className="mt-4 block rounded-xl border-2 border-[#0B3B36] text-[#0B3B36] text-center text-sm font-bold py-2.5 hover:bg-[#0B3B36] hover:text-white transition">سجل الآن</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Path */}
        <section className="bg-[#F8F6F2] mt-12">
          <div className="mx-auto max-w-[1320px] px-4 lg:px-8 py-20">
            <h2 className="text-center text-[32px] font-extrabold text-[#0B3B36]">مسارك نحو الاحتراف</h2>
            <p className="text-center mt-3 text-neutral-500 text-[15px]">خريطة طريق متكاملة مصممة لنقلك من الأساسيات إلى مرتبة الخبراء في المجال الطبي</p>
            <div className="relative mt-14 grid grid-cols-2 lg:grid-cols-4 gap-10">
              <div className="hidden lg:block absolute top-10 inset-x-28 h-px bg-neutral-300" />
              {PATH.map((p) => (
                <div key={p.title} className="relative text-center">
                  <span className={`relative z-10 mx-auto w-20 h-20 rounded-full inline-flex items-center justify-center border-2 ${p.filled ? "bg-[#0B3B36] border-[#0B3B36] text-white" : "bg-white border-[#0B3B36] text-[#0B3B36]"}`}>
                    <Icon name={p.icon} className="w-8 h-8" />
                  </span>
                  <h3 className="mt-4 font-bold text-[18px] text-[#0B3B36]">{p.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-neutral-500 max-w-[220px] mx-auto">{p.desc}</p>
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
