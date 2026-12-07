# Taman Pintar

**Taman Pintar** adalah website edukasi anak responsif bertema taman cerah dengan konsep **1 Tema Besar, 3 Mini-Games**. Proyek ini dibangun menggunakan **100% Native HTML5, CSS3, dan Vanilla JavaScript** tanpa framework atau library eksternal apa pun, dengan arsitektur *multi-page* (file HTML, CSS, dan JS terpisah untuk setiap halaman).

---

## Tentang Website Ini

Taman Pintar dirancang untuk membantu anak-anak belajar sambil bermain dengan tampilan kartun 2D yang ramah anak, tombol 3D interaktif, serta efek suara ceria.

### 3 Mini-Games yang Tersedia

1. **Matematika Seru! (`matematika.html`)**
   - Latihan penjumlahan dan pengurangan acak (angka 1–10) dengan visual buah apel.
   - Dilengkapi 3 pilihan jawaban besar, skor bintang, animasi konfeti saat benar, dan getar halus tanpa pesan galak saat salah.
2. **Belajar Abjad A–Z (`abjad.html`)**
   - Flashcard lengkap 26 huruf (A–Z) beserta kata bahasa Inggris, arti bahasa Indonesia, dan ilustrasi objek.
   - Tombol speaker menggunakan **Web Speech API** (`en-US`) untuk melatih pelafalan, serta bar navigasi huruf A–Z di bagian bawah.
3. **Mewarnai Gambar (`mewarnai.html`)**
   - Kanvas mewarnai 2-layer (`<canvas>` + overlay sketsa dengan `mix-blend-mode: multiply`) agar garis sketsa hitam-putih tidak tertimpa warna.
   - Mendukung mouse dan sentuhan layar (*Pointer Events*), pilihan 4 sketsa (Kucing, Apel, Mobil, Dino), kuas, penghapus, 3 ukuran kuas, palet 8 warna cerah, tombol Reset, dan Simpan PNG.

---

## Struktur Proyek

```text
Web-AnakAnak/
├── index.html          # Halaman utama (Home) dengan 3 kartu menu game
├── matematika.html     # Halaman game Matematika Seru!
├── abjad.html          # Halaman game Belajar Abjad A-Z
├── mewarnai.html       # Halaman game Mewarnai Gambar
├── assets/
│   └── images/         # Aset gambar dummy SVG (maskot, apel, 4 sketsa, 26 objek abjad A-Z)
├── css/
│   ├── global.css      # Styling bersama (latar taman, font, tombol 3D, header, responsif)
│   ├── home.css        # Styling halaman utama
│   ├── matematika.css  # Styling Matematika Seru!
│   ├── abjad.css       # Styling Belajar Abjad A-Z
│   └── mewarnai.css    # Styling Mewarnai Gambar
└── js/
    ├── audio.js        # Efek suara Web Audio API & kontrol mute/unmute
    ├── matematika.js   # Logika soal, skor bintang, & konfeti
    ├── abjad.js        # Data 26 huruf A-Z & Web Speech API
    └── mewarnai.js     # Logika kanvas 2-layer, alat gambar, & unduh PNG
```

---

## Cara Menjalankan

1. Clone atau unduh repositori ini.
2. Buka langsung file `index.html` di browser modern (Chrome, Safari, Firefox, Edge), atau jalankan dengan *local server* pilihan Anda.

---

## Kontribusi: Silakan Tambahkan Apa yang Kurang!

Proyek ini masih terbuka untuk terus dikembangkan. Jika Anda ikut mengerjakan atau ingin berkontribusi, silakan bantu melengkapi bagian-bagian yang masih kurang, antara lain:

- **Aset Gambar Asli:** Seluruh gambar saat ini masih menggunakan SVG *dummy/placeholder* di folder `assets/images/`. Anda bisa menggantinya dengan ilustrasi PNG/JPG asli yang lebih detail (komentar penanda sudah tersedia di bagian `src` pada file HTML dan JS).
- **Variasi Soal & Level Matematika:** Menambahkan pilihan tingkat kesulitan, mode perkalian/pembagian sederhana, atau variasi objek buah selain apel.
- **Audio & Narasi Suara:** Menambahkan rekaman suara (*voice-over*) bahasa Indonesia/Inggris yang lebih natural serta musik latar lembut yang bisa di-mute.
- **Fitur Mewarnai Tambahan:** Menambahkan fitur *Undo/Redo*, *Fill Bucket* (isi warna otomatis per area), serta koleksi sketsa gambar baru.
- **Pengujian Lintas Perangkat:** Menguji tampilan dan interaksi sentuh di berbagai ukuran layar HP, tablet, dan browser.

Jangan ragu untuk membuat *issue* atau *pull request* untuk menambahkan fitur maupun perbaikan yang masih kurang!
