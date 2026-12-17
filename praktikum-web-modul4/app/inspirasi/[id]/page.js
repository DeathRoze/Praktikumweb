import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailResep({ params }) {
  const { id } = await params; // Wajib await params di Next.js 16

  // Validasi awal: id harus bilangan bulat positif
  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: 'no-store',
  });

  // API publik membalas 404 bila id resep tidak ada
  if (res.status === 404) {
    notFound();
  }
  if (!res.ok) {
    throw new Error('Gagal mengambil detail resep dari API publik DummyJSON.');
  }

  const resep = await res.json();

  return (
    <section className="space-y-6">
      <Link href="/inspirasi" className="text-sm font-semibold underline text-stone-800">
        Kembali ke Inspirasi Resep
      </Link>

      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
          <span>{resep.cuisine}</span>
          <span>Rating: {resep.rating}</span>
        </div>

        <h1 className="text-2xl font-bold text-stone-900">{resep.name}</h1>

        <p className="text-sm text-stone-600">
          Persiapan: {resep.prepTimeMinutes} menit │ Memasak: {resep.cookTimeMinutes} menit │
          Level: {resep.difficulty} │ Porsi: {resep.servings}
        </p>

        <div>
          <h2 className="text-sm font-bold text-stone-900">Daftar Bahan (Ingredients)</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-stone-700 space-y-1">
            {resep.ingredients.map((bahan, i) => (
              <li key={i}>{bahan}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold text-stone-900">Langkah Memasak</h2>
          <ol className="mt-2 list-decimal pl-5 text-sm text-stone-700 space-y-1">
            {resep.instructions.map((langkah, i) => (
              <li key={i}>{langkah}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
