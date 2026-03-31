'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useCartStore } from '@/lib/store';

export default function CartPage() {
  const cart = useCartStore((s) => s.cart);
  const remove = useCartStore((s) => s.removeFromCart);
  const total = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <main className="container-page py-8">
      <h1 className="mb-4 text-2xl font-semibold">Your cart</h1>
      <div className="space-y-3">
        <AnimatePresence>
          {cart.map((item) => (
            <motion.div key={item.id} layout exit={{ opacity: 0, x: 30 }} className="flex items-center justify-between rounded-xl border bg-white p-4">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-slate-500">Qty {item.qty}</p>
              </div>
              <div className="flex items-center gap-4">
                <p className="font-semibold">${(item.qty * item.price).toFixed(2)}</p>
                <button className="text-sm text-red-600" onClick={() => remove(item.id)}>Remove</button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="mt-6 rounded-xl border bg-white p-4">
        <p className="text-lg">Total: <span className="font-bold">${total.toFixed(2)}</span></p>
        <Link href="/checkout" className="mt-3 inline-block rounded-xl bg-brand px-4 py-2 text-white">Proceed to checkout</Link>
      </div>
    </main>
  );
}
