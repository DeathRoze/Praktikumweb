// src/KartuProfil.jsx
import React from 'react';

// Mengambil huruf pertama dari maksimal dua kata pertama pada nama.
function ambilInisial(nama) {
  return nama
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((kata) => kata[0])
    .join('')
    .toUpperCase();
}

// Komponen Functional menerima properti (props) melalui parameter fungsi
function KartuProfil({ nama, npm, kelas, status, fotoUrl }) {
  const gayaFoto = { width: '80px', height: '80px', borderRadius: '50%', flexShrink: 0 };

  return (
    <div
      style={{
        border: '1px solid #D0D7DE',
        borderRadius: '10px',
        padding: '20px',
        backgroundColor: '#FFFFFF',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        maxWidth: '450px',
        marginBottom: '20px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Catatan: layanan via.placeholder.com pada modul sudah tidak aktif,
            sehingga bila fotoUrl kosong ditampilkan avatar berisi inisial nama. */}
        {fotoUrl ? (
          <img
            src={fotoUrl}
            alt={`Foto ${nama}`}
            style={{ ...gayaFoto, objectFit: 'cover' }}
          />
        ) : (
          <div
            aria-hidden="true"
            style={{
              ...gayaFoto,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#1B365D',
              color: '#FFFFFF',
              fontSize: '28px',
              fontWeight: 'bold',
            }}
          >
            {ambilInisial(nama)}
          </div>
        )}

        <div>
          <h3 style={{ margin: '0 0 4px 0', color: '#1B365D' }}>{nama}</h3>
          <p style={{ margin: '2px 0', fontSize: '14px', color: '#555' }}>
            NPM: <strong>{npm}</strong>
          </p>
          <p style={{ margin: '2px 0', fontSize: '14px', color: '#555' }}>Kelas: {kelas}</p>
        </div>
      </div>

      <div style={{ marginTop: '16px', borderTop: '1px solid #E1E4E8', paddingTop: '10px' }}>
        <span
          style={{
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 'bold',
            backgroundColor: status === 'Aktif' ? '#D4EDDA' : '#FFF3CD',
            color: status === 'Aktif' ? '#155724' : '#856404',
          }}
        >
          Status Akademik: {status}
        </span>
      </div>
    </div>
  );
}

export default KartuProfil;
