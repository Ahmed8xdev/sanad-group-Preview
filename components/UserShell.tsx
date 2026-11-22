import { ContentGate } from "@/components/Skeleton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import Link from "next/link";

const NAV = [
  { href: "/account", icon: "grid", label: "لوحة التحكم" },
  { href: "/account/profile", icon: "user", label: "الملف الشخصي" },
  { href: "/courses/catalog", icon: "grad", label: "دوراتي التعليمية" },
  { href: "/store", icon: "bag", label: "طلبات المتجر" },
  { href: "/medical-card", icon: "card", label: "البطاقة الطبية" },
  { href: "/account/settings", icon: "settings", label: "الإعدادات" },
];

export default function UserShell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-[1440px] flex items-start">
        <aside className="hidden lg:flex w-[250px] shrink-0 flex-col border-l border-black/5 min-h-[70vh] py-8 px-4">
          <div className="px-2 pb-5 border-b border-black/5">
            <p className="font-extrabold text-[#0B3B36] text-[16px]">أحمد محمود</p>
            <span className="mt-1 inline-block rounded-full bg-[#D9EDDF] text-[#0B3B36] text-[11px] font-bold px-3 py-1">عضوية ذهبية متميزة</span>
          </div>
          <nav className="space-y-1.5 flex-1 mt-4">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[14px] font-semibold transition ${active === n.label ? "bg-[#0B3B36] text-white" : "text-neutral-600 hover:bg-[#F5FAF7]"}`}>
                <Icon name={n.icon} className="w-5 h-5" />{n.label}
              </Link>
            ))}
          </nav>
          <Link href="/login" className="flex items-center gap-3 rounded-xl px-4 py-3 text-[14px] font-semibold text-red-500 hover:bg-red-50 transition"><Icon name="logout" className="w-5 h-5" />تسجيل الخروج</Link>
        </aside>
        <main className="flex-1 px-4 lg:px-10 py-10 min-w-0"><ContentGate>{children}</ContentGate></main>
      </div>
      <Footer />
    </>
  );
}
