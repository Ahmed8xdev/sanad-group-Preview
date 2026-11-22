import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { A50, A51, A13, A15, A17, A19, A14, A16, A18, A20 } from "@/lib/assets";

const SERVICES = [
  { icon: "plus", title: "فحوصات شاملة", desc: "فحوصات ضغط الدم، السكري، والوظائف الحيوية الأساسية لجميع الفئات." },
  { icon: "file", title: "توزيع أدوية", desc: "صرف الأدوية الأساسية والمزمنة مجاناً تحت إشراف صيادلة متخصصين." },
  { icon: "heart", title: "استشارات تخصصية", desc: "لقاءات مباشرة مع أطباء استشاريين في مختلف التخصصات الطبية." },
];

const GALLERY = [A13, A15, A17, A19, A14, A16, A18, A20];

export default function YoumAlkheirPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1320px] px-4 lg:px-8 pt-8">
          <div className="relative rounded-3xl overflow-hidden">
            <img src={A50} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#14524A]/70" />
            <div className="relative px-6 py-28 text-center">
              <h1 className="text-[44px] lg:text-[60px] font-extrabold text-white">يوم الخير</h1>
              <div className="mt-2 text-[22px] lg:text-[28px] font-bold text-white/90">أيام طبية مجانية</div>
              <p className="mt-6 text-white/85 text-[15px] leading-8 max-w-2xl mx-auto">
                نقدم الرعاية الصحية المتخصصة للفئات الأكثر احتياجاً من خلال مبادراتنا المجتمعية المستمرة. التزامنا هو صحتكم وسلامة مجتمعنا.
              </p>
              <div className="mt-8 flex gap-3 justify-center">
                <a href="#join" className="rounded-xl bg-white text-[#0B3B36] font-bold px-8 h-12 inline-flex items-center hover:bg-neutral-100 transition">سجل الآن كمتطوع</a>
                <a href="#join" className="rounded-xl border border-white/50 text-white font-semibold px-8 h-12 inline-flex items-center hover:bg-white/10 transition">طلب رعاية طبية</a>
              </div>
            </div>
          </div>
        </section>

        {/* Next event */}
        <section className="bg-[#F8F6F2] mt-16">
          <div className="mx-auto max-w-[1200px] px-4 lg:px-8 py-16 grid lg:grid-cols-2 gap-10 items-center">
            <div className="relative order-2 lg:order-1">
              <img src={A51} alt="الموقع" className="rounded-3xl w-full object-cover shadow-lg" />
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-xl bg-[#0B3B36] text-white text-sm font-bold px-6 h-11 inline-flex items-center gap-2">
                الاتجاهات <Icon name="pin" className="w-4 h-4" />
              </span>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-[30px] font-extrabold text-[#0B3B36]">الفعالية القادمة</h2>
              <p className="mt-3 text-neutral-600 text-[15px] leading-8">انضم إلينا في يوم طبي شامل يضم تخصصات العيون، الباطنية، والأطفال. سيقام الحدث في قلب العاصمة.</p>
              <div className="mt-6 flex gap-3" dir="rtl">
                {[["03", "أيام"], ["12", "ساعة"], ["45", "دقيقة"], ["30", "ثانية"]].map(([n, l]) => (
                  <div key={l} className="rounded-2xl bg-white shadow-sm px-6 py-4 text-center">
                    <div className="text-[28px] font-extrabold text-[#0B3B36]" dir="ltr">{n}</div>
                    <div className="text-[12px] text-neutral-500 mt-1">{l}</div>
                  </div>
                ))}
              </div>
              <p className="mt-6 flex items-center gap-2 text-[14px] text-neutral-700"><Icon name="pin" className="w-4 h-4 text-[#0B3B36]" />الرياض، حي السليمانية - المركز الطبي العام</p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="mx-auto max-w-[1200px] px-4 lg:px-8 py-20">
          <h2 className="text-center text-[30px] font-extrabold text-[#0B3B36]">الخدمات المقدمة في يوم الخير</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <article key={s.title} className="rounded-3xl border border-black/5 bg-white p-8 text-center shadow-sm">
                <span className="mx-auto w-14 h-14 rounded-full bg-[#D9EDDF] text-[#7FC8A9] inline-flex items-center justify-center"><Icon name={s.icon} className="w-6 h-6" /></span>
                <h3 className="mt-4 font-bold text-[18px] text-[#0B3B36]">{s.title}</h3>
                <p className="mt-2 text-[13px] leading-7 text-neutral-500">{s.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Join form */}
        <section id="join" className="bg-[#F8F6F2]">
          <div className="mx-auto max-w-[1100px] px-4 lg:px-8 py-16">
            <div className="rounded-3xl overflow-hidden bg-white shadow-lg grid lg:grid-cols-2">
              <div className="bg-[#0B3B36] p-10 lg:p-12 flex flex-col justify-center">
                <h2 className="text-[30px] font-extrabold text-white leading-snug">كن جزءاً من<br />العطاء</h2>
                <p className="mt-4 text-white/75 text-[14px] leading-7">سواء كنت ممارساً صحياً ترغب بالتطوع، أو محتاجاً يبحث عن الرعاية، نحن هنا من أجلك.</p>
                <ul className="mt-6 space-y-3 text-white/85 text-[14px]">
                  {["تطوع طبي", "تنظيم وإدارة", "دعم لوجستي"].map((t) => (
                    <li key={t} className="flex items-center gap-2"><Icon name="checkCircle" className="w-4 h-4 text-[#7FC8A9]" />{t}</li>
                  ))}
                </ul>
              </div>
              <div className="p-8 lg:p-10">
                <form className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] font-semibold text-neutral-700 mb-2">الاسم الكامل</label>
                      <input className="w-full h-12 rounded-xl bg-[#F8F6F2] px-4 text-sm outline-none focus:ring-2 ring-[#7FC8A9]" placeholder="أدخل اسمك" />
                    </div>
                    <div>
                      <label className="block text-[13px] font-semibold text-neutral-700 mb-2">رقم الهاتف</label>
                      <input dir="ltr" className="w-full h-12 rounded-xl bg-[#F8F6F2] px-4 text-sm outline-none focus:ring-2 ring-[#7FC8A9] text-left" placeholder="05xxxxxxxx" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-neutral-700 mb-2">نوع المشاركة</label>
                    <select className="w-full h-12 rounded-xl bg-[#F8F6F2] px-4 text-sm outline-none focus:ring-2 ring-[#7FC8A9] text-neutral-600">
                      <option>متطوع طبي (طبيب/ممرض)</option>
                      <option>تنظيم وإدارة</option>
                      <option>دعم لوجستي</option>
                      <option>طلب رعاية طبية</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-neutral-700 mb-2">ملاحظات إضافية</label>
                    <textarea rows={4} className="w-full rounded-xl bg-[#F8F6F2] p-4 text-sm outline-none focus:ring-2 ring-[#7FC8A9] resize-none" placeholder="أخبرنا بالمزيد..." />
                  </div>
                  <button type="button" className="w-full rounded-xl bg-[#0B3B36] text-white font-bold h-12 hover:bg-[#14524A] transition">إرسال الطلب</button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="mx-auto max-w-[1320px] px-4 lg:px-8 py-20">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-[30px] font-extrabold text-[#0B3B36]">ذكريات من فعالياتنا السابقة</h2>
              <p className="mt-2 text-neutral-500 text-[14px]">لحظات العطاء والابتسامة التي رسمناها سوياً.</p>
            </div>
            <span className="text-[14px] font-bold text-[#0B3B36] cursor-pointer">→ مشاهدة المعرض كاملاً</span>
          </div>
          <div className="mt-8 columns-2 md:columns-4 gap-4 [&>img]:mb-4">
            {GALLERY.map((g, i) => (
              <img key={i} src={g} alt="" className="rounded-2xl w-full object-cover hover:opacity-90 transition" />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
