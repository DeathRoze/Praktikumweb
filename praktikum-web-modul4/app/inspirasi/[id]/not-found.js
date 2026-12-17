import Link from 'next/link';

export default function ResepTidakDitemukan() {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center">
      <h2 className="text-lg font-bold text-amber-900">Resep Tidak Ditemukan</h2>
      <p className="mt-1 text-sm text-amber-800">
        ID resep yang Anda buka tidak ada di API publik DummyJSON.
      </p>
      <Link
        href="/inspirasi"
        className="mt-4 inline-block rounded-lg bg-amber-800 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-900"
      >
        Kembali ke Daftar Resep
      </Link>
    </div>
  );
}
