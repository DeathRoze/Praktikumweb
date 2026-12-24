import { useState, useEffect } from 'react';
import './App.css';
import TransaksiForm from './components/TransaksiForm';

function App() {
  const [transaksi, setTransaksi] = useState(
    () => JSON.parse(localStorage.getItem('catatan-keuangan')) ?? []
  );

  useEffect(() => {
    localStorage.setItem('catatan-keuangan', JSON.stringify(transaksi));
  }, [transaksi]);

  const tambah = (baru) => setTransaksi([...transaksi, baru]);

  return (
    <main className="wadah">
      <h1>Catatan Keuangan Pribadi</h1>
      <div className="kartu"><TransaksiForm onTambah={tambah} /></div>
    </main>
  );
}
export default App;
