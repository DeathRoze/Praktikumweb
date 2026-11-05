// App.jsx - Tugas 1: Latihan Mandiri (BadgeSkill)
import React from 'react';
import KartuProfil from './KartuProfil';
import BadgeSkill from './BadgeSkill';
import JudulSeksi from './JudulSeksi';
import { daftarSkill } from './data/dataSkill';

function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 24px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ color: '#1B365D', margin: '0 0 8px 0' }}>Praktikum Pemrograman Web</h1>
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
  );
} 

export default App;
