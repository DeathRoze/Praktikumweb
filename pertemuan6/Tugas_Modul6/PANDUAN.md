# Panduan (PowerShell)
## Tugas 1 & 2 - Kanban (selesaikan Tutorial 1-6 modul dulu)
    git checkout main; git pull origin main; git checkout -b fitur/pencarian-tugas
Tempel isi `kanban/PRD-tambahan.md` ke PRD.md (bagian 2), salin `pencarian.py` ke root proyek, lalu:
    python pencarian.py; npm run build
    git add PRD.md src; git commit -m "feat: pencarian tugas"; git push -u origin fitur/pencarian-tugas
Buka PR, tempel screenshot Preview URL Vercel di deskripsi, merge, lalu `git checkout main; git pull`.
Tugas 2: Settings > Collaborators > tambah asisten; cek Production URL sudah berisi pencarian.

## Tugas 3 - Catatan Keuangan
Buat repo GitHub kosong `catatan-keuangan`. Buat folder baru, salin ISI `tahap/0-fondasi` ke sana:
    npm install; npm run build
    git init; git branch -M main; git add .; git commit -m "chore: fondasi, PRD, RULES"
    git remote add origin https://github.com/<username>/catatan-keuangan.git; git push -u origin main
Import repo ke Vercel (preset Vite) dan tambahkan Collaborator.

Ulangi untuk `1-form` (fitur/form-transaksi), `2-daftar` (fitur/daftar-transaksi), `3-ringkasan` (fitur/ringkasan-filter):
    git checkout main; git pull; git checkout -b <cabang>
    # salin ISI folder tahap ke proyek (timpa)
    npm run build; git add .; git commit -m "feat: <nama fitur>"; git push -u origin <cabang>
Di GitHub buat PR (tulis: apa yang diubah, cara uji), cek Preview, Merge.

### Merge conflict (setelah PR 3)
1. Di web GitHub (main), ubah h1 di src/App.jsx menjadi `Buku Kas Saya`, commit.
2. TANPA pull, di lokal (cabang main) ubah h1 yang sama menjadi `Dompet Harian`:
    git add src/App.jsx; git commit -m "style: judul lokal"; git pull --no-rebase origin main
3. Pilih judul, hapus penanda konflik, lalu:
    git add src/App.jsx; git commit -m "chore: selesaikan konflik judul"; git push origin main
