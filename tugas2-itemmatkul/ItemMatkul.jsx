// src/ItemMatkul.jsx
import React from 'react';

// Props: kode, nama, sks, hari
// Properti 'id' ikut terkirim lewat spread {...matkul} tetapi tidak dipakai di sini.
// Atribut 'key' dipasang oleh parent (App.jsx) dan tidak pernah masuk ke props.
function ItemMatkul({ kode, nama, sks, hari }) {
  return (
    <div
      style={{
        padding: '14px 18px',
        backgroundColor: '#F8F9FA',
        borderLeft: '5px solid #1B365D',
        borderRadius: '4px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <div>
        <span style={{ fontWeight: 'bold', color: '#1B365D' }}>{kode}</span>
        {' - '}
        {nama}
        <div style={{ fontSize: '12px', color: '#777', marginTop: '4px' }}>
          Jadwal sesi: {hari}
        </div>
      </div>
      <span
        style={{
          backgroundColor: '#E1E4E8',
          padding: '4px 10px',
          borderRadius: '12px',
          fontSize: '13px',
          whiteSpace: 'nowrap',
        }}
      >
        {sks} SKS
      </span>
    </div>
  );
}

export default ItemMatkul;
