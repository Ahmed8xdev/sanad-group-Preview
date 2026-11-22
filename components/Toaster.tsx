"use client";
import { useEffect, useState } from "react";

export function toast(msg: string) {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("snad-toast", { detail: msg }));
}

export default function Toaster() {
  const [items, setItems] = useState<{ id: number; msg: string }[]>([]);
  useEffect(() => {
    let n = 0;
    const on = (e: Event) => {
      const id = ++n;
      const msg = (e as CustomEvent).detail as string;
      setItems((s) => [...s, { id, msg }]);
      setTimeout(() => setItems((s) => s.filter((t) => t.id !== id)), 2600);
    };
    window.addEventListener("snad-toast", on);
    return () => window.removeEventListener("snad-toast", on);
  }, []);
  return (
    <div className="fixed bottom-6 right-1/2 translate-x-1/2 z-[100] space-y-2 w-max max-w-[92vw]">
      {items.map((t) => (
        <div key={t.id} className="rounded-xl bg-[#0B3B36] text-white text-[13.5px] font-semibold px-5 py-3 shadow-lg text-center">
          {t.msg}
        </div>
      ))}
    </div>
  );
}
