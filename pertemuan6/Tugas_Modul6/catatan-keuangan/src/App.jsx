import { useState, useEffect } from 'react';
import './App.css';
import TransaksiForm from './components/TransaksiForm';
import TransaksiList from './components/TransaksiList';
import Ringkasan from './components/Ringkasan';

function App() {
  const [transaksi, setTransaksi] = useState(
    () => JSON.parse(localStorage.getItem('catatan-keuangan')) ?? []
  );
  const [filter, setFilter] = useState('Semua');

  useEffect(() => {
    localStorage.setItem('catatan-keuangan', JSON.stringify(transaksi));
  }, [transaksi]);

  const tambah = (baru) => setTransaksi([...transaksi, baru]);
  const hapus = (id) => setTransaksi(transaksi.filter((t) => t.id !== id));
  const tampil = transaksi.filter((t) => filter === 'Semua' || t.tipe === filter);

  return (
    <main className="wadah">
      <h1>Catatan Keuangan Pribadi</h1>
      <Ringkasan transaksi={transaksi} />
      <div className="kartu"><TransaksiForm onTambah={tambah} /></div>
      <div className="kartu baris">
        {['Semua', 'Pemasukan', 'Pengeluaran'].map((f) => (
          <button key={f} className={f === filter ? '' : 'pasif'} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="kartu"><TransaksiList transaksi={tampil} onHapus={hapus} /></div>
    </main>
  );
}
export default App;
