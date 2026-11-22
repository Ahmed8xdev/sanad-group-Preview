"use client";
import { useEffect, useState } from "react";

export function Sk({ className = "" }: { className?: string }) {
  return <div className={`sk rounded-xl bg-neutral-200/70 ${className}`} />;
}

export function PageSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="جارٍ التحميل" className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3 flex-1"><Sk className="h-7 w-1/3" /><Sk className="h-4 w-1/2" /></div>
        <Sk className="h-10 w-32" />
      </div>
      <div className="grid sm:grid-cols-3 gap-5">
        {[0, 1, 2].map((i) => <Sk key={i} className="h-24 rounded-2xl" />)}
      </div>
      <div className="rounded-2xl border border-black/5 bg-white p-5 space-y-4">
        <Sk className="h-10 w-full" />
        {[0, 1, 2, 3, 4].map((i) => <Sk key={i} className="h-12 w-full" />)}
      </div>
    </div>
  );
}

/** Renders a skeleton in the server HTML and until the client has hydrated, then the interactive page. No artificial delay. */
export function ContentGate({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  return ready ? <>{children}</> : <PageSkeleton />;
}
