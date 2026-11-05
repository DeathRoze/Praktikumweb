// App.jsx - Tugas 3: Showcase Portofolio Mini
import ShowcasePortofolio from './ShowcasePortofolio.jsx';

// Template Vite terbaru memberi #root text-align: center dan tema gelap otomatis,
// jadi pembungkus ini menetapkan ulang rata kiri, warna teks, dan latar putih.
const gayaHalaman = {
  flex: 1,
  boxSizing: 'border-box',
  padding: '40px 24px',
  backgroundColor: '#FFFFFF',
  color: '#2C3E50',
  textAlign: 'left',
  fontFamily: 'Arial, sans-serif',
};

function App() {
  return (
    <div style={gayaHalaman}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ color: '#1B365D', fontSize: '32px', letterSpacing: 'normal', margin: '0 0 8px 0' }}>
            Praktikum Pemrograman Web
          </h1>
          <p style={{ color: '#666', fontSize: '15px' }}>Modul 1 - Tugas 3: Showcase Portofolio Mini</p>
        </header>

        <ShowcasePortofolio />
      </div>
    </div>
  );
}

export default App;
