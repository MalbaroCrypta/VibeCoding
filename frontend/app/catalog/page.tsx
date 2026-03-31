import { ProductCard } from '@/components/product-card';
import { getProducts } from '@/lib/api';

export default async function CatalogPage({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const params = await searchParams;
  const products = await getProducts({
    q: params.q || '',
    category: params.category || ''
  });

  return (
    <main className="container-page py-8">
      <h1 className="mb-4 text-2xl font-semibold">Catalog</h1>
      <form className="mb-6 grid gap-3 sm:grid-cols-3">
        <input name="q" defaultValue={params.q || ''} placeholder="Search products" className="rounded-xl border p-2" />
        <input name="category" defaultValue={params.category || ''} placeholder="Category" className="rounded-xl border p-2" />
        <button className="rounded-xl bg-brand px-4 text-white">Filter</button>
      </form>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </main>
  );
}
