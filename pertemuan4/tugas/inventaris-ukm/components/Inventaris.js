'use client';
import { useEffect, useState } from 'react';

const kosong = { nama: '', jumlah: '', kondisi: 'Baik' };

export default function Inventaris() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState(kosong);
  const [pesan, setPesan] = useState('');

  const muat = () =>
    fetch('/api/barang').then((r) => r.json()).then((j) => setData(j.data))
      .catch(() => setPesan('Gagal memuat data.'));
  useEffect(() => { muat(); }, []);

  async function kirim(url, method, body) {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
    });
    const json = await res.json();
    setPesan(res.ok ? '' : json.pesan);
    await muat();
    return res.ok;
  }

  async function tambah(e) {
    e.preventDefault();
    const jumlah = form.jumlah === '' ? null : Number(form.jumlah);
    if (await kirim('/api/barang', 'POST', { ...form, jumlah })) setForm(kosong);
  }

  const ubah = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <>
      <h1>Inventaris UKM Olahraga</h1>
      <form onSubmit={tambah}>
        <input placeholder="Nama barang" value={form.nama} onChange={ubah('nama')} />
        <input type="number" placeholder="Jumlah" value={form.jumlah} onChange={ubah('jumlah')} />
        <select value={form.kondisi} onChange={ubah('kondisi')}>
          <option>Baik</option><option>Rusak</option>
        </select>
        <button>Tambah</button>
      </form>
      {pesan && <p className="galat">{pesan}</p>}
      <div className="grid">
        {data.map((b) => (
          <article key={b.id}>
            <h2>{b.nama}</h2>
            <p>Jumlah: {b.jumlah} | Kondisi: {b.kondisi}</p>
            <button onClick={() => kirim(`/api/barang/${b.id}`, 'PATCH', { jumlah: b.jumlah + 1 })}>+1</button>
            <button onClick={() => kirim(`/api/barang/${b.id}`, 'PATCH', { kondisi: b.kondisi === 'Baik' ? 'Rusak' : 'Baik' })}>Ubah kondisi</button>
            <button onClick={() => kirim(`/api/barang/${b.id}`, 'DELETE')}>Hapus</button>
          </article>
        ))}
      </div>
    </>
  );
}
