import Link from "next/link";
import HeaderActions from "@/components/HeaderActions";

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
        <HeaderActions />
        <Link href="/" className="shrink-0">
          <img src="/logo-dark.png" alt="Sanad Group" className="h-8 lg:h-10" />
        </Link>
      </div>
    </header>
  );
}
