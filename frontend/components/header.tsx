'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/lib/store';

export function Header() {
  const count = useCartStore((s) => s.cart.reduce((acc, i) => acc + i.qty, 0));

  return (
    <header className="border-b bg-white/80 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold">VibeCommerce</Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/catalog">Catalog</Link>
          <Link href="/account">Account</Link>
          <Link href="/cart" className="relative inline-flex items-center gap-2">
            <ShoppingCart className="h-4 w-4" />
            Cart
            {count > 0 && (
              <span className="rounded-full bg-brand px-2 py-0.5 text-xs text-white">{count}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
