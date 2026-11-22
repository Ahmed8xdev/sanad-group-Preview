"use client";
import { useState } from "react";
import { toast } from "@/components/Toaster";

export default function HeaderSearch() {
  const [q, setQ] = useState("");
  const submit = () => {
    if (q.trim()) toast("البحث الشامل غير متاح في النسخة التجريبية");
  };
  return (
    <div className="hidden md:block relative w-[240px]">
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
        placeholder="ابحث عن خدمة أو منتج..."
        className="w-full h-10 rounded-xl bg-neutral-100 px-4 pl-10 text-[13px] outline-none placeholder:text-neutral-400"
      />
      <button onClick={submit} aria-label="بحث" className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#0B3B36]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.3-4.3" /></svg>
      </button>
    </div>
  );
}
