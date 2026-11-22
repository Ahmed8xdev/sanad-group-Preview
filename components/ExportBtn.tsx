"use client";
import { Icon } from "@/components/Icon";
import { toast } from "@/components/Toaster";

type Props = {
  label: string;
  icon?: string;
  method: "csv" | "print";
  rows?: (string | number)[][];
  filename?: string;
  dark?: boolean;
  className?: string;
};

export default function ExportBtn({ label, icon = "download", method, rows = [], filename = "sanad-export.csv", dark, className }: Props) {
  const run = () => {
    if (method === "print") {
      window.print();
      return;
    }
    const csv = "﻿" + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    toast("تم تنزيل الملف");
  };
  return (
    <button onClick={run} className={className ?? `${dark ? "bg-[#0B3B36] text-white" : "border border-black/10 text-[#0B3B36] bg-white"} rounded-xl text-[13px] font-bold px-4 h-10 inline-flex items-center gap-1.5 hover:opacity-90 transition`}>
      <Icon name={icon} className="w-4 h-4" />{label}
    </button>
  );
}
