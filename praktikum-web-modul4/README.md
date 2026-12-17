# praktikum-web-modul4 (KopiKampus)

Hasil Langkah 1-6 Modul 4 + Latihan 1 (edit harga) + Latihan 2 (detail resep).

## Menjalankan
    npm install
    npm run dev        # http://localhost:3000

Syarat: Node.js >= 20.9.

## Halaman & endpoint
- `/`                    Manajemen menu (Client Component -> /api/menu)
- `/inspirasi`           Daftar resep dari API publik DummyJSON (loading.js, error.js)
- `/inspirasi/[id]`      Latihan 2: detail resep + notFound()
- `/api/menu`            GET (cari, kategori), POST
- `/api/menu/[id]`       GET, PATCH (tersedia / harga), DELETE

Uji endpoint: impor `postman/KopiKampus-Modul4.postman_collection.json` ke Postman, lalu Run collection.
