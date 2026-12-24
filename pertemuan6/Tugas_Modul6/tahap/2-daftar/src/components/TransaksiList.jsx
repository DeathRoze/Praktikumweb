function TransaksiList({ transaksi, onHapus }) {
  if (transaksi.length === 0) return <p>Belum ada transaksi.</p>;
  return (
    <ul>
      {transaksi.map((t) => (
        <li key={t.id}>
          <span>{t.keterangan}</span>
          <b className={t.tipe}>Rp{t.jumlah.toLocaleString('id-ID')}</b>
          <button onClick={() => onHapus(t.id)}>Hapus</button>
        </li>
      ))}
    </ul>
  );
}
export default TransaksiList;
