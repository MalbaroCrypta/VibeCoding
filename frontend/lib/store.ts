'use client';

import { Product } from '@/types';
import { create } from 'zustand';

interface CartItem extends Product {
  qty: number;
}

interface CartStore {
  cart: CartItem[];
  addToCart: (p: Product) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  cart: [],
  addToCart: (p) =>
    set((s) => {
      const found = s.cart.find((i) => i.id === p.id);
      if (found) {
        return { cart: s.cart.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i)) };
      }
      return { cart: [...s.cart, { ...p, qty: 1 }] };
    }),
  removeFromCart: (id) => set((s) => ({ cart: s.cart.filter((i) => i.id !== id) })),
  clearCart: () => set({ cart: [] })
}));
