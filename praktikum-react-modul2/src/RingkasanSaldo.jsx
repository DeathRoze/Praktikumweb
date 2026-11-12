// src/RingkasanSaldo.jsx
// Komponen presentasi: hanya menerima angka lewat props dan menampilkannya.
function formatRupiah(angka) {
  return 'Rp ' + Math.abs(angka).toLocaleString('id-ID');
}

function RingkasanSaldo({ saldo, totalMasuk, totalKeluar }) {
  return (
    <div>
      <p className="saldo-label">Saldo saat ini</p>
      {/* className dinamis: hijau jika saldo >= 0, merah jika minus */}
      <p className={saldo >= 0 ? 'saldo-nilai hijau' : 'saldo-nilai merah'}>
        {saldo < 0 && '-'}{formatRupiah(saldo)}
      </p>

      <div className="ringkasan-baris">
        <div className="ringkasan-kotak">
          Pemasukan
          <strong className="hijau">{formatRupiah(totalMasuk)}</strong>
        </div>
        <div className="ringkasan-kotak">
          Pengeluaran
          <strong className="merah">{formatRupiah(totalKeluar)}</strong>
        </div>
      </div>
    </div>
  );
}

export default RingkasanSaldo;
