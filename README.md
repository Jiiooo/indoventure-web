# IndoVenture Web

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Website IndoVenture: platform untuk menemukan dan merencanakan perjalanan ke destinasi wisata di Indonesia. Versi web ini melengkapi aplikasi mobile [IndoVenture (Android/Kotlin)](https://github.com/Jiiooo/Indoventure) dan [IndoVenture (Flutter)](https://github.com/Jiiooo/pbl_if14).

**Demo:** https://indoventure-web.vercel.app (deploy otomatis dari branch `main` lewat Vercel)

## Screenshot

![Beranda](docs/screenshots/beranda.jpg)

| Destinasi | Tentang |
|:---:|:---:|
| ![Destinasi](docs/screenshots/destinasi.jpg) | ![Tentang](docs/screenshots/tentang.jpg) |

| Hubungi Kami | Masuk |
|:---:|:---:|
| ![Hubungi Kami](docs/screenshots/hubungi-kami.jpg) | ![Masuk](docs/screenshots/login.jpg) |

| Daftar | Beranda di HP (375px) |
|:---:|:---:|
| ![Daftar](docs/screenshots/register.jpg) | <img src="docs/screenshots/beranda-hp.jpg" alt="Beranda di layar HP" width="260"> |

## Fitur

- **Beranda** dengan video latar bergantian (bisa dijeda, diam bila pengguna memilih gerak minimal) dan pencarian destinasi.
- **Destinasi** dengan pencarian, saringan kategori, tautan ke Google Maps, dan formulir usulan destinasi.
- **Tentang, Hubungi Kami, Masuk, Daftar, Lupa kata sandi,** serta halaman 404.
- **Asisten wisata** mengambang yang menjawab dari data destinasi di aplikasi (pencocokan kata kunci, bukan AI).
- **Responsif dan aksesibel:** label formulir, fokus keyboard terlihat, tautan lewati ke konten, teks alternatif gambar.

> Semua formulir masih demo: isian divalidasi di browser, tetapi tidak dikirim atau disimpan.

## Tech Stack

| Bagian | Teknologi |
|---|---|
| Frontend | React 18, Vite 5, React Router 6 |
| Styling | Tailwind CSS, PostCSS, Autoprefixer |
| Ikon & huruf | React Icons (Phosphor), Plus Jakarta Sans (di-host sendiri) |
| Backend (eksperimen) | Node.js, Express, MySQL |
| Deploy | Vercel |

## Struktur Project

```
frontend/            # Aplikasi React (Vite) yang di-deploy
├── src/pages/       # Satu berkas per halaman
├── src/components/  # Navbar, Footer, kartu foto, formulir, asisten
├── src/data/        # Data destinasi
├── src/assets/      # Foto, video latar, dan poster video
└── vercel.json      # Rewrite SPA agar semua route mengarah ke index.html
backend/             # Server Express + MySQL sederhana (belum dipakai frontend)
```

## Menjalankan

Prasyarat: [Node.js](https://nodejs.org/) 18 atau lebih baru.

```bash
git clone https://github.com/Jiiooo/indoventure-web.git
cd indoventure-web/frontend
npm install
npm run dev
```

Build untuk produksi:

```bash
npm run build
npm run preview
```

## Deploy ke Vercel

Import repo ini di [vercel.com/new](https://vercel.com/new), lalu atur:

- **Root Directory:** `frontend`
- **Framework Preset:** Vite (terdeteksi otomatis)

## Lisensi

[MIT](LICENSE) © Jiiooo
