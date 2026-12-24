# Jalankan dari folder papan-kanban-mandiri: python pencarian.py
p = 'src/components/TaskList.jsx'
s = open(p, encoding='utf-8').read()
def ganti(lama, baru):
    global s
    assert lama in s, 'Teks tidak ditemukan: ' + lama
    s = s.replace(lama, baru, 1)
ganti("useState('Semua');", "useState('Semua');\n  const [cari, setCari] = useState('');")
ganti("const filteredTasks = tasks.filter((task) => {", "const filteredTasks = tasks.filter((task) => {\n    if (!task.title.toLowerCase().includes(cari.trim().toLowerCase())) return false;")
ganti("{filteredTasks.length === 0", "<input className=\"input\" type=\"search\" placeholder=\"Cari tugas...\"\n        value={cari} onChange={(e) => setCari(e.target.value)}\n        style={{ width: '100%', marginTop: 10 }} />\n\n      {filteredTasks.length === 0")
open(p, 'w', encoding='utf-8').write(s)
print('Fitur pencarian ditambahkan.')
