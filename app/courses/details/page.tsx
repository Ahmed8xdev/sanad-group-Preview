"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { A52, A53, A54, A55, A56 } from "@/lib/assets";

const LEARN = ["تقييم وإدارة المرضى في حالات السكتة القلبية", "تطبيق خوارزميات ACLS المتقدمة", "إدارة متقدمة لمجرى الهواء", "التعامل مع السكتة الدماغية الحادة"];
const AUDIENCE = ["الأطباء بجميع تخصصاتهم", "الممرضون والممرضات", "طلاب كليات الطب في السنوات السريرية", "فنيو طب الطوارئ والمسعفون"];
const MODULES = [
  { t: "الموديول الأول: أساسيات الإنعاش", meta: "4 دروس • 120 دقيقة", lessons: [{ n: "مقدمة في دعم الحياة المتقدم", d: "15:00" }, { n: "أدوار الفريق الطبي والديناميكيات", d: "45:00" }] },
  { t: "الموديول الثاني: نظم القلب والتشخيص", meta: "6 دروس • 180 دقيقة", lessons: [] },
  { t: "الموديول الثالث: سيناريوهات متقدمة", meta: "8 دروس • 240 دقيقة", lessons: [] },
];
const RELATED = [
  { img: A56, cme: "CME 2.0", title: "أساسيات الإنعاش القلبي الرئوي (BLS)", rating: "4.7", dur: "4 ساعات", price: "250 ريال" },
  { img: A55, cme: null, title: "قراءة تخطيط القلب للمبتدئين", rating: "4.9", dur: "8 ساعات", price: "300 ريال" },
  { img: A54, cme: "CME 4.0", title: "دعم الحياة المتقدم للأطفال (PALS)", rating: "4.8", dur: "10 ساعات", price: "550 ريال" },
];

export default function CourseDetailsPage() {
  const [open, setOpen] = useState(0);
  const [tab, setTab] = useState(0);
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1200px] px-4 lg:px-8 py-10">
        <div className="text-[13px] text-neutral-400"><span className="cursor-pointer hover:text-[#0B3B36]">الرئيسية</span> <span className="mx-1">&lsaquo;</span> <span className="cursor-pointer hover:text-[#0B3B36]">الدورات التعليمية</span> <span className="mx-1">&lsaquo;</span> <span className="text-[#0B3B36] font-semibold">دعم القلب المتقدم</span></div>

        <div className="mt-8 grid lg:grid-cols-[1fr_340px] gap-10">
          <div>
            <span className="rounded-full bg-[#F0F5F2] text-[#14524A] text-[12px] font-bold px-3 py-1.5">السريرية</span>
            <h1 className="mt-4 text-[34px] lg:text-[42px] font-extrabold text-[#0B3B36]">دعم القلب المتقدم (ACLS)</h1>
            <div className="mt-4 flex flex-wrap items-center gap-5 text-[13.5px] text-neutral-600">
              <span className="inline-flex items-center gap-1 font-bold text-[#0B3B36]"><Icon name="star" className="w-4 h-4 text-[#F5B301]" />4.8 <span className="font-normal text-neutral-500">(1,250 تقييم)</span></span>
              <span className="inline-flex items-center gap-1.5"><Icon name="user" className="w-4 h-4" />د. أحمد القحطاني</span>
              <span className="inline-flex items-center gap-1.5"><Icon name="clock" className="w-4 h-4" />12 ساعة و 45 دقيقة</span>
              <span className="inline-flex items-center gap-1.5 font-bold text-[#0B3B36]"><Icon name="cert" className="w-4 h-4" />5.0 ساعات معتمدة (CME)</span>
            </div>
            <div className="relative mt-6 rounded-3xl overflow-hidden">
              <img src={A52} alt="" className="w-full h-[380px] object-cover" />
              <span className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white/80 backdrop-blur inline-flex items-center justify-center cursor-pointer hover:scale-105 transition"><Icon name="play" className="w-6 h-6 text-[#0B3B36] mr-1" /></span>
            </div>
          </div>

          <aside className="rounded-3xl border border-black/5 bg-white shadow-lg p-7 h-fit">
            <div className="text-[28px] font-extrabold text-[#0B3B36]">٤٥٠ ريال</div>
            <div className="text-[12px] text-neutral-500 mt-1">شامل ضريبة القيمة المضافة وشهادة الإتمام</div>
            <button className="mt-5 w-full rounded-xl bg-[#0B3B36] text-white font-bold h-12 inline-flex items-center justify-center gap-2 hover:bg-[#14524A] transition"><Icon name="cart" className="w-4.5 h-4.5" />سجل الآن</button>
            <button className="mt-3 w-full rounded-xl border-2 border-[#0B3B36]/20 text-[#0B3B36] font-bold h-12 hover:bg-[#F0F5F2] transition">أضف إلى المفضلة</button>
            <div className="mt-6 text-[14px] font-bold text-[#0B3B36]">تتضمن هذه الدورة:</div>
            <ul className="mt-3 space-y-3 text-[13.5px] text-neutral-600">
              <li className="flex items-center gap-2">24 فيديو تعليمي بدقة عالية<Icon name="film" className="w-4.5 h-4.5 text-[#7FC8A9]" /></li>
              <li className="flex items-center gap-2">15 مورد قابل للتحميل<Icon name="download" className="w-4.5 h-4.5 text-[#7FC8A9]" /></li>
              <li className="flex items-center gap-2">الوصول من الجوال والحاسوب<Icon name="monitor" className="w-4.5 h-4.5 text-[#7FC8A9]" /></li>
              <li className="flex items-center gap-2">وصول مدى الحياة للمحتوى<Icon name="history" className="w-4.5 h-4.5 text-[#7FC8A9]" /></li>
            </ul>
          </aside>
        </div>

        {/* Tabs */}
        <div className="mt-12 flex justify-center gap-8 border-b border-black/5 text-[15px]">
          {["نظرة عامة", "المحتوى التعليمي", "عن المدرب", "التقييمات (1.2k)"].map((t, i) => (
            <button key={t} onClick={() => setTab(i)} className={`pb-3 cursor-pointer ${tab === i ? "font-bold text-[#0B3B36] border-b-2 border-[#0B3B36]" : "text-neutral-500"}`}>{t}</button>
          ))}
        </div>

        <div className="mt-10">
          <h2 className="text-[24px] font-extrabold text-[#0B3B36]">ماذا ستتعلم في هذه الدورة؟</h2>
          <p className="mt-4 text-neutral-600 text-[14.5px] leading-8 max-w-3xl">تهدف دورة دعم القلب المتقدم (ACLS) إلى تزويد الممارسين الصحيين بالمهارات اللازمة للتعامل مع حالات الطوارئ القلبية الوعائية الحرجة. سنركز خلال هذه الرحلة التعليمية على أهمية التواصل الفعال ضمن الفريق الطبي، وتطبيق أحدث البروتوكولات المعتمدة عالمياً.</p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4 max-w-3xl">
            {LEARN.map((l) => (
              <div key={l} className="flex items-center gap-2 text-[14px] text-neutral-700"><Icon name="checkCircle" className="w-5 h-5 text-[#0B3B36] shrink-0" />{l}</div>
            ))}
          </div>

          <h2 className="mt-12 text-[24px] font-extrabold text-[#0B3B36]">محتوى الدورة</h2>
          <div className="mt-5 space-y-4 max-w-4xl">
            {MODULES.map((m, i) => (
              <div key={m.t} className="rounded-2xl border border-black/10 overflow-hidden">
                <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between px-6 py-4 cursor-pointer">
                  <span className="flex items-center gap-3 font-bold text-[15px] text-[#0B3B36]"><span className={`transition-transform ${open === i ? "rotate-90" : ""}`}>&lsaquo;</span>{m.t}</span>
                  <span className="text-[12.5px] text-neutral-500">{m.meta}</span>
                </button>
                {open === i && m.lessons.length > 0 && (
                  <div className="px-6 pb-4 divide-y divide-black/5">
                    {m.lessons.map((ls) => (
                      <div key={ls.n} className="flex items-center justify-between py-3 text-[13.5px]">
                        <span className="inline-flex items-center gap-2 text-neutral-700"><Icon name="clock" className="w-4 h-4 text-neutral-400" />{ls.n}</span>
                        <span className="text-neutral-500" dir="ltr">{ls.d}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-[#F8F6F2] p-7 max-w-4xl">
            <h3 className="flex items-center gap-2 font-extrabold text-[#0B3B36] text-[17px]"><Icon name="users" className="w-5 h-5" />الفئة المستهدفة</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-neutral-600">
              {AUDIENCE.map((a) => <li key={a} className="flex items-center justify-between gap-4"><span>{a}</span><span className="text-neutral-400 shrink-0">•</span></li>)}
            </ul>
          </div>

          <div className="mt-8 rounded-2xl border border-black/10 p-7 max-w-4xl flex flex-col sm:flex-row gap-6 items-start">
            <img src={A53} alt="" className="w-24 h-24 rounded-full object-cover shrink-0" />
            <div className="flex-1">
              <h3 className="font-extrabold text-[#0B3B36] text-[18px]">د. أحمد القحطاني</h3>
              <div className="text-[13px] text-[#14524A] font-semibold mt-0.5">استشاري طب الطوارئ والعناية المركزة</div>
              <p className="mt-3 text-[13.5px] leading-7 text-neutral-600">خبير في التعليم الطبي والمحاكاة الصحية مع أكثر من 15 عاماً من الخبرة السريرية، مدرب معتمد من جمعية القلب الأمريكية وقدم مئات الدورات التدريبية للممارسين الصحيين في المنطقة.</p>
              <div className="mt-4 flex gap-10">
                <div className="text-center"><div className="font-extrabold text-[#0B3B36] text-[18px]" dir="ltr">24k+</div><div className="text-[12px] text-neutral-500">طالب</div></div>
                <div className="text-center"><div className="font-extrabold text-[#0B3B36] text-[18px]" dir="ltr">15</div><div className="text-[12px] text-neutral-500">دورة تعليمية</div></div>
                <div className="text-center"><div className="font-extrabold text-[#0B3B36] text-[18px]" dir="ltr">4.9</div><div className="text-[12px] text-neutral-500">تقييم عام</div></div>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        <section className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="text-[24px] font-extrabold text-[#0B3B36]">دورات تدريبية ذات صلة</h2>
            <span className="text-[13.5px] font-bold text-[#0B3B36] cursor-pointer">عرض الكل &lsaquo;</span>
          </div>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RELATED.map((r) => (
              <article key={r.title} className="rounded-3xl border border-black/5 bg-white shadow-sm overflow-hidden">
                <div className="relative">
                  <img src={r.img} alt="" className="w-full h-40 object-cover" />
                  {r.cme && <span className="absolute top-3 right-3 rounded-lg bg-[#0B3B36] text-white text-[11px] font-bold px-2.5 py-1" dir="ltr">{r.cme}</span>}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[15px] text-[#0B3B36]">{r.title}</h3>
                  <div className="mt-2 flex items-center gap-3 text-[12.5px] text-neutral-500">
                    <span className="inline-flex items-center gap-1">{r.rating}<Icon name="star" className="w-3.5 h-3.5 text-[#F5B301]" /></span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1"><Icon name="clock" className="w-3.5 h-3.5" />{r.dur}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-extrabold text-[#0B3B36]">{r.price}</span>
                    <button className="w-9 h-9 rounded-lg bg-[#F0F5F2] text-[#0B3B36] inline-flex items-center justify-center hover:bg-[#D9EDDF] transition"><Icon name="plus" className="w-4 h-4" /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
