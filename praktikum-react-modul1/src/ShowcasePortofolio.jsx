// src/ShowcasePortofolio.jsx
import React from 'react';
import JudulSeksi from './JudulSeksi';
import KartuProyek from './KartuProyek';
import { daftarProyek } from './data/dataProyek';

function ShowcasePortofolio() {
  return (
    <section style={{ marginBottom: '32px' }}>
      <JudulSeksi>Showcase Portofolio Mini</JudulSeksi>

      {/* auto-fit + minmax: kartu otomatis turun ke 1 kolom di layar sempit */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
        }}
      >
        {daftarProyek.map((proyek) => (
          <KartuProyek key={proyek.id} {...proyek} />
        ))}
      </div>
    </section>
  );
}

export default ShowcasePortofolio;
