// src/KartuProyek.jsx
import React from 'react';

// Props: judul, deskripsi, teknologi (array of string), urlRepo
// Menampilkan: Judul Proyek, Ringkasan Deskripsi, Tagar Teknologi, Tombol Tautan GitHub.
function KartuProyek({ judul, deskripsi, teknologi, urlRepo }) {
  return (
    <article
      style={{
        display: 'flex',
        flexDirection: 'column',
        padding: '20px',
        border: '1px solid #D0D7DE',
        borderRadius: '10px',
        backgroundColor: '#FFFFFF',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      }}
    >
      <h3 style={{ margin: '0 0 8px 0', color: '#1B365D' }}>{judul}</h3>

      <p style={{ margin: '0 0 16px 0', fontSize: '14px', lineHeight: 1.5, color: '#555' }}>
        {deskripsi}
      </p>

      {/* Tagar teknologi: list rendering kedua, key memakai nama teknologi (unik per proyek) */}
      <ul
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px',
          margin: '0 0 20px 0',
          padding: 0,
          listStyle: 'none',
        }}
      >
        {teknologi.map((tek) => (
          <li
            key={tek}
            style={{
              padding: '3px 10px',
              borderRadius: '12px',
              backgroundColor: '#E8EEF7',
              color: '#1B365D',
              fontSize: '12px',
              fontWeight: 'bold',
            }}
          >
            #{tek}
          </li>
        ))}
      </ul>

      {/* Tombol tautan: elemen <a> bergaya tombol agar bisa dibuka di tab baru.
          rel="noopener noreferrer" mencegah halaman tujuan mengakses window.opener. */}
      <a
        href={urlRepo}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          marginTop: 'auto',
          alignSelf: 'flex-start',
          padding: '9px 18px',
          borderRadius: '6px',
          backgroundColor: '#1B365D',
          color: '#FFFFFF',
          fontSize: '13px',
          fontWeight: 'bold',
          textDecoration: 'none',
        }}
      >
        Buka repositori GitHub
      </a>
    </article>
  );
}

export default KartuProyek;
