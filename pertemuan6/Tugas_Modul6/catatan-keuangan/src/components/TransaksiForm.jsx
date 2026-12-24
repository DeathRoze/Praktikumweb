import { useState } from 'react';

function TransaksiForm({ onTambah }) {
  const [keterangan, setKeterangan] = useState('');
  const [jumlah, setJumlah] = useState('');
  const [tipe, setTipe] = useState('Pemasukan');
  const tidakValid =
    !keterangan.trim() || keterangan.length > 60 || !(Number(jumlah) > 0);

  const kirim = (e) => {
    e.preventDefault();
    if (tidakValid) return;
    onTambah({ id: Date.now(), keterangan: keterangan.trim(), jumlah: Number(jumlah), tipe });
    setKeterangan('');
    setJumlah('');
  };

  return (
    <form className="baris" onSubmit={kirim}>
      <input placeholder="Keterangan" maxLength={60} value={keterangan}
        onChange={(e) => setKeterangan(e.target.value)} />
      <input type="number" min="1" placeholder="Jumlah (Rp)" value={jumlah}
        onChange={(e) => setJumlah(e.target.value)} />
      <select value={tipe} onChange={(e) => setTipe(e.target.value)}>
        <option>Pemasukan</option>
        <option>Pengeluaran</option>
      </select>
      <button disabled={tidakValid}>Tambah</button>
    </form>
  );
}
export default TransaksiForm;
