import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { A101, A10, A102, A103, A104, A105, A106, A1, A2, A3, A4, A5, A6 } from "@/lib/assets";

const COURSES = [
  { img: A106, badge: "CLINICAL", title: "التصوير التشخيصي الحديث", desc: "تفسير صور الرنين المغناطيسي والأشعة المقطعية من الجيل التالي بمساعدة الذكاء الاصطناعي", time: "15h 00m", credits: "7.0 Credits" },
  { img: A105, badge: "MANAGEMENT", title: "قيادة الرعاية الصحية", desc: "تطوير مهارات الإدارة الاستراتيجية للمديرين السريريين ورؤساء الأقسام", time: "8h 30m", credits: "3.5 Credits" },
  { img: A104, badge: "CLINICAL", title: "دعم القلب المتقدم", desc: "أحدث بروتوكولات إدارة الطوارئ القلبية وتقنيات الإنعاش", time: "12h 45m", credits: "5.0 Credits", progress: 40 },
];

const SERVICES = [
  { icon: "shield", title: "استشارات طبية", desc: "استشارات طبية خبيرة وآراء ثانية من نخبة من الأخصائيين عالمي المستوى." },
  { icon: "cert", title: "دعم تعليمي", desc: "برامج تعليمية وتدريبية مخصصة لجميع الفئات العمرية" },
  { icon: "book", title: "تدريب مهني", desc: "دورات معتمدة وورش عمل للمتخصصين في الرعاية الصحية." },
  { icon: "stetho", title: "الدفاع الصحي", desc: "دعم حقوق المرضى وإمكانية الوصول في الأنظمة الصحية المعقدة" },
];

const WHY = [
  { title: "جودة موثوقة", desc: "جميع مستشارينا معتمدون من مجالس مختصة وتم تدقيقهم وفق معايير صارمة." },
  { title: "محورنا المجتمع", desc: "برامجنا مبنية على أسس احتياجات المجتمع المحلي وملاحظاته." },
  { title: "نمو شامل", desc: "نحن لا نعالج الأعراض فقط، بل نمكّن الأفراد للوصول إلى إمكاناتهم الكاملة." },
];

const STEPS = [
  { n: "3", title: "دعم مستمر", desc: "متابعة دورية وتعديلات لضمان نجاحك وراحتك على المدى الطويل.", style: "bg-[#D9EDDF] border-[#D9EDDF] text-[#2F8F7E]" },
  { n: "2", title: "خطة مخصصة", desc: "نطور استراتيجية مصممة خصيصاً لتلبية احتياجاتك الطبية أو التعليمية", style: "bg-white border-[#7FC8A9] text-[#7FC8A9]" },
  { n: "1", title: "استشارة", desc: "نلتقي بخبرائنا لمناقشة أهدافك، تحدياتك، ووضعك الحالي", style: "bg-[#0B3B36] border-[#0B3B36] text-white" },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <img src={A101} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-white/70 via-white/30 to-transparent" />
          <div className="relative mx-auto max-w-[1320px] px-4 lg:px-8 py-24 lg:py-32">
            <div className="max-w-xl">
              <h1 className="text-[38px] lg:text-[48px] leading-[1.15] font-extrabold text-[#0B3B36]">
                كارت واحد...
                <br />
                خدمات طبية أسهل وأذكى
              </h1>
              <p className="mt-5 text-[17px] leading-8 text-neutral-700">
                كارت سند يوصلك بخدمات طبية وخصومات معتمدة، ويخلّي تجربتك الصحية أبسط من الأول
              </p>
              <div className="mt-8 flex gap-3">
                <a href="/medical-card" className="rounded-xl bg-[#7FC8A9] text-[#0B3B36] font-bold px-7 h-12 inline-flex items-center hover:brightness-95 transition">فعّل كارتك الآن</a>
                <a href="/medical-card" className="rounded-xl bg-white text-[#0B3B36] font-semibold px-7 h-12 inline-flex items-center shadow-sm hover:bg-neutral-50 transition">تحميل ملف الشبكة الطبية</a>
              </div>
            </div>
            <div className="hidden lg:flex flex-col gap-5 absolute left-16 top-24 w-[320px]">
              <div className="rounded-2xl bg-white/85 backdrop-blur p-5 shadow-lg">
                <span className="text-[#7FC8A9] text-2xl font-black">”</span>
                <p className="text-[13px] leading-6 text-neutral-700">من تفعيل الكارت أونلاين، لحد الاستفادة من الخصومات والخدمات الطبية المتعاقد عليها</p>
              </div>
              <div className="rounded-2xl bg-white/85 backdrop-blur p-5 shadow-lg">
                <span className="text-[#7FC8A9] text-2xl font-black">”</span>
                <p className="text-[13px] leading-6 text-neutral-700">كارت سند مصمم عشان يكون معاك في كل خطوة من رحلتك الصحية بسهولة، أمان، ووضوح.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Discount cards */}
        <section className="mx-auto max-w-[1320px] px-4 lg:px-8 py-14 grid md:grid-cols-2 gap-6">
          <div className="relative rounded-3xl overflow-hidden bg-[#F5F1EA] min-h-[240px]">
            <img src={A102} alt="" className="absolute inset-0 w-full h-full object-cover opacity-70" />
            <div className="relative p-8 flex flex-col items-start gap-3">
              <span className="text-[64px] leading-none font-extrabold text-[#7FC8A9]">50%</span>
              <p className="text-[#0B3B36] text-[15px] font-medium">سجّل و شارك و استفيد من خصومات<br />الدورات التدريبية</p>
              <a href="/courses" className="mt-2 rounded-xl bg-white text-[#0B3B36] text-sm font-bold px-6 h-10 inline-flex items-center shadow-sm">سجّل الآن</a>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden bg-[#7FC8A9] min-h-[240px]">
            <img src={A10} alt="" className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-60" />
            <div className="relative p-8 flex flex-col items-start gap-3">
              <span className="text-[64px] leading-none font-extrabold text-white">25%</span>
              <p className="text-white/95 text-[15px] font-medium">سجّل و شارك و استفيد من خصومات<br />الدورات التدريبية</p>
              <a href="/courses" className="mt-2 rounded-xl bg-white text-[#0B3B36] text-sm font-bold px-6 h-10 inline-flex items-center">سجّل الآن</a>
            </div>
          </div>
        </section>

        {/* Charity banner */}
        <section className="mx-auto max-w-[1320px] px-4 lg:px-8 pb-16">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l from-[#7FC8A9] to-[#a8dbc4]">
            <img src={A103} alt="" className="absolute left-0 top-0 h-full w-1/2 object-cover [mask-image:linear-gradient(to_left,black,transparent)]" />
            <div className="relative p-10 lg:p-14 max-w-lg">
              <h2 className="text-[36px] lg:text-[44px] leading-[1.2] font-extrabold text-[#0B3B36]">لأن الوقاية<br />بداية الأمان</h2>
              <p className="mt-4 text-[#0B3B36]/80 text-[15px] leading-7">سجّل وشارك في يوم الخير للفحوصات الطبية والتوعية الصحية</p>
              <a href="/youm-alkheir" className="mt-6 inline-flex rounded-xl bg-white text-[#0B3B36] text-sm font-bold px-7 h-11 items-center">سجّل الآن</a>
            </div>
          </div>
        </section>

        {/* Courses */}
        <section className="mx-auto max-w-[1320px] px-4 lg:px-8 pb-20">
          <h2 className="text-center text-[34px] font-extrabold text-[#0B3B36]">الدورات التعليمية</h2>
          <p className="text-center mt-3 text-neutral-500 text-[15px]">حلول رعاية وتعليم شاملة لمساعدتك على التميز في كل جوانب الحياة.</p>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {COURSES.map((c) => (
              <article key={c.title} className="rounded-3xl border border-black/5 overflow-hidden bg-white shadow-sm hover:shadow-md transition">
                <div className="relative h-44">
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold tracking-wider text-[#0B3B36]">{c.badge}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[17px] text-[#0B3B36]">{c.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-neutral-500 min-h-[48px]">{c.desc}</p>
                  <div className="mt-4 flex items-center justify-between text-[12px] text-neutral-400">
                    <span className="inline-flex items-center gap-1"><Icon name="checkCircle" className="w-3.5 h-3.5" /><span dir="ltr">{c.credits}</span></span>
                    <span className="inline-flex items-center gap-1"><Icon name="clock" className="w-3.5 h-3.5" /><span dir="ltr">{c.time}</span></span>
                  </div>
                  {c.progress ? (
                    <div className="mt-4">
                      <div className="flex justify-between text-[12px] mb-1.5"><span className="text-neutral-500">قيد التقدم</span><span className="text-[#7FC8A9] font-bold">{c.progress}%</span></div>
                      <div className="h-1.5 rounded-full bg-neutral-100"><div className="h-full rounded-full bg-[#0B3B36]" style={{ width: `${c.progress}%` }} /></div>
                    </div>
                  ) : (
                    <a href="/courses/details" className="mt-4 block rounded-xl border-2 border-[#0B3B36] text-[#0B3B36] text-center text-sm font-bold py-2.5 hover:bg-[#0B3B36] hover:text-white transition">سجل الآن</a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Trust / family */}
        <section className="bg-[#F5F1EA]/60">
          <div className="mx-auto max-w-[1320px] px-4 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative lg:order-2">
              <img src={A1} alt="عائلة" className="rounded-3xl w-full object-cover aspect-[4/3]" />
              <div className="absolute bottom-6 left-6 rounded-2xl bg-white px-5 py-4 shadow-lg flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#D9EDDF] inline-block" />
                <div><div className="font-extrabold text-[#0B3B36]"><span dir="ltr">10,000+</span> عائلة</div><div className="text-[12px] text-neutral-500">يدعمنا سنوياً</div></div>
              </div>
            </div>
            <div className="lg:order-1">
              <span className="rounded-full bg-[#7FC8A9] text-white text-[12px] font-bold px-4 py-1.5">موثوق • تمكين الرعاية الصحية والتعليم</span>
              <h2 className="mt-5 text-[38px] lg:text-[46px] leading-[1.2] font-extrabold text-[#0B3B36]">شريكك في<br /><span className="text-[#7FC8A9]">الرعاية والنمو</span></h2>
              <p className="mt-5 text-[15px] leading-8 text-neutral-600">إرشادات طبية وتعليمية احترافية مصممة خصيصاً لتلبية احتياجاتك. نقدم لك الدعم والخبرة اللازمة للتطور الشامل والدفاع عن صحتك.</p>
              <div className="mt-7 flex gap-3">
                <a href="/contact" className="rounded-xl bg-[#7FC8A9] text-white font-bold px-7 h-12 inline-flex items-center hover:brightness-95 transition">احجز استشارة</a>
                <a href="/youm-alkheir" className="rounded-xl border border-[#0B3B36]/20 bg-white text-[#0B3B36] font-semibold px-7 h-12 inline-flex items-center hover:bg-neutral-50 transition">المزيد</a>
              </div>
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="bg-[#0B3B36] py-14 overflow-hidden">
          <h2 className="text-center text-[26px] font-bold text-[#7FC8A9] mb-10">شركاؤنا</h2>
          <div className="relative mx-auto max-w-[1100px] px-4 flex items-center justify-between gap-8">
            <button aria-label="السابق" className="shrink-0 w-10 h-10 rounded-full border border-white/20 text-white/70 inline-flex items-center justify-center">‹</button>
            <div className="flex items-center justify-center gap-14 flex-wrap">
              <img src={A4} alt="Royal Jordanian" className="h-16 w-auto object-contain rounded-lg" />
              <img src={A5} alt="Coffee Factory" className="h-16 w-auto object-contain rounded-lg" />
              <img src={A6} alt="Abdali Hospital" className="h-16 w-auto object-contain rounded-lg" />
            </div>
            <button aria-label="التالي" className="shrink-0 w-10 h-10 rounded-full border border-white/20 text-white/70 inline-flex items-center justify-center">›</button>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-[1320px] px-4 lg:px-8 py-20">
          <h2 className="text-center text-[34px] font-extrabold text-[#0B3B36]">خدماتنا المتخصصة</h2>
          <p className="text-center mt-3 text-neutral-500 text-[15px]">حلول رعاية وتعليم متكاملة مصممة لدعمك في جميع جوانب حياتك المهنية والصحية</p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s) => (
              <article key={s.title} className="rounded-3xl bg-[#F8F6F2] p-6 text-center hover:shadow-md transition">
                <span className="mx-auto w-14 h-14 rounded-full bg-[#0B3B36] text-white inline-flex items-center justify-center"><Icon name={s.icon} className="w-6 h-6" /></span>
                <h3 className="mt-4 font-bold text-[17px] text-[#0B3B36]">{s.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-neutral-500 min-h-[72px]">{s.desc}</p>
                <a href="/contact" className="mt-3 inline-block text-[13px] font-bold text-[#7FC8A9]">‹ تفاصيل</a>
              </article>
            ))}
          </div>
        </section>

        {/* Why us */}
        <section className="mx-auto max-w-[1320px] px-4 lg:px-8 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-[38px] lg:text-[44px] leading-[1.2] font-extrabold text-[#0B3B36]">لماذا تختار<br /><span className="text-[#7FC8A9]">مجموعة سند؟</span></h2>
            <p className="mt-4 text-[15px] leading-8 text-neutral-600">نحن نمزج بين التميز السريري والابتكار التعليمي لنصنع نظام دعم يتكيف مع رحلتك الفريدة.</p>
            <ul className="mt-8 space-y-6">
              {WHY.map((w) => (
                <li key={w.title} className="flex gap-4">
                  <span className="shrink-0 w-11 h-11 rounded-full bg-[#D9EDDF] inline-block" />
                  <div>
                    <h3 className="font-bold text-[16px] text-[#0B3B36]">{w.title}</h3>
                    <p className="mt-1 text-[13px] leading-6 text-neutral-500">{w.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mt-8 lg:mt-0">
            <div className="absolute -top-7 left-2 z-10 rounded-2xl bg-[#0B3B36] px-6 py-4 shadow-xl"><span className="block text-[26px] font-extrabold text-white">100%</span><span className="block text-white/80 text-[12px] mt-0.5">معدل رضا العملاء</span></div>
            <div className="grid grid-cols-2 gap-4">
              <img src={A3} alt="" className="rounded-3xl object-cover w-full aspect-square" />
              <img src={A2} alt="" className="rounded-3xl object-cover w-full aspect-square" />
              <div className="rounded-3xl bg-[#0B3B36] p-6 flex flex-col justify-center"><span className="text-[34px] font-extrabold text-white">100%</span><span className="text-white/80 text-[13px] mt-1">التميز المهني</span></div>
              <div className="rounded-3xl bg-[#2F8F7E] p-6 flex flex-col justify-center"><span className="text-[34px] font-extrabold text-white" dir="ltr">15+</span><span className="text-white/90 text-[13px] mt-1">سنة من التميز المهني</span></div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="mx-auto max-w-[1320px] px-4 lg:px-8 pb-20">
          <h2 className="text-center text-[34px] font-extrabold text-[#0B3B36]">عمليتنا البسيطة</h2>
          <p className="text-center mt-3 text-neutral-500 text-[15px]">ثلاث خطوات نحو مستقبل أكثر صحة ووعياً</p>
          <div className="relative mt-14 grid md:grid-cols-3 gap-10">
            <div className="hidden md:block absolute top-8 inset-x-24 h-px bg-neutral-200" />
            {STEPS.map((s) => (
              <div key={s.n} className="relative text-center">
                <span className={`relative z-10 mx-auto w-16 h-16 rounded-full inline-flex items-center justify-center text-[22px] font-extrabold border-2 ${s.style}`}>{s.n}</span>
                <h3 className="mt-5 font-bold text-[18px] text-[#0B3B36]">{s.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-neutral-500 max-w-[280px] mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-[1320px] px-4 lg:px-8 pb-24">
          <div className="rounded-3xl bg-[#0B3B36] p-10 lg:p-16 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#7FC8A9]/10" />
            <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#7FC8A9]/10" />
            <div className="relative flex flex-wrap items-end justify-between gap-8">
              <div>
                <h2 className="text-[32px] lg:text-[40px] font-extrabold text-white">مستعد لتبدأ رحلتك معنا؟</h2>
                <p className="mt-4 text-white/70 text-[15px] leading-7 max-w-xl">انضم إلى آلاف الأفراد والعائلات الذين وجدوا الدعم الذي يحتاجونه للنمو والازدهار.</p>
              </div>
              <div className="flex gap-3">
                <a href="/contact" className="rounded-xl border border-white/30 text-white font-semibold px-7 h-12 inline-flex items-center hover:bg-white/5 transition">تواصل مع المبيعات</a>
                <a href="/contact" className="rounded-xl bg-[#7FC8A9] text-[#0B3B36] font-bold px-7 h-12 inline-flex items-center hover:brightness-110 transition">احصل على دليلك المجاني</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
