// src/Kartu.jsx
// Komponen pembungkus (sama seperti di Modul 2)
function Kartu({ judul, children }) {
  return (
    <section className="kartu">
      <h2>{judul}</h2>
      {children}
    </section>
  );
}

export default Kartu;
