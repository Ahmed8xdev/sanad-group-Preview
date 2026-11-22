export type SearchItem = { href: string; title: string; group: string; keywords: string };

export const SEARCH_INDEX: SearchItem[] = [
  { href: "/", title: "الرئيسية", group: "صفحات", keywords: "home سند الرئيسية البداية" },
  { href: "/#services", title: "الخدمات", group: "صفحات", keywords: "خدمات services طبي تعليم" },
  { href: "/store", title: "السوق الطبي", group: "المتجر", keywords: "متجر سوق منتجات سماعة اجهزة طبية store shop" },
  { href: "/store/cart", title: "سلة المشتريات", group: "المتجر", keywords: "سلة عربة شراء cart" },
  { href: "/store/checkout", title: "إتمام الطلب", group: "المتجر", keywords: "دفع checkout طلب" },
  { href: "/courses", title: "التعليم", group: "التعليم", keywords: "تعليم دورات courses تدريب" },
  { href: "/courses/catalog", title: "كتالوج الدورات", group: "التعليم", keywords: "دورات كتالوج تدريب شهادات catalog" },
  { href: "/medical-card", title: "البطاقة الطبية", group: "خدماتي", keywords: "بطاقة طبية كارت صحي medical card" },
  { href: "/youm-alkheir", title: "يوم الخير", group: "خدمات", keywords: "يوم الخير تبرع فعاليات خير" },
  { href: "/contact", title: "تواصل معنا", group: "صفحات", keywords: "اتصال تواصل دعم contact" },
  { href: "/login", title: "تسجيل الدخول", group: "الحساب", keywords: "دخول تسجيل حساب login" },
  { href: "/account", title: "حسابي", group: "الحساب", keywords: "حساب لوحتي account" },
  { href: "/account/profile", title: "الملف الشخصي", group: "الحساب", keywords: "ملف شخصي بيانات profile" },
  { href: "/account/settings", title: "إعدادات الحساب", group: "الحساب", keywords: "إعدادات settings" },
  { href: "/admin", title: "لوحة التحكم", group: "الإدارة", keywords: "ادارة لوحة تحكم admin dashboard" },
  { href: "/admin/users", title: "إدارة المستخدمين", group: "الإدارة", keywords: "مستخدمين users" },
  { href: "/admin/events", title: "إدارة الفعاليات", group: "الإدارة", keywords: "فعاليات events" },
  { href: "/admin/products", title: "إدارة المنتجات", group: "الإدارة", keywords: "منتجات products" },
  { href: "/admin/providers", title: "مقدمو الخدمة", group: "الإدارة", keywords: "موردين مزودين providers" },
  { href: "/admin/reports", title: "تقارير الإدارة", group: "الإدارة", keywords: "تقارير reports احصائيات" },
  { href: "/org", title: "لوحة المنظمة", group: "المنظمة", keywords: "منظمة جمعية org" },
  { href: "/org/events", title: "فعاليات المنظمة", group: "المنظمة", keywords: "فعاليات events" },
  { href: "/org/courses", title: "دورات المنظمة", group: "المنظمة", keywords: "دورات courses" },
  { href: "/org/store", title: "متجر المنظمة", group: "المنظمة", keywords: "متجر منتجات store" },
  { href: "/org/volunteers", title: "المتطوعون", group: "المنظمة", keywords: "متطوعين volunteers" },
  { href: "/org/patients", title: "المرضى", group: "المنظمة", keywords: "مرضى patients" },
  { href: "/org/reports", title: "تقارير المنظمة", group: "المنظمة", keywords: "تقارير reports" },
  { href: "/org/settings", title: "إعدادات المنظمة", group: "المنظمة", keywords: "إعدادات settings" },
];

const norm = (s: string) =>
  s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");

export function searchSite(q: string, limit = 8): SearchItem[] {
  const t = norm(q.trim());
  if (!t) return [];
  const words = t.split(/\s+/);
  return SEARCH_INDEX.map((i) => {
    const title = norm(i.title), all = norm(i.title + " " + i.keywords + " " + i.group);
    if (!words.every((w) => all.includes(w))) return null;
    return { i, s: title.includes(t) ? 0 : title.startsWith(words[0]) ? 1 : 2 };
  }).filter(Boolean).sort((a, b) => a!.s - b!.s).slice(0, limit).map((x) => x!.i);
}
