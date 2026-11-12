// src/ItemTransaksi.jsx
// Satu baris transaksi. Nominal hijau untuk pemasukan, merah untuk pengeluaran.
function ItemTransaksi({ transaksi, onHapus }) {
  const masuk = transaksi.jenis === 'pemasukan';

  return (
    <li className="item">
      <div className="item-info">
        {transaksi.keterangan}
        <small>{masuk ? 'Pemasukan' : 'Pengeluaran'}</small>
      </div>

      <span className={masuk ? 'item-nominal hijau' : 'item-nominal merah'}>
        {masuk ? '+' : '-'}Rp {transaksi.nominal.toLocaleString('id-ID')}
      </span>

      <button
        className="tombol tombol-merah tombol-kecil"
        onClick={() => onHapus(transaksi.id)}
      >
        Hapus
      </button>
    </li>
  );
}

export default ItemTransaksi;
