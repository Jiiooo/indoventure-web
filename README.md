<a id="top"></a>

<div align="center">

<img src="frontend/src/assets/logo.webp" alt="IndoVenture logo" width="96">

# IndoVenture Web

**Discover and plan trips to tourist destinations across Indonesia.**

[![Live demo](https://img.shields.io/badge/demo-live%20on%20Vercel-000000?logo=vercel&logoColor=white)](https://indoventure-web.vercel.app)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Last commit](https://img.shields.io/github/last-commit/Jiiooo/indoventure-web?logo=github)](https://github.com/Jiiooo/indoventure-web/commits/main)

[**🌐 Live demo**](https://indoventure-web.vercel.app) &nbsp;·&nbsp;
[**🖼️ Screenshots**](#-screenshots) &nbsp;·&nbsp;
[**🚀 Getting started**](#-getting-started) &nbsp;·&nbsp;
[**🐞 Report a bug**](https://github.com/Jiiooo/indoventure-web/issues/new)

<br>

<img src="docs/demo.gif" alt="Demo: browsing the home page, searching destinations, filtering by category and chatting with the travel assistant" width="720">

<sub>Home page → destination search → category filter → travel assistant (recorded from the real app).</sub>

</div>

## 📑 Table of contents

- [About](#-about)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [How it works](#-how-it-works)
- [Tech stack](#-tech-stack)
- [Getting started](#-getting-started)
- [Project structure](#-project-structure)
- [Database](#-database)
- [Deployment](#-deployment)
- [Roadmap and known limitations](#-roadmap-and-known-limitations)
- [FAQ and troubleshooting](#-faq-and-troubleshooting)
- [Credits](#-credits)
- [License](#-license)

## ✨ About

IndoVenture is a website for discovering and planning trips to tourist destinations across Indonesia. This web version complements the mobile apps [IndoVenture (Android/Kotlin)](https://github.com/Jiiooo/Indoventure) and [IndoVenture (Flutter)](https://github.com/Jiiooo/pbl_if14). The interface is in Indonesian; this README is in English.

> [!NOTE]
> There is no live backend. Destinations are static data bundled with the app, and every form is a front-end demo (see [Known limitations](#-roadmap-and-known-limitations)).

<p align="right"><a href="#top">↑ back to top</a></p>

## 🖼️ Screenshots

| Home | Destinations |
|:---:|:---:|
| ![Home](docs/screenshots/beranda.jpg) | ![Destinations](docs/screenshots/destinasi.jpg) |

| About | Contact |
|:---:|:---:|
| ![About](docs/screenshots/tentang.jpg) | ![Contact](docs/screenshots/hubungi-kami.jpg) |

| Login | Register | Home on mobile (375 px) |
|:---:|:---:|:---:|
| ![Login](docs/screenshots/login.jpg) | ![Register](docs/screenshots/register.jpg) | <img src="docs/screenshots/beranda-hp.jpg" alt="Home page on a phone screen" width="200"> |

<p align="right"><a href="#top">↑ back to top</a></p>

## 🧭 Features

| | Feature |
|:---:|---|
| 🏠 | **Home page** with rotating background videos and destination search |
| 🗺️ | **Destinations** with search, category filters and Google Maps links |
| 💬 | **Travel assistant**, a floating chat widget (keyword matching, not an AI model) |
| 📝 | **Forms**: suggest a place, contact, login, register, forgot password (demo only) |
| ♿ | **Accessible and responsive** layout |

<details>
<summary><b>🏠 Home page</b></summary>

- Background videos rotate in the hero section. They can be paused with a button, and start paused when the visitor prefers reduced motion (`prefers-reduced-motion`).
- A search box takes the visitor to the destinations page with the query pre-filled.
- Sections for weekend recommendations and trending places, plus a call to action to suggest a new place.

</details>

<details>
<summary><b>🗺️ Destinations</b></summary>

- Six curated places in Yogyakarta and Central Java (Heha Sky View, Kalibiru, Kali Oyo, Borobudur, Malioboro, Studio Alam Gamplong).
- Free-text search over name, location and description. The query lives in the URL (`?q=`), so a filtered view can be shared.
- Category filter: *All*, *Recommended*, *Trending*.
- Every card links to Google Maps through a search URL.
- A form (`/destinasi#tambah`) to suggest new places. It is validated in the browser only.

</details>

<details>
<summary><b>💬 Travel assistant</b></summary>

- A floating chat dialog available on every page, closable with <kbd>Esc</kbd>, with focus returned to the launcher button.
- It splits your message into words of 4+ letters and returns up to three destinations whose name, location or description match. No external service is called.
- Try “sungai”, “candi” or “Sleman”.

</details>

<details>
<summary><b>♿ Accessibility and responsiveness</b></summary>

- Labeled form fields, visible keyboard focus, a skip-to-content link and image alt text.
- Page title, scroll position and hash targets update on every route change.
- Tailwind-based responsive layout, checked down to a 375 px wide phone.

</details>

<p align="right"><a href="#top">↑ back to top</a></p>

## 🔀 How it works

### Architecture

```mermaid
flowchart LR
    V([Visitor]) --> B[Browser]
    B -->|static files| CDN[Vercel]
    CDN --> SPA["React SPA<br/>(Vite build)"]
    SPA --> R[React Router]
    R --> P["Pages<br/>Beranda, Destinasi, Tentang,<br/>HubungiKami, Masuk, Daftar, ..."]
    P --> D[("data/destinasi.js<br/>static destination list")]
    P --> A[Asisten widget]
    A --> D
    SPA -.->|"not connected"| BE["backend/<br/>Express + MySQL (experimental)"]
```

### User flow

```mermaid
flowchart TD
    S([Open site]) --> H[Home page]
    H -->|search| DS[Destinations with ?q=]
    H -->|browse| DS
    DS --> F[Filter by category]
    DS --> M[Open place in Google Maps]
    DS --> T[Suggest a place form]
    S --> AS[Travel assistant]
    AS -->|"keyword"| ANS[Up to 3 matching places]
    H --> AU[Login / Register / Forgot password]
    AU -->|"submit"| OK["Validated in browser,<br/>demo notice, nothing sent"]
```

<p align="right"><a href="#top">↑ back to top</a></p>

## 🧰 Tech stack

| Area | Technology |
|---|---|
| Frontend | ![React](https://img.shields.io/badge/React_18-61DAFB?logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite_5-646CFF?logo=vite&logoColor=white) ![React Router](https://img.shields.io/badge/React_Router_6-CA4245?logo=reactrouter&logoColor=white) |
| Styling | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_3-06B6D4?logo=tailwindcss&logoColor=white) ![PostCSS](https://img.shields.io/badge/PostCSS-DD3A0A?logo=postcss&logoColor=white) |
| Icons and font | React Icons (Phosphor), Plus Jakarta Sans (self-hosted via Fontsource) |
| Quality | ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=white) |
| Backend (experimental) | ![Node.js](https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white) ![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white) |
| Hosting | ![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white) |

## 🚀 Getting started

**Prerequisites:** [Node.js](https://nodejs.org/) 18 or newer and npm. No environment variables are needed; the frontend has no configuration.

<details open>
<summary><b>💻 Development</b></summary>

```bash
git clone https://github.com/Jiiooo/indoventure-web.git
cd indoventure-web/frontend
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

</details>

<details>
<summary><b>📦 Production build</b></summary>

```bash
cd frontend
npm run build      # outputs to frontend/dist/
npm run preview    # serves the build locally
```

</details>

<details>
<summary><b>🧹 Lint</b></summary>

```bash
cd frontend
npm run lint       # ESLint, fails on any warning
```

</details>

<details>
<summary><b>🧪 Experimental backend</b></summary>

`backend/server.js` is a small Express server with one route (`GET /`) and a MySQL connection configured for a local `crud` database. The frontend does not use it. Run it with `npm install && npm start` inside `backend/` (nodemon, port 8081); it needs a local MySQL server.

</details>

| Config | Where | Notes |
|---|---|---|
| *(none)* | `frontend/` | The app needs no environment variables |
| `root directory = frontend` | Vercel project settings | Required for deployment |

> [!TIP]
> Serving a deep link such as `/destinasi` works because `frontend/vercel.json` rewrites every route to `index.html`. With `npm run dev` and `npm run preview`, Vite handles this for you.

<p align="right"><a href="#top">↑ back to top</a></p>

## 🗂️ Project structure

<details>
<summary>Show the file tree</summary>

```text
frontend/               # The React (Vite) app that gets deployed
├── src/pages/          # One file per page
├── src/components/     # Navbar, footer, photo card, forms, assistant
├── src/data/           # Destination data
├── src/assets/         # Logo, photos, background videos, video posters
└── vercel.json         # SPA rewrite: every route serves index.html
backend/                # Small Express + MySQL server (not used by the frontend yet)
db/
├── db_indoventure.sql  # Original MariaDB schema (phpMyAdmin dump, June 2024)
└── sample-data.sql     # The six website destinations as sample rows
docs/
├── demo.gif            # Animated demo used in this README
└── screenshots/        # Images used in this README
```

</details>

## 🗃️ Database

The original project planned to serve destinations from MariaDB/MySQL. The schema is in [`db/db_indoventure.sql`](db/db_indoventure.sql), a phpMyAdmin dump from June 2024 (structure only):

| Column | Type | Notes |
|---|---|---|
| `id_destination` | int, primary key | |
| `destination_name` | varchar(100) | |
| `destination_description` | text | |
| `destination_address` | varchar(250) | |
| `destination_image_1..3` | longblob | Up to three photos stored in the row |
| `latitude`, `longitude` | double | Map position |

[`db/sample-data.sql`](db/sample-data.sql) fills it with the six destinations shown on the site (public places, approximate coordinates, empty image blobs).

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS db_indoventure"
mysql -u root -p db_indoventure < db/db_indoventure.sql
mysql -u root -p db_indoventure < db/sample-data.sql
```

> [!NOTE]
> The deployed site does not use this database yet: destinations come from `frontend/src/data/destinasi.js`, and `backend/server.js` still points at a placeholder `crud` database.

## 🌍 Deployment

The repository is connected to Vercel through its Git integration:

- **Root directory:** `frontend`
- **Framework preset:** Vite (detected automatically)
- Every push to `main` deploys to production automatically.
- Every pull request gets its own preview deployment, with a link posted on the PR.

> [!WARNING]
> Merging to `main` publishes to https://indoventure-web.vercel.app immediately.

## 🗓️ Roadmap and known limitations

- [x] Home, destinations, about, contact, login, register, forgot password and 404 pages
- [x] Destination search and category filter
- [x] Keyword-based travel assistant
- [x] Accessibility basics (skip link, focus styles, alt text, reduced motion)
- [x] Automatic deployment and PR previews on Vercel
- [ ] Connect the forms to a real backend (today they are validated in the browser and nothing is sent or stored)
- [ ] Real authentication for login and register
- [x] Publish the original database schema and sample data (`db/`)
- [ ] Wire up or remove `backend/` (an Express + MySQL stub that the frontend does not use; point it at `db_indoventure`)
- [ ] More destinations (only six are bundled)
- [ ] Automated tests (the repo only has ESLint)

<p align="right"><a href="#top">↑ back to top</a></p>

## ❓ FAQ and troubleshooting

<details>
<summary>Is the travel assistant an AI?</summary>

No. It matches your words against the destination data in the app. It never contacts an external service.

</details>

<details>
<summary>I submitted the login or contact form and nothing happened.</summary>

That is expected. Forms validate input in the browser and show a notice; no data is sent or stored.

</details>

<details>
<summary>Opening a page directly gives a 404 when I host the build myself.</summary>

Your host needs a single-page-app fallback that serves `index.html` for every route (see `frontend/vercel.json` for the Vercel version).

</details>

<details>
<summary>The background video does not play.</summary>

If your system is set to reduce motion, the videos start paused. Use the play/pause button on the home page.

</details>

<details>
<summary><code>npm run dev</code> fails to start.</summary>

Check that Node.js is 18 or newer (`node -v`), run `npm install` inside `frontend/` (not the repo root), and make sure port 5173 is free.

</details>

## 🙌 Credits

- Built by [Jiiooo](https://github.com/Jiiooo).
- Icons: [React Icons](https://react-icons.github.io/react-icons/) (Phosphor). Font: [Plus Jakarta Sans](https://fontsource.org/fonts/plus-jakarta-sans).
- Destination photos and background videos are bundled in `frontend/src/assets/`.
- Companion apps: [Android/Kotlin](https://github.com/Jiiooo/Indoventure) · [Flutter](https://github.com/Jiiooo/pbl_if14).

## 📄 License

[MIT](LICENSE) © Jiiooo

<p align="right"><a href="#top">↑ back to top</a></p>
