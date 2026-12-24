# PRD - Catatan Keuangan Pribadi
## 1. Tujuan
Mencatat pemasukan dan pengeluaran pribadi, melihat saldo, data tersimpan di browser.
## 2. Modul (1 modul = 1 Pull Request)
1. `TransaksiForm.jsx`: keterangan (wajib, maks 60), jumlah (> 0), tipe. Prop `onTambah(transaksi)`.
2. `TransaksiList.jsx`: props `transaksi`, `onHapus(id)`; pesan jika kosong.
3. `Ringkasan.jsx` + filter: pemasukan, pengeluaran, saldo; filter Semua/Pemasukan/Pengeluaran.
## 3. Kontrak Data (wajib)
`{ "id": 1, "keterangan": "Uang saku", "jumlah": 500000, "tipe": "Pemasukan" }`
`tipe` hanya "Pemasukan" atau "Pengeluaran". Kunci localStorage: `catatan-keuangan`.
## 4. Kriteria Penerimaan
- State diperbarui immutable (spread, filter).
- Data tetap ada setelah halaman dimuat ulang.
- Tombol Tambah nonaktif jika input tidak valid.
- `npm run build` lolos tanpa error/warning.
