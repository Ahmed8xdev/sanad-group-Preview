import Link from "next/link";

const NAV = [
  { href: "/", label: "الرئيسية", active: true },
  { href: "/#services", label: "الخدمات" },
  { href: "/store", label: "السوق" },
  { href: "/courses", label: "التعليم" },
  { href: "/admin", label: "لوحة التحكم" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-black/5">
      <div className="mx-auto max-w-[1320px] px-3 lg:px-8 h-[68px] flex items-center gap-3 lg:gap-5 overflow-hidden">
        <Link
          href="/login"
          className="shrink-0 rounded-xl bg-[#0B3B36] text-white text-[13px] lg:text-sm font-semibold px-4 lg:px-6 h-9 lg:h-10 inline-flex items-center hover:bg-[#14524A] transition-colors"
        >
          تسجيل الدخول
        </Link>
        <nav className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-neutral-700">
          {NAV.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className={
                n.active
                  ? "text-[#0B3B36] font-bold border-b-2 border-[#0B3B36] pb-1"
                  : "hover:text-[#0B3B36] transition-colors"
              }
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex-1" />
        <div className="hidden md:block relative w-[240px]">
          <input
            type="search"
            placeholder="ابحث عن خدمة أو منتج..."
            className="w-full h-10 rounded-xl bg-neutral-100 px-4 pl-10 text-[13px] outline-none placeholder:text-neutral-400"
          />
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>
        </div>
        <button aria-label="الإشعارات" className="w-9 h-9 lg:w-10 lg:h-10 shrink-0 rounded-xl bg-neutral-100 inline-flex items-center justify-center text-neutral-600 hover:text-[#0B3B36] relative">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg>
          <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-red-500" />
        </button>
        <button aria-label="السلة" className="hidden sm:inline-flex w-9 h-9 lg:w-10 lg:h-10 shrink-0 rounded-xl bg-neutral-100 items-center justify-center text-neutral-600 hover:text-[#0B3B36]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 01-8 0"/></svg>
        </button>
        <button aria-label="المحادثة" className="hidden sm:inline-flex w-9 h-9 lg:w-10 lg:h-10 shrink-0 rounded-xl bg-neutral-100 items-center justify-center text-neutral-600 hover:text-[#0B3B36]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
        </button>
        <Link href="/" className="shrink-0">
          <img src="/logo.svg" alt="Sanad Group" className="h-8 lg:h-10" />
        </Link>
      </div>
    </header>
  );
}
