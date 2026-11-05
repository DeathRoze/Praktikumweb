// src/BadgeSkill.jsx
import React from 'react';

// Pemetaan level -> skema warna badge.
// Memakai object lookup agar tidak perlu rantai if/else atau ternary bersarang.
const WARNA_LEVEL = {
  Pemula: { latar: '#FFF3CD', teks: '#856404', garis: '#F0D98A' },
  Menengah: { latar: '#D1ECF1', teks: '#0C5460', garis: '#9FD3DE' },
  Mahir: { latar: '#D4EDDA', teks: '#155724', garis: '#A3D6AE' },
};

// Warna cadangan bila level yang dikirim di luar tiga nilai yang valid.
const WARNA_DEFAULT = { latar: '#E9ECEF', teks: '#495057', garis: '#CED4DA' };

// Props: namaSkill (string) dan level ('Pemula' | 'Menengah' | 'Mahir')
function BadgeSkill({ namaSkill, level }) {
  const warna = WARNA_LEVEL[level] || WARNA_DEFAULT;

  return (
    <span
      title={`${namaSkill}, level ${level}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '5px 12px',
        borderRadius: '20px',
        border: `1px solid ${warna.garis}`,
        backgroundColor: warna.latar,
        color: warna.teks,
        fontSize: '13px',
      }}
    >
      <strong>{namaSkill}</strong>
      <span style={{ fontSize: '11px', fontWeight: 'bold', opacity: 0.85 }}>{level}</span>
    </span>
  );
}

export default BadgeSkill;
