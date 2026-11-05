// App.jsx - Tugas 2: Pemisahan Modul Komponen (ItemMatkul)
// App.jsx hanya melakukan iterasi data dan memanggil <ItemMatkul key={...} {...props} />
import React from 'react';
import ItemMatkul from './ItemMatkul';
import JudulSeksi from './JudulSeksi';
import { daftarMatkul } from './data/dataMatkul';

function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 24px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ color: '#1B365D', margin: '0 0 8px 0' }}>Praktikum Pemrograman Web</h1>
        <p style={{ color: '#666', fontSize: '15px' }}>Modul 1 - Tugas 2: Komponen ItemMatkul</p>
      </header>

      <section>
        <JudulSeksi>Daftar Rencana Praktikum Semester (List Rendering)</JudulSeksi>
        <div style={{ display: 'grid', gap: '12px' }}>
          {daftarMatkul.map((matkul) => (
            <ItemMatkul key={matkul.id} {...matkul} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
