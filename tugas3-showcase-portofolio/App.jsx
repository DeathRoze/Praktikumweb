// App.jsx - Tugas 3: Showcase Portofolio Mini
import React from 'react';
import ShowcasePortofolio from './ShowcasePortofolio';

function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 24px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ color: '#1B365D', margin: '0 0 8px 0' }}>Praktikum Pemrograman Web</h1>
        <p style={{ color: '#666', fontSize: '15px' }}>Modul 1 - Tugas 3: Showcase Portofolio Mini</p>
      </header>

      <ShowcasePortofolio />
    </div>
  );
}

export default App;
