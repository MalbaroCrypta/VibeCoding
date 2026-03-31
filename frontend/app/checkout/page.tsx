'use client';

import { useCartStore } from '@/lib/store';
import { useState } from 'react';

const gateways = ['stripe', 'paypal', 'crypto'];

export default function CheckoutPage() {
  const cart = useCartStore((s) => s.cart);
  const clearCart = useCartStore((s) => s.clearCart);
  const [gateway, setGateway] = useState('stripe');
  const [message, setMessage] = useState('');

  const total = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  async function pay() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/payments/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ gateway, amount: total, currency: 'USD' })
    });
    const data = await res.json();
    setMessage(`Payment initialized: ${data.provider_reference}`);
    clearCart();
  }

  return (
    <main className="container-page py-8">
      <h1 className="mb-4 text-2xl font-semibold">Checkout</h1>
      <div className="rounded-xl border bg-white p-5">
        <p className="mb-3">Order total: <b>${total.toFixed(2)}</b></p>
        <label className="mb-2 block text-sm">Payment gateway</label>
        <select value={gateway} onChange={(e) => setGateway(e.target.value)} className="w-full rounded-xl border p-2">
          {gateways.map((g) => <option key={g} value={g}>{g.toUpperCase()}</option>)}
        </select>
        <button onClick={pay} className="mt-4 rounded-xl bg-brand px-4 py-2 text-white">Pay</button>
        {message && <p className="mt-2 text-sm text-green-700">{message}</p>}
      </div>
    </main>
  );
}
