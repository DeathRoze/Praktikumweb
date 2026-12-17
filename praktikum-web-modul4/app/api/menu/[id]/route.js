import { NextResponse } from 'next/server';
import { getSemuaMenu, setSemuaMenu } from '@/lib/menuStore';

function tidakDitemukan(id) {
  return NextResponse.json(
    { pesan: `Menu dengan ID ${id} tidak ditemukan.` },
    { status: 404 }
  );
}

// GET /api/menu/:id
export async function GET(_request, { params }) {
  const { id } = await params; // Wajib await params di Next.js 16
  const menu = getSemuaMenu().find((m) => m.id === Number(id));

  if (!menu) return tidakDitemukan(id);

  return NextResponse.json({ data: menu }, { status: 200 });
}

// PATCH /api/menu/:id  (ubah tersedia dan/atau harga)
export async function PATCH(request, { params }) {
  const { id } = await params;
  const menu = getSemuaMenu().find((m) => m.id === Number(id));

  if (!menu) return tidakDitemukan(id);

  try {
    const body = await request.json();

    // Latihan 1: validasi harga agar PATCH harga yang salah tidak lolos diam-diam
    if ('harga' in body && (typeof body.harga !== 'number' || !(body.harga > 0))) {
      return NextResponse.json(
        { pesan: 'Harga harus berupa angka lebih dari 0.' },
        { status: 400 }
      );
    }
    if ('tersedia' in body && typeof body.tersedia !== 'boolean') {
      return NextResponse.json(
        { pesan: 'Field tersedia harus bernilai true atau false.' },
        { status: 400 }
      );
    }
    if (!('harga' in body) && !('tersedia' in body)) {
      return NextResponse.json(
        { pesan: 'Kirim minimal satu field: tersedia atau harga.' },
        { status: 400 }
      );
    }

    if ('tersedia' in body) menu.tersedia = body.tersedia;
    if ('harga' in body) menu.harga = body.harga;

    return NextResponse.json(
      { pesan: 'Data menu berhasil diperbarui.', data: menu },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

// DELETE /api/menu/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarMenu = getSemuaMenu();
  const ada = daftarMenu.some((m) => m.id === Number(id));

  if (!ada) return tidakDitemukan(id);

  setSemuaMenu(daftarMenu.filter((m) => m.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Menu dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}
