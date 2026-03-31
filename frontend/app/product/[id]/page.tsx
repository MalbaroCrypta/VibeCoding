import { getProduct, getRecommendations } from '@/lib/api';
import { ProductCard } from '@/components/product-card';
import { AddToCartButton } from './product-actions';

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  const recs = await getRecommendations(product.id);

  return (
    <main className="container-page py-8">
      <section className="grid gap-8 lg:grid-cols-2">
        <img src={product.image_url} alt={product.name} className="h-[420px] w-full rounded-2xl object-cover" />
        <div>
          <p className="text-xs uppercase text-slate-500">{product.category}</p>
          <h1 className="mt-1 text-3xl font-semibold">{product.name}</h1>
          <p className="mt-3 text-slate-600">{product.description}</p>
          <p className="mt-5 text-2xl font-bold">${product.price.toFixed(2)}</p>
          <AddToCartButton product={product} />
        </div>
      </section>
      <section className="mt-12">
        <h2 className="mb-4 text-xl font-semibold">You may also like</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recs.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </main>
  );
}
