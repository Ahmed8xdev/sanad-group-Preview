"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import Link from "next/link";
import { useEffect, useState } from "react";
import { A10, A11, A12 } from "@/lib/assets";
import { getCart, setCart, cartCount, fmt, type CartItem } from "@/lib/cart";
import AddToCart from "@/components/AddToCart";
import { toast } from "@/components/Toaster";

const ALSO = [
  { id: "SN-A10", num: 120, img: A10, cat: "مستلزمات طبية", reviews: "(92)", title: "جهاز ضغط إلكتروني ذكي", price: "$120.00" },
  { id: "SN-A11", num: 450, img: A11, cat: "أدوات تعليمية", reviews: "(45)", title: "مجهر تعليمي رقمي HD", price: "$450.00" },
  { id: "SN-A12", num: 189, img: A12, cat: "مستلزمات طبية", reviews: "(128)", title: "سماعة طبية احترافية Pro-X", price: "$189.00" },
];

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);
  const [codeMsg, setCodeMsg] = useState("");
  useEffect(() => {
    setItems(getCart());
    setReady(true);
  }, []);
  const update = (next: CartItem[]) => {
    setItems(next);
    setCart(next);
  };
  const qty = (id: string, d: number) => update(items.map((it) => (it.id === id ? { ...it, qty: Math.max(1, it.qty + d) } : it)));
  const remove = (id: string) => {
    update(items.filter((it) => it.id !== id));
    toast("تمت إزالة المنتج من السلة");
  };
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const discount = Math.round(subtotal * 0.039669 * 100) / 100;
  const coupon = applied ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const total = subtotal - discount - coupon;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1320px] px-4 lg:px-8 py-12">
        <h1 className="text-[30px] font-extrabold text-[#0B3B36]">سلة التسوق</h1>
        <p className="mt-1 text-neutral-500 text-[14px]">لديك {ready ? String(cartCount(items)).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]) : "٢"} عنصر في سلتك</p>
        <div className="mt-8 grid lg:grid-cols-[1fr_380px] gap-8 items-start">
          <div className="space-y-4">
            {ready && items.length === 0 && (
              <div className="rounded-2xl border border-black/5 bg-white shadow-sm p-10 text-center">
                <p className="font-bold text-[#0B3B36] text-[17px]">سلتك فارغة</p>
                <p className="mt-1 text-[13.5px] text-neutral-500">تصفح المتجر وأضف ما يعجبك</p>
                <Link href="/store" className="mt-5 inline-block rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-bold px-6 py-3">تصفح المتجر</Link>
              </div>
            )}
            {items.map((it) => (
              <div key={it.id} className="rounded-2xl border border-black/5 bg-white shadow-sm p-4 flex items-center gap-4">
                <img src={it.img} alt="" className="w-24 h-24 rounded-xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-bold text-[#0B3B36]">{it.title}</h3>
                  {it.variant && <p className="text-[12.5px] text-neutral-500 mt-0.5">{it.variant}</p>}
                  <div className="mt-3 flex items-center gap-4">
                    <div className="h-9 rounded-lg border border-black/10 inline-flex items-center">
                      <button onClick={() => qty(it.id, -1)} className="w-9 h-full font-bold text-[#0B3B36]">−</button>
                      <span className="w-7 text-center font-bold text-[#0B3B36] text-sm">{it.qty}</span>
                      <button onClick={() => qty(it.id, 1)} className="w-9 h-full font-bold text-[#0B3B36]">+</button>
                    </div>
                    <button onClick={() => remove(it.id)} className="text-[12.5px] text-red-500 inline-flex items-center gap-1 hover:underline"><Icon name="heart" className="w-3.5 h-3.5" />إزالة</button>
                  </div>
                </div>
                <span className="font-extrabold text-[#0B3B36] text-[17px]" dir="ltr">{fmt(it.price)}</span>
              </div>
            ))}
            <div className="rounded-2xl bg-[#D9EDDF] p-4 flex items-center gap-3 text-[13.5px] font-semibold text-[#0B3B36]">
              <Icon name="percent" className="w-5 h-5" />احصل على خصم 10٪ إضافي لبطاقات البنك الفيدرالي
            </div>
          </div>
          <aside className="rounded-2xl border border-black/5 bg-white shadow-sm p-6">
            <h2 className="font-extrabold text-[#0B3B36] text-[17px]">ملخص الطلب</h2>
            <div className="mt-4 flex gap-2">
              <input value={code} onChange={(e) => setCode(e.target.value)} className="flex-1 h-11 rounded-xl border border-black/10 px-4 text-sm outline-none" placeholder="أدخل الرمز هنا (جرّب SANAD10)" dir="ltr" />
              <button onClick={() => { const ok = code.trim().toUpperCase() === "SANAD10"; setApplied(ok); setCodeMsg(ok ? "تم تطبيق خصم ١٠٪ إضافي" : "الرمز غير صحيح"); }} className="h-11 px-5 rounded-xl bg-[#0B3B36] text-white text-[13px] font-bold">تطبيق</button>
            </div>
            {codeMsg && <p className={`mt-2 text-[12.5px] font-semibold ${applied ? "text-[#4CAF7D]" : "text-red-500"}`}>{codeMsg}</p>}
            <dl className="mt-5 space-y-3 text-[14px]">
              <div className="flex justify-between"><dt className="text-neutral-500">المجموع الفرعي</dt><dd className="font-bold text-[#0B3B36]" dir="ltr">{fmt(subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">الشحن</dt><dd className="font-bold text-[#7FC8A9]">مجاني</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">الخصم</dt><dd className="font-bold text-red-500" dir="ltr">-{fmt(discount)}</dd></div>
              {applied && <div className="flex justify-between"><dt className="text-neutral-500">كود SANAD10</dt><dd className="font-bold text-red-500" dir="ltr">-{fmt(coupon)}</dd></div>}
              <div className="border-t border-black/5 pt-3 flex justify-between"><dt className="font-extrabold text-[#0B3B36]">الإجمالي</dt><dd className="font-extrabold text-[#0B3B36] text-[18px]" dir="ltr">{fmt(total)}</dd></div>
            </dl>
            <p className="mt-3 text-[12.5px] text-neutral-500 flex items-center gap-1.5"><Icon name="zap" className="w-4 h-4 text-[#7FC8A9]" />موعد التوصيل المتوقع 1 فبراير ٢٠٢٣</p>
            <Link href="/store/checkout" className="mt-5 block text-center rounded-xl bg-[#0B3B36] text-white font-bold py-3.5 hover:bg-[#0d4a43] transition">متابعة الدفع ←</Link>
            <Link href="/store" className="mt-3 block text-center text-[13px] text-neutral-500 hover:text-[#0B3B36]">مواصلة التسوق</Link>
          </aside>
        </div>

        <section className="mt-16">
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
                    <AddToCart compact id={p.id} title={p.title} price={p.num} img={p.img} />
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
