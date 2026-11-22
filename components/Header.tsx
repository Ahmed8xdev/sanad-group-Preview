"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getCart, cartCount } from "@/lib/cart";
import HeaderSearch from "@/components/HeaderSearch";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/#services", label: "الخدمات" },
  { href: "/store", label: "السوق" },
  { href: "/courses", label: "التعليم" },
  { href: "/medical-card", label: "البطاقة الطبية", xl: true },
  { href: "/contact", label: "تواصل معنا", xl: true },
  { href: "/admin", label: "لوحة التحكم" },
];
const MORE = [
  { href: "/account", label: "حسابي" },
  { href: "/org", label: "لوحة المنظمة" },
  { href: "/youm-alkheir", label: "يوم الخير" },
];

const btn = "w-10 h-10 shrink-0 rounded-xl bg-neutral-100 inline-flex items-center justify-center text-neutral-600 hover:text-[#0B3B36] relative";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const [notes, setNotes] = useState([
    { id: 1, text: "تم تأكيد طلبك رقم SN-2041", read: false },
    { id: 2, text: "دورة جديدة متاحة: الإسعافات الأولية", read: false },
    { id: 3, text: "تم تحديث بياناتك الطبية", read: true },
  ]);
  const [nOpen, setNOpen] = useState(false);
  const [sOpen, setSOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const unread = notes.filter((n) => !n.read).length;
  useEffect(() => {
    const sync = () => setCount(cartCount(getCart()));
    sync();
    window.addEventListener("snad-cart", sync);
    return () => window.removeEventListener("snad-cart", sync);
  }, []);
  useEffect(() => { setOpen(false); setNOpen(false); setSOpen(false); setMoreOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);
  const isActive = (h: string) => (h === "/" ? pathname === "/" : !h.includes("#") && (pathname === h || pathname.startsWith(h + "/")));

  return (
    <header dir="rtl" className="sticky top-0 z-50 bg-white border-b border-black/5">
      <div className="mx-auto max-w-[1320px] px-4 lg:px-8 h-[68px] flex items-center gap-3 lg:gap-6">
        <Link href="/" className="shrink-0" aria-label="Sanad Group">
          <img src="/logo-dark.png" alt="Sanad Group" className="h-8 lg:h-10" />
        </Link>
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[14px] xl:text-[15px] font-medium text-neutral-700 mr-2 whitespace-nowrap">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className={`${(n as any).xl ? "hidden xl:inline" : ""} ${isActive(n.href) ? "text-[#0B3B36] font-bold border-b-2 border-[#0B3B36] pb-1" : "hover:text-[#0B3B36] transition-colors"}`}>
              {n.label}
            </Link>
          ))}
        <div className="relative xl:hidden">
            <button onClick={() => setMoreOpen((o) => !o)} aria-expanded={moreOpen} className="inline-flex items-center gap-1 hover:text-[#0B3B36]">المزيد <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg></button>
            {moreOpen && (
              <div className="absolute right-0 top-9 w-44 rounded-2xl border border-black/5 bg-white shadow-lg p-1.5 z-50">
                {NAV.filter((n) => (n as any).xl).map((n) => (
                  <Link key={n.label} href={n.href} className="block rounded-xl px-3 py-2.5 text-[14px] font-semibold text-neutral-700 hover:bg-[#F5FAF7] hover:text-[#0B3B36]">{n.label}</Link>
                ))}
              </div>
            )}
          </div>
        </nav>
        <div className="flex-1" />
        <HeaderSearch className="hidden 2xl:block w-[260px] shrink-0" />
        <button onClick={() => setSOpen((o) => !o)} aria-label="بحث" aria-expanded={sOpen} className={`${btn} hidden lg:inline-flex 2xl:hidden`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.3-4.3" /></svg>
        </button>
        <div className="relative hidden lg:block">
          <button onClick={() => setNOpen((o) => !o)} aria-label="الإشعارات" aria-expanded={nOpen} className={btn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg>
            {unread > 0 && <span className="absolute top-2 left-2.5 w-2 h-2 rounded-full bg-red-500" />}
          </button>
          {nOpen && (
            <div className="absolute left-0 top-12 w-72 rounded-2xl border border-black/5 bg-white shadow-lg p-2 z-50">
              <div className="flex items-center justify-between px-3 py-2"><b className="text-[13px] text-[#0B3B36]">الإشعارات</b><button onClick={() => setNotes((p) => p.map((n) => ({ ...n, read: true })))} className="text-[12px] text-[#4CAF7D] font-semibold">تحديد الكل كمقروء</button></div>
              {notes.map((n) => (
                <button key={n.id} onClick={() => setNotes((p) => p.map((x) => (x.id === n.id ? { ...x, read: true } : x)))} className={`w-full text-right rounded-xl px-3 py-2.5 text-[13px] ${n.read ? "text-neutral-500" : "bg-[#F5FAF7] text-[#0B3B36] font-semibold"}`}>{n.text}</button>
              ))}
            </div>
          )}
        </div>
        <Link href="/store/cart" aria-label="السلة" className={btn}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          {count > 0 && <span className="absolute -top-1 -right-1 min-w-4.5 h-4.5 px-1 rounded-full bg-[#0B3B36] text-white text-[10px] font-bold inline-flex items-center justify-center">{count}</span>}
        </Link>
        <Link href="/login" className="hidden sm:inline-flex shrink-0 rounded-xl bg-[#0B3B36] text-white text-sm font-semibold px-6 h-10 items-center hover:bg-[#14524A] transition-colors">
          تسجيل الدخول
        </Link>
        <button onClick={() => setOpen((o) => !o)} aria-label="القائمة" aria-expanded={open} className={`${btn} lg:hidden`}>
          {open ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          )}
        </button>
      </div>

      {sOpen && (
        <div className="hidden lg:block 2xl:hidden border-t border-black/5 bg-white">
          <div className="mx-auto max-w-[1320px] px-8 py-3"><HeaderSearch autoFocus onNavigate={() => setSOpen(false)} /></div>
        </div>
      )}
      {open && (
        <div className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 z-40">
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />
          <div className="relative bg-white border-b border-black/5 shadow-xl max-h-full overflow-auto p-4 space-y-4 rounded-b-3xl">
            <HeaderSearch onNavigate={() => setOpen(false)} />
            <nav className="grid gap-1">
              {NAV.map((n) => (
                <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className={`rounded-xl px-4 py-3 text-[15px] font-semibold ${isActive(n.href) ? "bg-[#0B3B36] text-white" : "text-neutral-700 hover:bg-[#F5FAF7]"}`}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="border-t border-black/5 pt-3 grid gap-1">
              {MORE.map((n) => (
                <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-2.5 text-[14px] font-medium text-neutral-600 hover:bg-[#F5FAF7]">{n.label}</Link>
              ))}
              <button onClick={() => setNotes((p) => p.map((x) => ({ ...x, read: true })))} className="rounded-xl px-4 py-2.5 text-[14px] font-medium text-neutral-600 hover:bg-[#F5FAF7] flex items-center justify-between"><span>الإشعارات</span><span className="text-[12px] text-neutral-400">{unread > 0 ? `${unread} جديد (اضغط للتحديد كمقروء)` : "لا جديد"}</span></button>
            </div>
            <Link href="/login" onClick={() => setOpen(false)} className="flex rounded-xl bg-[#0B3B36] text-white text-[15px] font-semibold h-12 items-center justify-center">تسجيل الدخول</Link>
          </div>
        </div>
      )}
    </header>
  );
}
