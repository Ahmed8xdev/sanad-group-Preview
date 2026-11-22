"use client";
import { useState } from "react";
import UserShell from "@/components/UserShell";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";

export default function ProfilePage() {
  const [info, setInfo] = useState({ name: "أحمد محمود السعدني", email: "ahmed@example.com", phone: "01001234567", city: "القاهرة", job: "طبيب أسنان" });
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState(info);
  const save = () => {
    setInfo({ name: form.name || info.name, email: form.email || info.email, phone: form.phone || info.phone, city: form.city || info.city, job: form.job || info.job });
    setEdit(false);
    toast("تم تحديث الملف الشخصي");
  };
  const field = (label: string, key: keyof typeof form, ltr = false) => (
    <label className="block mt-3 text-[12.5px] text-neutral-500">{label}
      <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="mt-1 h-11 w-full rounded-xl bg-[#F5FAF7] px-4 text-sm outline-none" dir={ltr ? "ltr" : undefined} />
    </label>
  );

  return (
    <UserShell active="الملف الشخصي">
      <div className="text-right"><h1 className="text-[26px] font-extrabold text-[#0B3B36]">الملف الشخصي</h1><p className="mt-1 text-neutral-500 text-[13.5px]">بياناتك الشخصية والمهنية على منصة سند.</p></div>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white shadow-sm p-6 max-w-2xl">
        <div className="flex items-center gap-4">
          <span className="w-16 h-16 rounded-full bg-[#D9EDDF] inline-flex items-center justify-center text-[#0B3B36]"><Icon name="user" className="w-8 h-8" /></span>
          <div className="text-right"><b className="block text-[#0B3B36] text-[18px]">{info.name}</b><span className="text-[13px] text-neutral-500">{info.job}</span></div>
        </div>
        <dl className="mt-6 space-y-3 text-[13.5px]">
          <div className="flex justify-between"><dt className="text-neutral-500">البريد الإلكتروني</dt><dd className="font-bold text-[#0B3B36]" dir="ltr">{info.email}</dd></div>
          <div className="flex justify-between border-t border-black/5 pt-3"><dt className="text-neutral-500">رقم الهاتف</dt><dd className="font-bold text-[#0B3B36]" dir="ltr">{info.phone}</dd></div>
          <div className="flex justify-between border-t border-black/5 pt-3"><dt className="text-neutral-500">المدينة</dt><dd className="font-bold text-[#0B3B36]">{info.city}</dd></div>
          <div className="flex justify-between border-t border-black/5 pt-3"><dt className="text-neutral-500">المهنة</dt><dd className="font-bold text-[#0B3B36]">{info.job}</dd></div>
        </dl>
        <button onClick={() => { setForm(info); setEdit(true); }} className="mt-6 w-full rounded-xl bg-[#0B3B36] text-white font-bold py-3 text-[14px] inline-flex items-center justify-center gap-2"><Icon name="edit" className="w-4 h-4" />تعديل البيانات</button>
      </div>

      {edit && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setEdit(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md text-right" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between"><button onClick={() => setEdit(false)} aria-label="إغلاق"><Icon name="x" className="w-5 h-5 text-neutral-400" /></button><h3 className="font-extrabold text-[#0B3B36] text-[17px]">تعديل الملف الشخصي</h3></div>
            {field("الاسم الكامل", "name")}
            {field("البريد الإلكتروني", "email", true)}
            {field("رقم الهاتف", "phone", true)}
            {field("المدينة", "city")}
            {field("المهنة", "job")}
            <button onClick={save} className="mt-5 w-full rounded-xl bg-[#0B3B36] text-white font-bold py-3 text-[14px]">حفظ التعديلات</button>
          </div>
        </div>
      )}
    </UserShell>
  );
}
