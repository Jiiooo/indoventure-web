# IndoVenture Web

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

IndoVenture is a website for discovering and planning trips to tourist destinations across Indonesia. This web version complements the mobile apps [IndoVenture (Android/Kotlin)](https://github.com/Jiiooo/Indoventure) and [IndoVenture (Flutter)](https://github.com/Jiiooo/pbl_if14).

**Live demo:** https://indoventure-web.vercel.app

## Screenshots

![Home](docs/screenshots/beranda.jpg)

| Destinations | About |
|:---:|:---:|
| ![Destinations](docs/screenshots/destinasi.jpg) | ![About](docs/screenshots/tentang.jpg) |

| Contact | Login |
|:---:|:---:|
| ![Contact](docs/screenshots/hubungi-kami.jpg) | ![Login](docs/screenshots/login.jpg) |

| Register | Home on mobile (375px) |
|:---:|:---:|
| ![Register](docs/screenshots/register.jpg) | <img src="docs/screenshots/beranda-hp.jpg" alt="Home page on a phone screen" width="260"> |

## Features

- **Home page** with rotating background videos (pausable, and static if the visitor prefers reduced motion) and destination search.
- **Destinations** with search, category filters, Google Maps links, and a form to suggest new places.
- **About, Contact, Login, Register, Forgot password**, and a 404 page.
- **Travel assistant**: a floating chat widget that answers from the destination data using keyword matching (it is not an AI model).
- **Responsive and accessible**: labeled form fields, visible keyboard focus, a skip-to-content link, and image alt text.

> All forms are demos. Input is validated in the browser but never sent or stored.

## Tech stack

| Area | Technology |
|---|---|
| Frontend | React 18, Vite 5, React Router 6 |
| Styling | Tailwind CSS, PostCSS, Autoprefixer |
| Icons and font | React Icons (Phosphor), Plus Jakarta Sans (self-hosted) |
| Backend (experimental) | Node.js, Express, MySQL |
| Hosting | Vercel |

## Project structure

```
frontend/            # The React (Vite) app that gets deployed
├── src/pages/       # One file per page
├── src/components/  # Navbar, footer, photo card, forms, assistant
├── src/data/        # Destination data
├── src/assets/      # Photos, background videos, video posters
└── vercel.json      # SPA rewrite: every route serves index.html
backend/             # Small Express + MySQL server (not used by the frontend yet)
docs/screenshots/    # Images used in this README
```

## Running locally

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/Jiiooo/indoventure-web.git
cd indoventure-web/frontend
npm install
npm run dev
```

Other commands, all run from `frontend/`:

```bash
npm run lint      # ESLint
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Deployment

The repository is connected to Vercel through its Git integration:

- **Root directory:** `frontend`
- **Framework preset:** Vite (detected automatically)
- Every push to `main` deploys to production automatically.
- Every pull request gets its own preview deployment, with a link posted on the PR.

## License

[MIT](LICENSE) © Jiiooo
