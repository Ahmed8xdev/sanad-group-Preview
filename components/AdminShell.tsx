import { ContentGate } from "@/components/Skeleton";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import Link from "next/link";

const NAV = [
  { href: "/admin", icon: "grid", label: "لوحة التحكم" },
  { href: "/admin/users", icon: "user", label: "المستخدمون" },
  { href: "/admin/providers", icon: "store", label: "المزودون (البائعون)" },
  { href: "/admin/products", icon: "box", label: "المنتجات و الدورات التدريبية" },
  { href: "/admin/events", icon: "heart", label: "الفعاليات الخيرية" },
  { href: "/admin/reports", icon: "chart", label: "التقارير التحليلية" },
];

export default function AdminShell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-[1440px] flex items-start">
        <aside className="hidden lg:flex w-[250px] shrink-0 flex-col border-l border-black/5 min-h-[70vh] py-8 px-4">
          <nav className="space-y-1.5 flex-1">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[14px] font-semibold transition ${active === n.href ? "bg-[#0B3B36] text-white" : "text-neutral-600 hover:bg-[#F5FAF7]"}`}>
                <Icon name={n.icon} className="w-5 h-5" />{n.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 rounded-2xl bg-[#F5FAF7] p-4 flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-[#F5B301]/25 inline-flex items-center justify-center"><Icon name="user" className="w-5 h-5 text-[#0B3B36]" /></span>
            <div className="flex-1"><p className="text-[13.5px] font-bold text-[#0B3B36]">أحمد علي</p><p className="text-[11px] text-neutral-500">مدير النظام الرئيسي</p></div>
            <Icon name="logout" className="w-4.5 h-4.5 text-neutral-400" />
          </div>
        </aside>
        <main className="flex-1 px-4 lg:px-10 py-10 min-w-0"><ContentGate>{children}</ContentGate></main>
      </div>
      <Footer />
    </>
  );
}
