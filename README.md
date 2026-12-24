# Explore Patung Seribu

Website informasi pariwisata **Patung Seribu** (Vihara Ksitigarbha Bodhisattva), destinasi wisata religi dan budaya di perbukitan Jl. Asia Afrika, Tanjungpinang Timur, Kepulauan Riau.

Proyek ini dibuat untuk memenuhi tugas mata kuliah **Perancangan Web**, Program Studi Teknik Informatika, Fakultas Teknik dan Teknologi Kemaritiman, Universitas Maritim Raja Ali Haji.

🔗 **Demo:** [januarakbarr.github.io/wisata-patung-seribu](https://januarakbarr.github.io/wisata-patung-seribu/)

---

## Daftar Isi

- [Halaman](#halaman)
- [Fitur](#fitur)
- [Teknologi](#teknologi)
- [Struktur Folder](#struktur-folder)
- [Cara Menjalankan](#cara-menjalankan)
- [Konvensi Kode](#konvensi-kode)
- [Tim Pengembang](#tim-pengembang)

---

## Halaman

| Halaman | File | Isi |
| --- | --- | --- |
| Beranda | `index.html` | Ringkasan seluruh situs: profil, daya tarik, fasilitas, galeri, panduan, tiket |
| Profil & Sejarah | `profil.html` | Profil singkat, statistik, linimasa sejarah, keunikan, informasi umum |
| Daya Tarik | `daya-tarik.html` | Ekspresi patung Lohan, arsitektur, pengalaman lain, nominasi API 2019 |
| Galeri | `galeri.html` | Kumpulan foto dengan filter kategori dan tampilan foto besar |
| Fasilitas | `fasilitas.html` | Fasilitas di dalam kawasan vihara dan fasilitas pendukung di sekitarnya |
| Panduan & Aturan | `panduan.html` | Persiapan sebelum berkunjung dan etika selama berada di lokasi |
| Tiket & Lokasi | `tiket-lokasi.html` | Harga tiket, kalkulator tiket, cara membeli, lokasi, dan perencana rute |

---

## Fitur

**Tampilan dan navigasi**
- Navbar *sticky* yang berganti warna saat halaman digulir
- Menu HP (*burger*) dengan animasi buka dan tutup yang halus
- Desain responsif untuk laptop, tablet, dan HP
- Animasi muncul berurutan saat konten terlihat di layar
- Efek *hover* pada kartu

**Interaktif**
- **Galeri:** filter kategori foto dan *popup* foto besar (*lightbox*) yang bisa ditutup dengan tombol ✕, tombol Esc, atau klik di luar foto
- **Profil:** angka statistik yang menghitung naik saat terlihat
- **Kalkulator tiket:** menghitung total biaya rombongan secara langsung, lengkap dengan validasi isian
- **Rencanakan rute:** form titik awal dan jenis kendaraan yang membuka rute di Google Maps
- **Plus Code:** klik untuk menyalin kode lokasi

**Kualitas**
- Gambar memakai format **WebP**
- Favicon memakai logo teratai (`assets/icons/logo-teratai.svg`)
- Form tetap berfungsi tanpa JavaScript
- Aksesibilitas: setiap input memiliki `<label>`, pesan error dibacakan pembaca layar, dan animasi dimatikan untuk pengguna yang memilih *reduce motion*

---

## Teknologi

- **HTML5** untuk struktur halaman
- **CSS3** untuk tampilan (Grid, Flexbox, *custom properties*, `clamp()`, *media query*)
- **JavaScript** (*vanilla*) untuk interaksi
- **Google Fonts:** Newsreader dan Plus Jakarta Sans
- **Google Maps:** peta *embed* dan tautan rute
- **GitHub Pages** untuk *hosting*

---

## Struktur Folder

```
wisata-patung-seribu/
├── index.html              # Beranda
├── profil.html
├── daya-tarik.html
├── galeri.html
├── fasilitas.html
├── panduan.html
├── tiket-lokasi.html
├── css/
│   ├── global.css          # Dipakai semua halaman
│   ├── beranda.css         # Khusus satu halaman
│   ├── profil.css
│   ├── daya-tarik.css
│   ├── galeri.css
│   ├── fasilitas.css
│   ├── panduan.css
│   └── tiket-lokasi.css
├── js/
│   ├── script.js           # Dipakai semua halaman
│   ├── galeri.js           # Khusus satu halaman
│   ├── profil.js
│   └── tiket-lokasi.js
└── assets/
    ├── icons/              # Logo dan ikon fasilitas (SVG)
    └── images/             # Foto (WebP)
        └── galeri/
```

---

## Cara Menjalankan

Situs ini statis, jadi tidak perlu proses *build* atau instalasi.

1. *Clone* repositori

   ```bash
   git clone https://github.com/januarakbarr/wisata-patung-seribu.git
   cd wisata-patung-seribu
   ```

2. Buka `index.html` langsung di browser dengan ekstensi **Live Server** di VS Code.

> Koneksi internet diperlukan untuk memuat font dan peta Google Maps.


## Tim Pengembang

**Kelompok 4**

| Nama | NIM |
| --- | --- |
| Salsabila | 2501020065 |
| Sindi Agustin | 2501020062 |
| Muhammad Syafiq | 2501020059 |
| Nurlailatul Karimah | 2501020081 |
| M. Farizqi Fahmi | 2501020083 |
| Mohammad Tirta Ramadhan | 2501020079 |
| Muhammad Januar Akbar | 2501020051 |

**Dosen Pengampu:** Berta Erwin Slam, S.T., M.Kom.

**Mata Kuliah:** Perancangan Web

Program Studi Teknik Informatika
Fakultas Teknik dan Teknologi Kemaritiman
Universitas Maritim Raja Ali Haji, 2026

---
