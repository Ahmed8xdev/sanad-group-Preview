import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import Link from "next/link";
import { A10, A11, A12, A38, A39, A40 } from "@/lib/assets";

const PRODUCTS = [
  { img: A12, cat: "مستلزمات طبية", reviews: "(128)", title: "سماعة طبية احترافية Pro-X", desc: "تصميم مريح وتوصيل صوتي فائق الدقة للفحوصات السريرية.", price: "$189.00" },
  { img: A11, cat: "أدوات تعليمية", reviews: "(45)", title: "مجهر تعليمي رقمي HD", desc: "مثالي للمختبرات التعليمية مع إمكانية التوصيل المباشر بالشاشات.", price: "$450.00" },
  { img: A10, cat: "مستلزمات طبية", reviews: "(92)", title: "جهاز ضغط إلكتروني ذكي", desc: "دقة متناهية وسهولة في الاستخدام مع ذاكرة تخزين للقراءات.", price: "$120.00", fav: true },
  { img: A38, cat: "أثاث طبي", reviews: "(12)", title: "سرير فحص طبي هيدروليكي", desc: "سرير فحص متطور قابل للتعديل لتوفير أقصى درجات الراحة.", price: "$890.00" },
  { img: A39, cat: "أجهزة مخبرية", reviews: "(31)", title: "طقم أواني زجاجية للمختبر", desc: "طقم متكامل من زجاج البوروسيليكات المقاوم للحرارة والتفاعلات.", price: "$215.00" },
  { img: A40, cat: "أدوات تعليمية", reviews: "(76)", title: "نموذج هيكل عظمي تشريحي", desc: "نموذج بالحجم الطبيعي مفصل بدقة للأغراض التعليمية والطبية.", price: "$325.00" },
];

export default function StorePage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1320px] px-4 lg:px-8 py-12">
        <div className="grid lg:grid-cols-[260px_1fr] gap-8">
          {/* Sidebar */}
          <aside className="space-y-6 order-2 lg:order-1">
            <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-5">
              <h3 className="flex items-center gap-2 font-extrabold text-[#0B3B36] text-[15px]"><Icon name="filter" className="w-4.5 h-4.5" />التصنيفات</h3>
              <ul className="mt-4 space-y-3 text-[14px]">
                {["جميع المنتجات", "مستلزمات طبية", "أدوات تعليمية", "أجهزة مخبرية", "أثاث طبي"].map((c, i) => (
                  <li key={c} className="flex items-center gap-2.5 cursor-pointer">
                    <span className={`w-4.5 h-4.5 rounded-full border-2 inline-flex items-center justify-center ${i === 0 ? "border-[#0B3B36]" : "border-black/20"}`}>{i === 0 && <span className="w-2 h-2 rounded-full bg-[#0B3B36]" />}</span>
                    <span className={i === 0 ? "font-bold text-[#0B3B36]" : "text-neutral-600"}>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-5">
              <h3 className="flex items-center gap-2 font-extrabold text-[#0B3B36] text-[15px]"><Icon name="tag" className="w-4.5 h-4.5" />نطاق السعر</h3>
              <div className="mt-4 h-1.5 rounded-full bg-[#D9EDDF] relative"><span className="absolute top-1/2 -translate-y-1/2 right-1/3 w-4 h-4 rounded-full bg-[#0B3B36] shadow cursor-pointer" /></div>
              <div className="mt-2 flex justify-between text-[12px] text-neutral-500" dir="ltr"><span>$0</span><span>$1000</span></div>
              <div className="mt-3 flex gap-2">
                <input className="w-1/2 h-10 rounded-lg border border-black/10 text-sm text-center outline-none" placeholder="من" />
                <input className="w-1/2 h-10 rounded-lg border border-black/10 text-sm text-center outline-none" placeholder="إلى" />
              </div>
            </div>
            <div className="rounded-2xl bg-[#0B3B36] p-6 text-center">
              <span className="mx-auto w-11 h-11 rounded-full bg-white/10 text-[#7FC8A9] inline-flex items-center justify-center"><Icon name="shieldCheck" className="w-5.5 h-5.5" /></span>
              <h3 className="mt-3 font-extrabold text-white">ضمان الجودة</h3>
              <p className="mt-2 text-[12px] leading-6 text-white/65">جميع منتجاتنا معتمدة طبياً وتخضع لأعلى معايير الجودة العالمية.</p>
              <Link href="/contact" className="mt-4 block rounded-xl border border-white/30 text-white text-[13px] font-bold py-2.5 hover:bg-white/10 transition">اتصل بنا</Link>
            </div>
          </aside>

          {/* Grid */}
          <div className="order-1 lg:order-2">
            <div className="flex items-center justify-between text-[13.5px] text-neutral-500">
              <span>عرض 12 من أصل 48 منتج</span>
              <span className="inline-flex items-center gap-2 font-semibold text-[#0B3B36]">ترتيب حسب: <span className="cursor-pointer inline-flex items-center gap-1">الأحدث <Icon name="filter" className="w-3.5 h-3.5" /></span></span>
            </div>
            <div className="mt-6 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {PRODUCTS.map((p) => (
                <article key={p.title} className="rounded-3xl border border-black/5 bg-white shadow-sm overflow-hidden">
                  <div className="relative">
                    <Link href="/store/product"><img src={p.img} alt="" className="w-full h-48 object-cover" /></Link>
                    <span className={`absolute top-3 left-3 w-9 h-9 rounded-full bg-white shadow inline-flex items-center justify-center cursor-pointer ${p.fav ? "text-red-500" : "text-neutral-400"}`}><Icon name="heart" className="w-4.5 h-4.5" /></span>
                    <span className="absolute top-3 right-3 rounded-lg bg-[#0B3B36]/90 text-white text-[11px] font-bold px-2.5 py-1">{p.cat}</span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-[12px] text-neutral-400 justify-end"><span>{p.reviews}</span><span className="text-[#F5B301] tracking-tighter">★★★★★</span></div>
                    <h3 className="mt-1 font-bold text-[16px] text-[#0B3B36]"><Link href="/store/product">{p.title}</Link></h3>
                    <p className="mt-1.5 text-[12px] leading-6 text-neutral-500">{p.desc}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <button className="rounded-xl bg-[#7FC8A9] text-[#0B3B36] font-bold text-[13px] px-4 h-10 inline-flex items-center gap-1.5 hover:bg-[#6cb899] transition"><Icon name="cart" className="w-4 h-4" />أضف للسلة</button>
                      <span className="font-extrabold text-[#0B3B36] text-[17px]" dir="ltr">{p.price}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-10 flex justify-center items-center gap-2">
              <span className="w-10 h-10 rounded-xl border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&rsaquo;</span>
              <span className="w-10 h-10 rounded-xl border border-black/10 inline-flex items-center justify-center text-neutral-600 cursor-pointer">٣</span>
              <span className="w-10 h-10 rounded-xl border border-black/10 inline-flex items-center justify-center text-neutral-600 cursor-pointer">٢</span>
              <span className="w-10 h-10 rounded-xl bg-[#0B3B36] text-white font-bold inline-flex items-center justify-center cursor-pointer">١</span>
              <span className="w-10 h-10 rounded-xl border border-black/10 inline-flex items-center justify-center text-neutral-500 cursor-pointer">&lsaquo;</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
