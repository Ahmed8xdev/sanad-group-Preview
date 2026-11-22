"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { searchSite } from "@/lib/siteSearch";

export default function HeaderSearch({ onNavigate, autoFocus, className = "" }: { onNavigate?: () => void; autoFocus?: boolean; className?: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const results = searchSite(q);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const go = (href: string) => { setOpen(false); setQ(""); onNavigate?.(); router.push(href); };
  return (
    <div ref={ref} className={`relative ${className}`}>
      <input
        type="search"
        autoFocus={autoFocus}
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); setIdx(0); }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, results.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
          else if (e.key === "Enter" && results[idx]) go(results[idx].href);
          else if (e.key === "Escape") setOpen(false);
        }}
        placeholder="ابحث عن صفحة أو خدمة أو منتج..."
        aria-label="بحث"
        className="w-full h-11 lg:h-10 rounded-xl bg-neutral-100 pr-10 pl-4 text-[14px] lg:text-[13px] outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-[#0B3B36]/20"
      />
      <svg className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.3-4.3" /></svg>
      {open && q.trim() && (
        <div className="absolute right-0 left-0 top-12 z-[60] rounded-2xl border border-black/5 bg-white shadow-lg p-1.5 max-h-72 overflow-auto">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-[13px] text-neutral-500">لا توجد نتائج لـ "{q}"</p>
          ) : results.map((r, i) => (
            <button key={r.href} onMouseEnter={() => setIdx(i)} onClick={() => go(r.href)}
              className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-right text-[14px] font-semibold ${i === idx ? "bg-[#F5FAF7] text-[#0B3B36]" : "text-neutral-700"}`}>
              <span>{r.title}</span>
              <span className="text-[11px] font-medium text-neutral-400">{r.group}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
