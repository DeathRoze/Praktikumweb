// data/dataProyek.js
// Ganti username, judul, deskripsi, dan nama repositori dengan proyek Anda yang sebenarnya.
const GITHUB_USERNAME = 'username-anda';

const buatUrlRepo = (namaRepo) => `https://github.com/${GITHUB_USERNAME}/${namaRepo}`;

export const daftarProyek = [
  {
    id: 1,
    judul: 'Aplikasi Inventori Barang',
    deskripsi:
      'Aplikasi desktop untuk mencatat stok barang masuk dan keluar, lengkap dengan validasi input pada setiap form.',
    teknologi: ['Java', 'Swing', 'CardLayout'],
    urlRepo: buatUrlRepo('aplikasi-inventori-barang'),
  },
  {
    id: 2,
    judul: 'Landing Page Responsif',
    deskripsi:
      'Halaman promosi satu halaman yang menyesuaikan tampilannya dari layar ponsel hingga layar lebar.',
    teknologi: ['HTML', 'CSS', 'JavaScript'],
    urlRepo: buatUrlRepo('landing-page-responsif'),
  },
  {
    id: 3,
    judul: 'Katalog Mata Kuliah',
    deskripsi:
      'Daftar mata kuliah semester berjalan yang dirender dari data array menggunakan komponen React.',
    teknologi: ['React', 'Vite', 'JSX'],
    urlRepo: buatUrlRepo('katalog-mata-kuliah'),
  },
  {
    id: 4,
    judul: 'Pencatat Tugas Kuliah',
    deskripsi:
      'Aplikasi web untuk mencatat tugas kuliah beserta tenggat dan status pengerjaannya.',
    teknologi: ['Laravel', 'MySQL', 'Blade'],
    urlRepo: buatUrlRepo('pencatat-tugas-kuliah'),
  },
];
