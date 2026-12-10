import { notFound } from 'next/navigation';

export default async function Detail({ params }) {
  const { id } = await params;
  const res = await fetch(`https://dummyjson.com/products/${id}`, { cache: 'no-store' });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error('Gagal mengambil detail alat.');
  const p = await res.json();
  return (
    <article>
      <h1>{p.title}</h1>
      <p>{p.description}</p>
      <p>Harga: ${p.price} | Stok: {p.stock}</p>
    </article>
  );
}
