"use client";

export type CartItem = { id: string; title: string; variant?: string; price: number; img: string; qty: number };

const KEY = "snad-cart";

export const SEED: CartItem[] = [
  { id: "SN-23", title: "منظار قياس نظر", variant: "لون بيج غامق", price: 149.99, img: "/assets/img_23_7c5109e2e9704be48655b0dae3a45f3f.png", qty: 1 },
  { id: "SN-24", title: "شامبر نظارة", variant: "أخضر فاتح", price: 149.99, img: "/assets/img_24_9242b3296dabd8e7f99aca9ac2129521.png", qty: 1 },
];

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return SEED;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return SEED;
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v : SEED;
  } catch {
    return SEED;
  }
}

export function setCart(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent("snad-cart"));
}

export function addToCart(item: Omit<CartItem, "qty">, qty = 1) {
  const cart = getCart();
  const i = cart.findIndex((c) => c.id === item.id);
  if (i >= 0) cart[i] = { ...cart[i], qty: cart[i].qty + qty };
  else cart.push({ ...item, qty });
  setCart(cart);
}

export function cartCount(cart: CartItem[]) {
  return cart.reduce((s, c) => s + c.qty, 0);
}

export function fmt(n: number) {
  return "$" + n.toFixed(2);
}
