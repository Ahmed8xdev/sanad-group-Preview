import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { A67, A51 } from "@/lib/assets";

const INFO = [
  { icon: "pin", title: "العنوان الرئيسي", lines: ["طريق الملك فهد، حي المريع، الرياض 12613،", "المملكة العربية السعودية"] },
  { icon: "phone", title: "رقم الهاتف", lines: ["+966 11 123 4567", "+966 50 987 6543"], ltr: true },
  { icon: "mail", title: "البريد الإلكتروني", lines: ["support@sanadgroup.com", "info@sanadgroup.com"] },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden">
          <img src={A67} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#14524A]/80" />
          <div className="relative mx-auto max-w-[1320px] px-4 lg:px-8 py-28 text-center">
            <h1 className="text-[36px] lg:text-[48px] font-extrabold text-white">نحن هنا للمساعدة</h1>
            <p className="mt-5 text-white/85 text-[15px] leading-8 max-w-2xl mx-auto">
              فريقنا المتخصص مستعد للإجابة على جميع استفساراتكم وتقديم الدعم الطبي اللازم لضمان راحتكم وسلامتكم.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-4 lg:px-8 py-20 grid lg:grid-cols-2 gap-10">
          {/* Form (right in RTL) */}
          <div className="rounded-3xl border border-black/5 bg-white shadow-sm p-8">
            <h2 className="text-[24px] font-extrabold text-[#0B3B36]">أرسل لنا رسالة</h2>
            <form className="mt-6 space-y-5" onSubmit={undefined}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-semibold text-neutral-700 mb-2">الاسم الكامل</label>
                  <input className="w-full h-12 rounded-xl bg-[#F8F6F2] px-4 text-sm outline-none focus:ring-2 ring-[#7FC8A9]" placeholder="مثال: محمد أحمد" />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-neutral-700 mb-2">البريد الإلكتروني</label>
                  <input dir="ltr" className="w-full h-12 rounded-xl bg-[#F8F6F2] px-4 text-sm outline-none focus:ring-2 ring-[#7FC8A9] text-left" placeholder="example@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-neutral-700 mb-2">الموضوع</label>
                <input className="w-full h-12 rounded-xl bg-[#F8F6F2] px-4 text-sm outline-none focus:ring-2 ring-[#7FC8A9]" placeholder="كيف يمكننا مساعدتك؟" />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-neutral-700 mb-2">الرسالة</label>
                <textarea rows={6} className="w-full rounded-xl bg-[#F8F6F2] p-4 text-sm outline-none focus:ring-2 ring-[#7FC8A9] resize-none" placeholder="اكتب تفاصيل استفسارك هنا..." />
              </div>
              <button type="button" className="w-full sm:w-auto rounded-xl bg-[#0B3B36] text-white font-bold px-10 h-12 inline-flex items-center justify-center gap-2 hover:bg-[#14524A] transition">
                إرسال الرسالة <span className="text-[#7FC8A9]">▷</span>
              </button>
            </form>
          </div>

          {/* Info */}
          <div>
            <h2 className="text-[24px] font-extrabold text-[#0B3B36]">معلومات التواصل</h2>
            <div className="mt-6 space-y-4">
              {INFO.map((c) => (
                <div key={c.title} className="rounded-2xl border border-black/5 bg-white p-5 flex items-center gap-4">
                  <span className="w-11 h-11 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center shrink-0"><Icon name={c.icon} className="w-5 h-5" /></span>
                  <div>
                    <h3 className="font-bold text-[15px] text-[#0B3B36]">{c.title}</h3>
                    {c.lines.map((l) => (
                      <p key={l} dir={c.ltr ? "ltr" : undefined} className={`text-[13px] text-neutral-500 mt-0.5 ${c.ltr ? "text-right" : ""}`}>{l}</p>
                    ))}
                  </div>
                </div>
              ))}
              <div className="rounded-2xl border border-black/5 bg-white p-5 flex items-center gap-4">
                <span className="w-11 h-11 rounded-xl bg-[#D9EDDF] text-[#0B3B36] inline-flex items-center justify-center shrink-0"><Icon name="chat" className="w-5 h-5" /></span>
                <div>
                  <h3 className="font-bold text-[15px] text-[#0B3B36]">قنوات التواصل الاجتماعي</h3>
                  <div className="flex gap-3 mt-2 text-[#0B3B36]">
                    <span className="text-sm">🌐</span>
                    <span className="font-bold text-sm">@</span>
                    <Icon name="chat" className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="bg-[#D9EDDF] py-16">
          <div className="mx-auto max-w-[1200px] px-4 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden shadow-lg">
              <img src={A51} alt="موقع مقر مجموعة سند" className="w-full object-cover max-h-[420px]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Icon name="pin" className="w-8 h-8 text-[#0B3B36] mx-auto" />
                  <span className="mt-1 inline-block rounded-lg bg-white px-4 py-1.5 text-[12px] font-bold text-[#0B3B36] shadow">مقر مجموعة سند الرئيسي</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
