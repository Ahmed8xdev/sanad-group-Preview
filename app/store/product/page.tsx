import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import Link from "next/link";
import { A10, A11, A12, A32, A33 } from "@/lib/assets";

const ALSO = [
  { img: A10, cat: "مستلزمات طبية", reviews: "(92)", title: "جهاز ضغط إلكتروني ذكي", price: "$120.00" },
  { img: A11, cat: "أدوات تعليمية", reviews: "(45)", title: "مجهر تعليمي رقمي HD", price: "$450.00" },
  { img: A12, cat: "مستلزمات طبية", reviews: "(128)", title: "سماعة طبية احترافية Pro-X", price: "$189.00" },
];
const SERVICES = [
  { icon: "user", t: "دعم المرضى" },
  { icon: "briefcase", t: "صحة مهنية" },
  { icon: "grad", t: "دعم تعليمي" },
  { icon: "medkit", t: "استشارات طبية" },
];

export default function ProductPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1320px] px-4 lg:px-8 py-10">
        <nav className="text-[13px] text-neutral-500 flex items-center gap-1.5">
          <Link href="/" className="hover:text-[#0B3B36]">الرئيسية</Link><span>&lsaquo;</span>
          <Link href="/store" className="hover:text-[#0B3B36]">المتجر</Link><span>&lsaquo;</span>
          <span>الكراسي</span><span>&lsaquo;</span>
          <span className="text-[#0B3B36] font-semibold">كرسي ميريل</span>
        </nav>
        <div className="mt-8 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="rounded-3xl border border-black/5 bg-white shadow-sm overflow-hidden"><img src={A32} alt="" className="w-full h-[440px] object-cover" /></div>
            <div className="mt-4 flex gap-4">
              <img src={A32} alt="" className="w-24 h-24 rounded-2xl object-cover border-2 border-[#4CAF7D] cursor-pointer" />
              <img src={A33} alt="" className="w-24 h-24 rounded-2xl object-cover border border-black/10 cursor-pointer opacity-80 hover:opacity-100" />
            </div>
          </div>
          <div>
            <span className="rounded-full bg-[#7FC8A9]/25 text-[#0B3B36] text-[12px] font-bold px-3 py-1.5">الأكثر مبيعاً</span>
            <h1 className="mt-4 text-[34px] font-extrabold text-[#0B3B36]">ميريل الطبي المريح</h1>
            <div className="mt-2 flex items-center gap-2 text-[13px] text-neutral-500">
              <span className="text-[#7FC8A9] tracking-tighter text-[15px]">★★★★★</span><span className="font-bold text-[#0B3B36]">4.6</span><span>(556 تقييم)</span>
            </div>
            <div className="mt-4 flex items-baseline gap-3" dir="ltr">
              <span className="text-[30px] font-extrabold text-[#0B3B36]">$149.99</span>
              <span className="text-[18px] text-neutral-400 line-through">$199.00</span>
            </div>
            <p className="mt-5 text-[14.5px] leading-8 text-neutral-600">يتميز كرسي ميريل بخطوطه المنحنية الأنيقة وآلية قابلة للتعديل توفر راحة فائقة للاستخدام الطبي والتعليمي الطويل. صُمم خصيصاً لدعم العمود الفقري وتوفير جلسة صحية تقلل من الإجهاد البدني، مع قماش طبي مضاد للبكتيريا سهل التنظيف.</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-12 rounded-xl border border-black/10 inline-flex items-center">
                <button className="w-11 h-full text-lg font-bold text-[#0B3B36]">−</button>
                <span className="w-8 text-center font-bold text-[#0B3B36]">1</span>
                <button className="w-11 h-full text-lg font-bold text-[#0B3B36]">+</button>
              </div>
              <button className="rounded-xl bg-[#7FC8A9] text-[#0B3B36] font-bold px-7 h-12 inline-flex items-center gap-2 hover:bg-[#6cb899] transition"><Icon name="bag" className="w-4.5 h-4.5" />أضف إلى السلة</button>
              <button className="w-12 h-12 rounded-xl border border-black/10 inline-flex items-center justify-center text-neutral-400 hover:text-red-500 transition"><Icon name="heart" className="w-5 h-5" /></button>
            </div>
            <ul className="mt-8 space-y-4 text-[14px] text-neutral-700 rounded-2xl bg-[#F5FAF7] p-5">
              <li className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center"><Icon name="zap" className="w-5 h-5" /></span>شحن مجاني خلال 3-5 أيام عمل</li>
              <li className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center"><Icon name="wrench" className="w-5 h-5" /></span>تجميع سهل بدون الحاجة لأدوات خاصة</li>
              <li className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center"><Icon name="shieldCheck" className="w-5 h-5" /></span>تجربة منزلية مجانية لمدة 30 يومًا</li>
            </ul>
          </div>
        </div>

        <section className="mt-20">
          <h2 className="text-[24px] font-extrabold text-[#0B3B36]">خدماتنا المساندة</h2>
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s) => (
              <div key={s.t} className="rounded-2xl border border-black/5 bg-white shadow-sm p-6 text-center hover:shadow-md transition cursor-pointer">
                <span className="mx-auto w-12 h-12 rounded-2xl bg-[#D9EDDF] text-[#0B3B36] flex items-center justify-center"><Icon name={s.icon} className="w-6 h-6" /></span>
                <p className="mt-3 font-bold text-[#0B3B36] text-[14.5px]">{s.t}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-[24px] font-extrabold text-[#0B3B36]">أستكشف أيضاً</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALSO.map((p) => (
              <article key={p.title} className="rounded-3xl border border-black/5 bg-white shadow-sm overflow-hidden">
                <div className="relative">
                  <img src={p.img} alt="" className="w-full h-48 object-cover" />
                  <span className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white shadow inline-flex items-center justify-center text-neutral-400 cursor-pointer"><Icon name="heart" className="w-4.5 h-4.5" /></span>
                  <span className="absolute top-3 right-3 rounded-lg bg-[#0B3B36]/90 text-white text-[11px] font-bold px-2.5 py-1">{p.cat}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-[12px] text-neutral-400 justify-end"><span>{p.reviews}</span><span className="text-[#F5B301] tracking-tighter">★★★★★</span></div>
                  <h3 className="mt-1 font-bold text-[16px] text-[#0B3B36]">{p.title}</h3>
                  <div className="mt-4 flex items-center justify-between">
                    <button className="rounded-xl bg-[#7FC8A9] text-[#0B3B36] font-bold text-[13px] px-4 h-10 inline-flex items-center gap-1.5"><Icon name="cart" className="w-4 h-4" />أضف للسلة</button>
                    <span className="font-extrabold text-[#0B3B36] text-[17px]" dir="ltr">{p.price}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
