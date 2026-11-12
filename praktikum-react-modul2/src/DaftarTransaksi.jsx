// src/DaftarTransaksi.jsx
// Menampilkan daftar transaksi, atau pesan khusus jika belum ada transaksi.
import ItemTransaksi from './ItemTransaksi';

function DaftarTransaksi({ daftar, onHapus }) {
  if (daftar.length === 0) {
    return <p className="kosong">Belum ada transaksi. Catat pemasukan atau pengeluaran pertamamu!</p>;
  }

  return (
    <ul className="daftar">
      {daftar.map((transaksi) => (
        <ItemTransaksi key={transaksi.id} transaksi={transaksi} onHapus={onHapus} />
      ))}
    </ul>
  );
}

export default DaftarTransaksi;
