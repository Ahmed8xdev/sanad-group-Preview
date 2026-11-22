import { ContentGate } from "@/components/Skeleton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import Link from "next/link";

const NAV = [
  { href: "/org", icon: "grid", label: "الرئيسية" },
  { href: "/org/events", icon: "calcheck", label: "إدارة فعاليات يوم الخير" },
  { href: "/org/volunteers", icon: "users", label: "قائمة المتطوعين" },
  { href: "/org/patients", icon: "bookmed", label: "قائمة المرضى" },
  { href: "/org/reports", icon: "chart", label: "التقارير والإحصائيات" },
  { href: "/org/settings", icon: "settings", label: "إعدادات النظام" },
];

export default function OrgShell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-[1440px] flex items-start">
        <aside className="hidden lg:flex w-[250px] shrink-0 flex-col border-l border-black/5 min-h-[70vh] py-8 px-4">
          <nav className="space-y-1.5 flex-1">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[14px] font-semibold transition ${active === n.label ? "bg-[#0B3B36] text-white" : "text-neutral-600 hover:bg-[#F5FAF7]"}`}>
                <Icon name={n.icon} className="w-5 h-5" />{n.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="flex-1 px-4 lg:px-10 py-10 min-w-0"><ContentGate>{children}</ContentGate></main>
      </div>
      <Footer />
    </>
  );
}
