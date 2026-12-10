import Link from 'next/link';

export default async function Referensi() {
  const res = await fetch('https://dummyjson.com/products/category/sports-accessories?limit=8', { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil data dari DummyJSON.');
  const { products } = await res.json();
  return (
    <>
      <h1>Referensi Alat Olahraga</h1>
      <div className="grid">
        {products.map((p) => (
          <article key={p.id}>
            <h2><Link href={`/referensi/${p.id}`}>{p.title}</Link></h2>
            <p>Harga: ${p.price} | Rating: {p.rating}</p>
          </article>
        ))}
      </div>
    </>
  );
}
