import { Product } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000';

export async function getProducts(params?: Record<string, string>) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_BASE}/api/products${query ? `?${query}` : ''}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Failed to load products');
  return (await res.json()) as Product[];
}

export async function getProduct(id: string) {
  const res = await fetch(`${API_BASE}/api/products/${id}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Failed to load product');
  return (await res.json()) as Product;
}

export async function getRecommendations(productId: number) {
  const res = await fetch(`${API_BASE}/api/recommendations/${productId}`, { cache: 'no-store' });
  if (!res.ok) return [] as Product[];
  return (await res.json()) as Product[];
}
