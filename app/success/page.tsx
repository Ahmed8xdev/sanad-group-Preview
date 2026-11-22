import Link from "next/link";
import { Icon } from "@/components/Icon";
import { A52, A58 } from "@/lib/assets";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-[#F8F6F2] py-12 px-4">
      <div className="mx-auto max-w-[820px] rounded-3xl bg-white shadow-lg px-6 lg:px-14 py-14">
        <div className="text-center">
          <span className="mx-auto w-20 h-20 rounded-full bg-[#4ADE80] inline-flex items-center justify-center shadow-lg"><Icon name="check" className="w-9 h-9 text-white" /></span>
          <h1 className="mt-6 text-[28px] font-extrabold text-[#0B3B36]">تم الدفع بنجاح!</h1>
          <p className="mt-2 text-neutral-500 text-[14px]">سيتم إرسال تفاصيل الطلب والفاتورة إلى بريدك الإلكتروني قريباً.</p>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="flex items-center gap-2 font-extrabold text-[#0B3B36] text-[16px]"><Icon name="file" className="w-4.5 h-4.5 text-[#7FC8A9]" />ملخص الطلب</h2>
            <dl className="mt-4 space-y-3 text-[14px]">
              <div className="flex justify-between"><dt className="text-neutral-500">رقم الطلب</dt><dd className="font-bold text-[#0B3B36]" dir="ltr">#SAN-98421</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">التاريخ</dt><dd className="font-semibold">24 مايو 2024</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">طريقة الدفع</dt><dd className="font-semibold">بطاقة مدى (****4432)</dd></div>
            </dl>
          </div>
          <div>
            <h2 className="flex items-center gap-2 font-extrabold text-[#0B3B36] text-[16px]"><Icon name="user" className="w-4.5 h-4.5 text-[#7FC8A9]" />بيانات المريض</h2>
            <dl className="mt-4 space-y-3 text-[14px]">
              <div className="flex justify-between"><dt className="text-neutral-500">الاسم</dt><dd className="font-semibold">أحمد عبد الله الغامدي</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">رقم الجوال</dt><dd className="font-semibold" dir="ltr">+966 50 123 4567</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">البريد الإلكتروني</dt><dd className="font-semibold" dir="ltr">ahmed.g@example.com</dd></div>
            </dl>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="flex items-center gap-2 font-extrabold text-[#0B3B36] text-[16px]"><Icon name="bag" className="w-4.5 h-4.5 text-[#7FC8A9]" />العناصر المشتراة</h2>
          <div className="mt-4 divide-y divide-black/5">
            {[
              { img: A52, name: "دورة الإنعاش القلبي الرئوي المتقدمة", meta: "دورة تدريبية معتمدة", price: "450.00 ر.س" },
              { img: A58, name: "مجموعة الإسعافات الأولية الاحترافية", meta: "منتج طبي", price: "120.00 ر.س" },
            ].map((it) => (
              <div key={it.name} className="flex items-center gap-4 py-4">
                <img src={it.img} alt="" className="w-14 h-14 rounded-xl object-cover" />
                <div className="flex-1"><div className="font-bold text-[14px] text-[#0B3B36]">{it.name}</div><div className="text-[12px] text-neutral-500">{it.meta}</div></div>
                <div className="font-bold text-[#7FC8A9] text-[15px]">{it.price}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t-2 border-dashed border-black/10 pt-4 flex justify-between items-center">
            <span className="font-extrabold text-[#0B3B36] text-[16px]">الإجمالي النهائي</span>
            <span className="font-extrabold text-[#0B3B36] text-[20px]">570.00 ر.س</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/account" className="flex-1 min-w-[220px] rounded-xl bg-[#0B3B36] text-white font-bold h-12 inline-flex items-center justify-center gap-2 hover:bg-[#14524A] transition"><Icon name="grid" className="w-4.5 h-4.5" />الذهاب إلى لوحة التحكم</Link>
          <Link href="/store" className="flex-1 min-w-[220px] rounded-xl border-2 border-[#0B3B36]/20 text-[#0B3B36] font-bold h-12 inline-flex items-center justify-center gap-2 hover:bg-[#F0F5F2] transition"><Icon name="cart" className="w-4.5 h-4.5" />متابعة التسوق</Link>
        </div>

        <div className="mt-6 flex justify-center gap-6 text-[13px] font-semibold text-[#0B3B36]">
          <span className="inline-flex items-center gap-1.5 cursor-pointer"><Icon name="download" className="w-4 h-4" />تحميل فاتورة الضريبة</span>
          <span className="text-black/10">|</span>
          <span className="inline-flex items-center gap-1.5 cursor-pointer"><Icon name="printer" className="w-4 h-4" />طباعة التفاصيل</span>
        </div>

        <div className="mt-8 border-t border-black/5 pt-6 text-center space-y-2">
          <div className="flex justify-center gap-6 text-[12px] text-neutral-500">
            <span className="inline-flex items-center gap-1"><Icon name="shield" className="w-4 h-4 text-[#7FC8A9]" />عملية دفع آمنة وموثقة</span>
            <span className="inline-flex items-center gap-1"><Icon name="shieldCheck" className="w-4 h-4 text-[#7FC8A9]" />معتمد من هيئة التخصصات الصحية</span>
          </div>
          <p className="text-[12px] text-neutral-400" dir="ltr">© 2024 Sanad Group. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </main>
  );
}
