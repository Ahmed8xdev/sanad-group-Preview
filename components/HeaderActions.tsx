"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getCart, cartCount } from "@/lib/cart";
import { toast } from "@/components/Toaster";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/#services", label: "الخدمات" },
  { href: "/store", label: "السوق" },
  { href: "/courses", label: "التعليم" },
  { href: "/admin", label: "لوحة التحكم" },
];

export default function HeaderActions() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const sync = () => setCount(cartCount(getCart()));
    sync();
    window.addEventListener("snad-cart", sync);
    return () => window.removeEventListener("snad-cart", sync);
  }, []);
  return (
    <>
      <button onClick={() => toast("لا توجد إشعارات جديدة حالياً")} aria-label="الإشعارات" className="w-9 h-9 lg:w-10 lg:h-10 shrink-0 rounded-xl bg-neutral-100 inline-flex items-center justify-center text-neutral-600 hover:text-[#0B3B36] relative">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg>
        <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-red-500" />
      </button>
      <Link href="/store/cart" aria-label="السلة" className="hidden sm:inline-flex w-9 h-9 lg:w-10 lg:h-10 shrink-0 rounded-xl bg-neutral-100 items-center justify-center text-neutral-600 hover:text-[#0B3B36] relative">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 01-8 0"/></svg>
        {count > 0 && <span className="absolute -top-1 -left-1 min-w-4.5 h-4.5 px-1 rounded-full bg-[#0B3B36] text-white text-[10px] font-bold inline-flex items-center justify-center">{count}</span>}
      </Link>
      <button onClick={() => toast("خدمة المحادثة المباشرة ستتوفر قريباً")} aria-label="المحادثة" className="hidden sm:inline-flex w-9 h-9 lg:w-10 lg:h-10 shrink-0 rounded-xl bg-neutral-100 items-center justify-center text-neutral-600 hover:text-[#0B3B36]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
      </button>
      <div className="relative lg:hidden">
        <button onClick={() => setOpen((o) => !o)} aria-label="القائمة" className="w-9 h-9 shrink-0 rounded-xl bg-neutral-100 inline-flex items-center justify-center text-neutral-700">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
        {open && (
          <div className="absolute left-0 top-12 w-52 rounded-2xl border border-black/5 bg-white shadow-lg p-2 z-50">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-2.5 text-[14px] font-semibold text-neutral-700 hover:bg-[#F5FAF7] hover:text-[#0B3B36]">
                {n.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
