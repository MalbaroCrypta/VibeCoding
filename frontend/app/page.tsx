import Link from 'next/link';
import { getProducts } from '@/lib/api';
import { ProductCard } from '@/components/product-card';

export default async function HomePage() {
  const products = await getProducts({ limit: '8' });

  return (
    <main className="container-page py-8">
      <section className="mb-10 rounded-3xl bg-brand p-8 text-white">
        <h1 className="text-3xl font-bold">World-class storefront experience</h1>
        <p className="mt-2 max-w-xl text-slate-200">Amazon-level speed, Shopify-level flexibility.</p>
        <Link href="/catalog" className="mt-4 inline-block rounded-xl bg-white px-4 py-2 font-medium text-brand">
          Browse catalog
        </Link>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Featured products</h2>
          <Link href="/catalog" className="text-sm text-slate-600">View all</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </main>
  );
}
