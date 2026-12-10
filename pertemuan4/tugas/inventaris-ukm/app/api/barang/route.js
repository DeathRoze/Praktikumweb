import { ambil, cek } from '@/lib/store';

export async function GET() {
  return Response.json({ data: ambil() });
}

export async function POST(request) {
  const b = await request.json().catch(() => null);
  if (!cek(b)) return Response.json({ pesan: 'Nama, jumlah, dan kondisi tidak valid.' }, { status: 400 });
  const id = Math.max(0, ...ambil().map((x) => x.id)) + 1;
  const baru = { id, nama: b.nama.trim(), jumlah: b.jumlah, kondisi: b.kondisi };
  ambil().push(baru);
  return Response.json({ data: baru }, { status: 201 });
}
