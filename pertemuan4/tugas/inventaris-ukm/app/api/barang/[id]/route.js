import { ambil, simpan, cek } from '@/lib/store';

const cari = async (params) => {
  const { id } = await params;
  return ambil().find((x) => x.id === Number(id));
};
const tidakAda = () => Response.json({ pesan: 'Barang tidak ditemukan.' }, { status: 404 });

export async function GET(_req, { params }) {
  const item = await cari(params);
  return item ? Response.json({ data: item }) : tidakAda();
}

export async function PATCH(request, { params }) {
  const item = await cari(params);
  if (!item) return tidakAda();
  const b = await request.json().catch(() => null);
  const hasil = { ...item, ...b, id: item.id };
  if (!b || !cek(hasil)) return Response.json({ pesan: 'Data tidak valid.' }, { status: 400 });
  Object.assign(item, { nama: hasil.nama.trim(), jumlah: hasil.jumlah, kondisi: hasil.kondisi });
  return Response.json({ data: item });
}

export async function DELETE(_req, { params }) {
  const item = await cari(params);
  if (!item) return tidakAda();
  simpan(ambil().filter((x) => x.id !== item.id));
  return Response.json({ pesan: 'Barang dihapus.' });
}
