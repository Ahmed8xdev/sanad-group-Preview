import Link from "next/link";
import { Icon } from "./Icon";

export default function Footer() {
  return (
    <footer className="bg-[#0B3B36] text-white">
      <div className="mx-auto max-w-[1320px] px-4 lg:px-8 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/logo-white.png" alt="Sanad Group" className="h-11 mb-5" />
          <p className="text-[13px] leading-7 text-white/65">
            نحن ملتزمون بتوفير أفضل الحلول الطبية والتعليمية لعملائنا في جميع أنحاء المنطقة، مع التركيز على الجودة والابتكار.
          </p>
          <div className="flex gap-3 mt-5">
            <span className="w-9 h-9 rounded-full bg-white/10 inline-flex items-center justify-center text-sm font-bold">f</span>
            <span className="w-9 h-9 rounded-full bg-white/10 inline-flex items-center justify-center text-sm">@</span>
            <span className="w-9 h-9 rounded-full bg-white/10 inline-flex items-center justify-center text-sm">▶</span>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-5 text-[15px]"><span className="text-[#7FC8A9] ml-2">|</span>روابط سريعة</h4>
          <ul className="space-y-2.5 text-[13px] text-white/65">
            <li><Link href="/" className="hover:text-white">الرئيسية</Link></li>
            <li><Link href="/#services" className="hover:text-white">الخدمات</Link></li>
            <li><Link href="/youm-alkheir" className="hover:text-white">من نحن</Link></li>
            <li><Link href="/contact" className="hover:text-white">اتصل بنا</Link></li>
            <li><Link href="/contact" className="hover:text-white">الأسئلة الشائعة</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-5 text-[15px]"><span className="text-[#7FC8A9] ml-2">|</span>التصنيفات</h4>
          <ul className="space-y-2.5 text-[13px] text-white/65">
            <li>مستلزمات طبية</li>
            <li>أدوات تعليمية</li>
            <li>أجهزة مخبرية</li>
            <li>أثاث عيادات</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-5 text-[15px]"><span className="text-[#7FC8A9] ml-2">|</span>تواصل معنا</h4>
          <ul className="space-y-3.5 text-[13px] text-white/65">
            <li className="flex gap-2"><Icon name="pin" className="w-4 h-4 mt-1 shrink-0 text-[#7FC8A9]" />شارع الملك فهد، حي المروج، الرياض، المملكة العربية السعودية</li>
            <li className="flex gap-2 items-center"><Icon name="phone" className="w-4 h-4 shrink-0 text-[#7FC8A9]" /><span dir="ltr">+966 50 000 0000</span></li>
            <li className="flex gap-2 items-center"><Icon name="mail" className="w-4 h-4 shrink-0 text-[#7FC8A9]" />info@sndgroup.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1320px] px-4 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-white/45">
          <span>© 2024 سند جروب (SND Group). جميع الحقوق محفوظة.</span>
          <span className="flex gap-8"><span>سياسة الخصوصية</span><span>الشروط والأحكام</span></span>
        </div>
      </div>
    </footer>
  );
}
