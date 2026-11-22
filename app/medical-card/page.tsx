import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";

const FEATURES = [
  { icon: "percent", title: "خصومات هائلة", desc: "توفير حقيقي يصل لـ 70% على الكشوفات والعمليات الجراحية والفحوصات." },
  { icon: "network", title: "شبكة واسعة", desc: "تغطية شاملة في أكثر من 500 مستشفى ومركز طبي متخصص في جميع المحافظات." },
  { icon: "headset", title: "دعم فني 24/7", desc: "فريق طبي متخصص متاح على مدار الساعة للإجابة على استفساراتكم." },
  { icon: "zap", title: "تفعيل فوري", desc: "احصل على نسخة رقمية من الكارت فور إتمام عملية الدفع مباشرة." },
];

const STEPS = [
  { n: "1", title: "اختر خطتك", desc: "حدد الباقة المناسبة لك أو لعائلتك من بين باقاتنا المتنوعة." },
  { n: "2", title: "سجل بياناتك", desc: "املأ استمارة البيانات البسيطة وارفع صورتك الشخصية." },
  { n: "3", title: "استلم الكارت", desc: "ادفع الرسوم واستلم كارتك الرقمي فوراً والنسخة المطبوعة خلال 48 ساعة." },
];

const PARTNERS = ["معامل المختبر", "مستشفى دار الفؤاد", "صيدليات العزبي", "مركز كليوباترا", "معامل البرج", "مستشفى السلام"];

export default function MedicalCardPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1320px] px-4 lg:px-8 py-16 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F0F5F2] text-[#14524A] text-[12px] font-bold px-3 py-1.5"><Icon name="checkCircle" className="w-3.5 h-3.5" />الأكثر موثوقية في مصر</span>
            <h1 className="mt-5 text-[44px] lg:text-[54px] font-extrabold leading-[1.15] text-[#0B3B36]">كارت <span className="text-[#14524A]">سند الطبي</span><br />خصومات تصل إلى <span className="text-[#14524A]" dir="ltr">70%</span></h1>
            <p className="mt-5 text-neutral-600 text-[15px] leading-8 max-w-lg">استمتع بأفضل مستويات الرعاية الصحية مع خصومات حصرية لدى شبكة واسعة تضم أكثر من 2000 مستشفى، معمل، وصيدلية في جميع أنحاء الجمهورية.</p>
            <div className="mt-7 flex gap-3">
              <span className="rounded-xl bg-[#0B3B36] text-white font-bold px-8 h-12 inline-flex items-center cursor-pointer hover:bg-[#14524A] transition">اشترك الآن</span>
              <span className="rounded-xl border border-[#0B3B36]/30 text-[#0B3B36] font-bold px-8 h-12 inline-flex items-center cursor-pointer hover:bg-[#F0F5F2] transition">تصفح الشبكة الطبية</span>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-full max-w-[520px] aspect-[1.58/1] rounded-3xl bg-gradient-to-br from-[#0B3B36] to-[#14524A] text-white p-8 shadow-2xl flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="w-11 h-11 rounded-full border-2 border-white/40 inline-flex items-center justify-center"><Icon name="signal" className="w-5 h-5" /></span>
                <div className="text-left">
                  <div className="text-[10px] tracking-[0.2em] text-white/60" dir="ltr">SANAD PREMIUM CARD</div>
                  <div className="text-[15px] font-bold mt-1">بطاقة الرعاية الصحية</div>
                </div>
              </div>
              <div className="text-[20px] tracking-[0.3em] font-semibold" dir="ltr">**** **** **** 8820</div>
              <div className="flex items-end justify-between text-[12px]">
                <div><div className="text-white/50 text-[10px]">صالح حتى</div><div className="font-bold" dir="ltr">12/25</div></div>
                <div className="text-left"><div className="text-white/50 text-[10px]">حامل البطاقة</div><div className="font-bold">أحمد محمد على</div></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="bg-[#E9F3EE]">
          <div className="mx-auto max-w-[1200px] px-4 lg:px-8 py-16">
            <h2 className="text-center text-[30px] font-extrabold text-[#0B3B36]">مميزات كارت سند</h2>
            <p className="text-center text-neutral-500 mt-2 text-[14px]">لماذا يختار الآلاف كارت سند الطبي؟</p>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FEATURES.map((f) => (
                <article key={f.title} className="rounded-3xl bg-white p-7 text-center shadow-sm">
                  <span className="mx-auto w-13 h-13 p-3 rounded-full bg-[#D9EDDF] text-[#14524A] inline-flex items-center justify-center"><Icon name={f.icon} className="w-6 h-6" /></span>
                  <h3 className="mt-4 font-bold text-[17px] text-[#0B3B36]">{f.title}</h3>
                  <p className="mt-2 text-[13px] leading-7 text-neutral-500">{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="mx-auto max-w-[1100px] px-4 lg:px-8 py-20">
          <h2 className="text-center text-[30px] font-extrabold text-[#0B3B36]">كيفية الحصول على الكارت</h2>
          <p className="text-center text-neutral-500 mt-2 text-[14px]">ثلاث خطوات بسيطة لتنعم براحة البال</p>
          <div className="mt-12 relative grid md:grid-cols-3 gap-10">
            <div className="hidden md:block absolute top-8 right-[16%] left-[16%] border-t-2 border-dashed border-[#D9EDDF]" />
            {STEPS.map((s) => (
              <div key={s.n} className="relative text-center">
                <span className="mx-auto w-16 h-16 rounded-full bg-[#0B3B36] text-white text-[22px] font-extrabold inline-flex items-center justify-center shadow-lg relative z-10">{s.n}</span>
                <h3 className="mt-5 font-bold text-[18px] text-[#0B3B36]">{s.title}</h3>
                <p className="mt-2 text-[13px] leading-7 text-neutral-500 max-w-xs mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="bg-[#0B3B36]">
          <div className="mx-auto max-w-[1000px] px-4 lg:px-8 py-16">
            <h2 className="text-center text-[30px] font-extrabold text-white">خطط الأسعار</h2>
            <p className="text-center text-white/70 mt-2 text-[14px]">اختر الباقة التي تناسب احتياجاتك الصحية</p>
            <div className="mt-10 grid md:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-white p-8">
                <h3 className="text-[20px] font-extrabold text-[#0B3B36]">الباقة الفردية</h3>
                <p className="text-[13px] text-neutral-500 mt-1">لشخص واحد لمدة عام كامل</p>
                <div className="mt-5 flex items-baseline gap-2 justify-center"><span className="text-[36px] font-extrabold text-[#7FC8A9]">250</span><span className="text-[15px] font-bold text-[#0B3B36]">ج.م/سنوياً</span></div>
                <ul className="mt-6 space-y-3 text-[14px] text-neutral-700">
                  {["خصم حتى 70% على الكشوفات", "خصم 20% على التحاليل والأشعة", "نسخة رقمية ومطبوعة"].map((t) => (
                    <li key={t} className="flex items-center gap-2"><Icon name="checkCircle" className="w-4.5 h-4.5 text-[#7FC8A9] shrink-0" />{t}</li>
                  ))}
                </ul>
                <button className="mt-7 w-full rounded-xl border-2 border-[#0B3B36] text-[#0B3B36] font-bold h-12 hover:bg-[#F0F5F2] transition">اشترك الآن</button>
              </div>
              <div className="relative rounded-3xl bg-[#F0F5F2] p-8">
                <span className="absolute top-5 left-5 rounded-full bg-[#0B3B36] text-white text-[11px] font-bold px-3 py-1">الأكثر طلباً</span>
                <h3 className="text-[20px] font-extrabold text-[#0B3B36]">الباقة العائلية</h3>
                <p className="text-[13px] text-neutral-500 mt-1">حتى 5 أفراد من الأسرة</p>
                <div className="mt-5 flex items-baseline gap-2 justify-center"><span className="text-[36px] font-extrabold text-[#7FC8A9]">600</span><span className="text-[15px] font-bold text-[#0B3B36]">ج.م/سنوياً</span></div>
                <ul className="mt-6 space-y-3 text-[14px] text-neutral-700">
                  {["جميع مزايا الباقة الفردية", "تغطية للأطفال والوالدين", "دعم طبي مخصص للعائلة", "خدمة الكشف المنزلي بخصم خاص"].map((t) => (
                    <li key={t} className="flex items-center gap-2"><Icon name="checkCircle" className="w-4.5 h-4.5 text-[#7FC8A9] shrink-0" />{t}</li>
                  ))}
                </ul>
                <button className="mt-7 w-full rounded-xl bg-[#0B3B36] text-white font-bold h-12 hover:bg-[#14524A] transition">اشترك الآن</button>
              </div>
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="mx-auto max-w-[1200px] px-4 lg:px-8 py-20">
          <h2 className="text-center text-[30px] font-extrabold text-[#0B3B36]">شركاء النجاح</h2>
          <p className="text-center text-neutral-500 mt-2 text-[14px]">نحن نفخر بالتعاون مع أفضل المؤسسات الطبية</p>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {PARTNERS.map((p) => (
              <div key={p} className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
                <div className="rounded-xl bg-[#EEF2F6] h-16 flex items-center justify-center text-[13px] font-bold text-neutral-500">{p}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-[1100px] px-4 lg:px-8 pb-20">
          <div className="rounded-3xl bg-[#0B3B36] px-6 py-14 text-center shadow-xl">
            <h2 className="text-[28px] lg:text-[34px] font-extrabold text-white">هل أنت مستعد لتأمين مستقبلك الصحي؟</h2>
            <p className="mt-3 text-white/75 text-[14px] leading-7 max-w-xl mx-auto">انضم إلى أكثر من 100,000 عميل يثقون في كارت سند الطبي لتوفير تكاليف علاجهم وعلاج عائلاتهم.</p>
            <div className="mt-7 flex gap-3 justify-center">
              <span className="rounded-xl bg-white text-[#0B3B36] font-bold px-8 h-12 inline-flex items-center cursor-pointer hover:bg-neutral-100 transition">طلب الكارت الآن</span>
              <span className="rounded-xl border border-white/40 text-white font-semibold px-8 h-12 inline-flex items-center cursor-pointer hover:bg-white/10 transition">تواصل مع مستشار طبي</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
