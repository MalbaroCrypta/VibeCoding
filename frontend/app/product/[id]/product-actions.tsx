'use client';

import { Product } from '@/types';
import { useCartStore } from '@/lib/store';
import { motion } from 'framer-motion';

export function AddToCartButton({ product }: { product: Product }) {
  const add = useCartStore((s) => s.addToCart);
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={() => add(product)}
      className="mt-4 rounded-xl bg-brand px-4 py-2 text-white"
    >
      Buy now
    </motion.button>
  );
}
