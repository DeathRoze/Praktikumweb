// src/FormTransaksi.jsx
// Formulir terkendali: setiap input terhubung ke state lokal (value + onChange).
import { useState } from 'react';

function FormTransaksi({ onTambah }) {
  const [keterangan, setKeterangan] = useState('');
  const [nominal, setNominal] = useState(''); // tetap berupa teks selama diketik
  const [jenis, setJenis] = useState('pemasukan');

  // Nilai input selalu teks, jadi diubah ke angka dengan Number() sebelum divalidasi
  const angka = Number(nominal);
  const nominalTidakValid = nominal !== '' && (isNaN(angka) || angka <= 0);
  const tidakValid = keterangan.trim() === '' || nominal === '' || nominalTidakValid;

  const tanganiKirim = (event) => {
    event.preventDefault(); // cegah halaman reload
    if (tidakValid) return;

    onTambah({ keterangan: keterangan.trim(), nominal: angka, jenis: jenis }); // lapor ke App

    setKeterangan('');
    setNominal('');
    setJenis('pemasukan');
  };

  return (
    <form onSubmit={tanganiKirim}>
      <div className="baris">
        <input
          className="input"
          type="text"
          placeholder="Keterangan (contoh: Uang saku)"
          value={keterangan}
          onChange={(event) => setKeterangan(event.target.value)}
        />
        <input
          className="input"
          type="number"
          placeholder="Nominal"
          value={nominal}
          onChange={(event) => setNominal(event.target.value)}
        />
      </div>

      <div className="baris" style={{ marginTop: 8 }}>
        <select
          className="input"
          value={jenis}
          onChange={(event) => setJenis(event.target.value)}
        >
          <option value="pemasukan">Pemasukan</option>
          <option value="pengeluaran">Pengeluaran</option>
        </select>
        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah Transaksi
        </button>
      </div>

      {nominalTidakValid && <p className="galat">Nominal harus berupa angka lebih dari 0.</p>}
    </form>
  );
}

export default FormTransaksi;
