# IndoVenture Web

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Website IndoVenture: platform untuk menemukan dan merencanakan perjalanan ke destinasi wisata di Indonesia. Versi web ini melengkapi aplikasi mobile [IndoVenture (Android/Kotlin)](https://github.com/Jiiooo/Indoventure) dan [IndoVenture (Flutter)](https://github.com/Jiiooo/pbl_if14).

## Screenshot

| Destinasi | Tentang |
|:---:|:---:|
| ![Destinasi](docs/screenshots/destinasi.jpg) | ![Tentang](docs/screenshots/tentang.jpg) |

| Masuk |
|:---:|
| ![Masuk](docs/screenshots/login.jpg) |

## Fitur

- **Landing page dengan video latar** yang berganti otomatis dan kartu pintasan Rekomendasi, Trending, dan Destinasi.
- **Halaman Destinasi, Tentang, dan Hubungi Kami** dengan navigasi antarhalaman (React Router).
- **Halaman autentikasi:** masuk, daftar, dan lupa kata sandi (tampilan antarmuka).
- **Chatbot mengambang** yang bisa digeser (react-draggable).
- **Animasi dan carousel** dengan Framer Motion, Swiper, dan React Slick.
- **Desain responsif** dengan Tailwind CSS.

## Tech Stack

| Bagian | Teknologi |
|---|---|
| Frontend | React 18, Vite 5, React Router 6 |
| Styling | Tailwind CSS, PostCSS, Autoprefixer |
| UI & animasi | Framer Motion, Swiper, React Slick, Font Awesome, React Icons |
| Backend (eksperimen) | Node.js, Express, MySQL |
| Deploy | Vercel |

## Struktur Project

```
frontend/            # Aplikasi React (Vite) yang di-deploy
├── src/component/   # Navbar, Beranda, Tentang, Hubungi Kami, Chatbot
├── src/layouts/     # Destinasi, Masuk, Daftar, Lupa kata sandi, Profil
├── src/assets/      # Gambar dan video latar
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
