// App.jsx - Tugas 1: Latihan Mandiri (BadgeSkill)
import KartuProfil from './KartuProfil.jsx';
import BadgeSkill from './BadgeSkill.jsx';
import JudulSeksi from './JudulSeksi.jsx';
import { daftarSkill } from './data/dataSkill.js';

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
          <p style={{ color: '#666', fontSize: '15px' }}>Modul 1 - Tugas 1: Komponen BadgeSkill</p>
        </header>

        <section>
          <JudulSeksi>Profil Mahasiswa Praktikan</JudulSeksi>

          <KartuProfil
            nama="Mochammad Ibnu Elang Dirgantara"
            npm="243040005"
            kelas="Informatika"
            status="Aktif"
          />

          {/* Daftar keahlian di bawah profil, warna badge mengikuti level */}
          <h3 style={{ color: '#2C3E50', margin: '0 0 10px 0', fontSize: '16px' }}>Keahlian</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {daftarSkill.map((skill) => (
              <BadgeSkill key={skill.id} namaSkill={skill.namaSkill} level={skill.level} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
