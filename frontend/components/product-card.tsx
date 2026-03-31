'use client';

import { Product } from '@/types';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useCartStore } from '@/lib/store';

export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((s) => s.addToCart);

  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="rounded-2xl border bg-white p-4 shadow-sm"
      layout
    >
      <Link href={`/product/${product.id}`}>
        <img src={product.image_url} alt={product.name} className="mb-3 h-48 w-full rounded-xl object-cover" />
      </Link>
      <p className="text-xs uppercase text-slate-500">{product.category}</p>
      <h3 className="line-clamp-2 font-medium">{product.name}</h3>
      <div className="mt-2 flex items-center justify-between">
        <p className="font-semibold">${product.price.toFixed(2)}</p>
        <button onClick={() => add(product)} className="rounded-xl bg-brand px-3 py-2 text-sm text-white">
          Add
        </button>
      </div>
    </motion.article>
  );
}
