// src/JudulSeksi.jsx
import React from 'react';

// Props khusus 'children': isi teks yang ditulis di antara tag pembuka dan penutup.
function JudulSeksi({ children }) {
  return (
    <h2
      style={{
        color: '#2C3E50',
        borderBottom: '2px solid #E1E4E8',
        paddingBottom: '8px',
      }}
    >
      {children}
    </h2>
  );
}

export default JudulSeksi;
