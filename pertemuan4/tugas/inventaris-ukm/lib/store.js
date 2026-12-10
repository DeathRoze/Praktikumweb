globalThis.barang ??= [
  { id: 1, nama: 'Bola Futsal', jumlah: 6, kondisi: 'Baik' },
  { id: 2, nama: 'Raket Badminton', jumlah: 10, kondisi: 'Baik' },
  { id: 3, nama: 'Net Voli', jumlah: 1, kondisi: 'Rusak' },
];
export const ambil = () => globalThis.barang;
export const simpan = (data) => { globalThis.barang = data; };
export const cek = (b) =>
  typeof b?.nama === 'string' && b.nama.trim() !== '' &&
  Number.isInteger(b.jumlah) && b.jumlah >= 0 &&
  ['Baik', 'Rusak'].includes(b.kondisi);
