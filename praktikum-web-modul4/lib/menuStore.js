const dataAwal = [
  { id: 1, nama: 'Es Kopi Peju Randi', kategori: 'Kopi', harga: 22000, tersedia: true },
  { id: 2, nama: 'Susu Pentil Prabowo', kategori: 'Kopi', harga: 18000, tersedia: true },
  { id: 3, nama: 'Netanyahu White Liquid', kategori: 'Camilan', harga: 20000, tersedia: false },
  { id: 4, nama: '✡ Jews Special ✡', kategori: 'Camilan', harga: 3000000, tersedia: false },
];

// globalThis agar data tidak ter-reset saat Hot Reload
if (!globalThis.daftarMenuStore) {
  globalThis.daftarMenuStore = [...dataAwal];
}

export function getSemuaMenu() {
  return globalThis.daftarMenuStore;
}

export function setSemuaMenu(daftarBaru) {
  globalThis.daftarMenuStore = daftarBaru;
}
