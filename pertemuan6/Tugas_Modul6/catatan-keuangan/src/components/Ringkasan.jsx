function Ringkasan({ transaksi }) {
  const total = (tipe) =>
    transaksi.filter((t) => t.tipe === tipe).reduce((n, t) => n + t.jumlah, 0);
  const masuk = total('Pemasukan');
  const keluar = total('Pengeluaran');
  const rp = (n) => 'Rp' + n.toLocaleString('id-ID');
  return (
    <div className="kartu">
      <div className="Pemasukan">Pemasukan: {rp(masuk)}</div>
      <div className="Pengeluaran">Pengeluaran: {rp(keluar)}</div>
      <h2>Saldo: {rp(masuk - keluar)}</h2>
    </div>
  );
}
export default Ringkasan;
