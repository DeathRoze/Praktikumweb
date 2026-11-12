// src/App.jsx - Catatan Keuangan Mini
import { useState, useEffect } from 'react';
import './App.css';
import Kartu from './Kartu';
import RingkasanSaldo from './RingkasanSaldo';
import FormTransaksi from './FormTransaksi';
import DaftarTransaksi from './DaftarTransaksi';

function App() {
  // State utama: ambil dari localStorage jika ada, jika tidak mulai dari array kosong
  const [daftarTransaksi, setDaftarTransaksi] = useState(() => {
    try {
      const dataTersimpan = localStorage.getItem('catatan-keuangan');
      return dataTersimpan ? JSON.parse(dataTersimpan) : [];
    } catch {
      return []; // jika isi localStorage rusak, mulai dari kosong
    }
  });

  // useEffect: simpan ke localStorage setiap kali daftarTransaksi berubah
  useEffect(() => {
    localStorage.setItem('catatan-keuangan', JSON.stringify(daftarTransaksi));
  }, [daftarTransaksi]);

  // Menambah transaksi: buat array BARU (immutable)
  const tambahTransaksi = (data) => {
    const transaksiBaru = { id: Date.now(), ...data };
    setDaftarTransaksi([...daftarTransaksi, transaksiBaru]);
  };

  // Menghapus transaksi dengan .filter()
  const hapusTransaksi = (id) => {
    setDaftarTransaksi(daftarTransaksi.filter((transaksi) => transaksi.id !== id));
  };

  // Nilai turunan (tidak disimpan sebagai state): dihitung otomatis dari daftarTransaksi
  const totalMasuk = daftarTransaksi
    .filter((transaksi) => transaksi.jenis === 'pemasukan')
    .reduce((jumlah, transaksi) => jumlah + transaksi.nominal, 0);

  const totalKeluar = daftarTransaksi
    .filter((transaksi) => transaksi.jenis === 'pengeluaran')
    .reduce((jumlah, transaksi) => jumlah + transaksi.nominal, 0);

  const saldo = totalMasuk - totalKeluar;

  return (
    <div className="wadah">
      <h1 className="judul">Catatan Keuangan Mini</h1>
      <p className="subjudul">Laboratorium Informatika - Modul 2: Tugas 3</p>

      <Kartu judul="Ringkasan Saldo">
        <RingkasanSaldo saldo={saldo} totalMasuk={totalMasuk} totalKeluar={totalKeluar} />
      </Kartu>

      <Kartu judul="Tambah Transaksi">
        <FormTransaksi onTambah={tambahTransaksi} />
      </Kartu>

      <Kartu judul="Daftar Transaksi">
        <DaftarTransaksi daftar={daftarTransaksi} onHapus={hapusTransaksi} />
      </Kartu>
    </div>
  );
}

export default App;
