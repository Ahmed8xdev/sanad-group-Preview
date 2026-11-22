"use client";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { addToCart } from "@/lib/cart";
import { toast } from "@/components/Toaster";

type Props = {
  id: string;
  title: string;
  price: number;
  img: string;
  variant?: string;
  compact?: boolean;
};

export default function AddToCart({ id, title, price, img, variant, compact }: Props) {
  const [qty, setQty] = useState(1);
  const [fav, setFav] = useState(false);
  const add = () => {
    addToCart({ id, title, price, img, variant }, qty);
    toast("تمت الإضافة إلى السلة");
  };
  if (compact)
    return (
      <button onClick={add} className="rounded-xl bg-[#7FC8A9] text-[#0B3B36] font-bold text-[13px] px-4 h-10 inline-flex items-center gap-1.5 hover:bg-[#6cb899] transition">
        <Icon name="cart" className="w-4 h-4" />أضف للسلة
      </button>
    );
  return (
    <div className="flex items-center gap-3">
      <div className="h-12 rounded-xl border border-black/10 inline-flex items-center">
        <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-11 h-full text-lg font-bold text-[#0B3B36]">−</button>
        <span className="w-8 text-center font-extrabold text-[#0B3B36]">{qty}</span>
        <button onClick={() => setQty((q) => q + 1)} className="w-11 h-full text-lg font-bold text-[#0B3B36]">+</button>
      </div>
      <button onClick={add} className="rounded-xl bg-[#7FC8A9] text-[#0B3B36] font-bold px-7 h-12 inline-flex items-center gap-2 hover:bg-[#6cb899] transition">
        <Icon name="bag" className="w-4.5 h-4.5" />أضف إلى السلة
      </button>
      <button aria-pressed={fav} onClick={() => { setFav((f) => !f); toast(fav ? "تمت الإزالة من المفضلة" : "تمت الإضافة إلى المفضلة"); }} className={`w-12 h-12 rounded-xl border inline-flex items-center justify-center transition ${fav ? "border-red-300 bg-red-50 text-red-500" : "border-black/10 text-neutral-400 hover:text-red-500"}`}>
        <Icon name="heart" className="w-5 h-5" />
      </button>
    </div>
  );
}
