import { useEffect } from "react";
import { BrowserRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Asisten from "./components/Asisten";
import Beranda from "./pages/Beranda";
import Destinasi from "./pages/Destinasi";
import Tentang from "./pages/Tentang";
import HubungiKami from "./pages/HubungiKami";
import Masuk from "./pages/Masuk";
import Daftar from "./pages/Daftar";
import LupaKataSandi from "./pages/LupaKataSandi";
import TidakDitemukan from "./pages/TidakDitemukan";

const judul = {
  "/": "IndoVenture: temukan destinasi wisata Indonesia",
  "/destinasi": "Destinasi | IndoVenture",
  "/tentang": "Tentang | IndoVenture",
  "/hubungi-kami": "Hubungi Kami | IndoVenture",
  "/login": "Masuk | IndoVenture",
  "/register": "Daftar | IndoVenture",
  "/lupa-kata-sandi": "Lupa Kata Sandi | IndoVenture",
};

// Judul halaman, posisi gulir, dan fokus mengikuti perpindahan rute.
function PerpindahanHalaman() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = judul[pathname] ?? "Halaman tidak ditemukan | IndoVenture";
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function TataLetak() {
  return (
    <>
      <Navbar />
      <main id="konten">
        <Outlet />
      </main>
      <Footer />
      <Asisten />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PerpindahanHalaman />
      <Routes>
        <Route element={<TataLetak />}>
          <Route path="/" element={<Beranda />} />
          <Route path="/destinasi" element={<Destinasi />} />
          <Route path="/tentang" element={<Tentang />} />
          <Route path="/hubungi-kami" element={<HubungiKami />} />
          <Route path="*" element={<TidakDitemukan />} />
        </Route>
        <Route path="/login" element={<Masuk />} />
        <Route path="/register" element={<Daftar />} />
        <Route path="/lupa-kata-sandi" element={<LupaKataSandi />} />
      </Routes>
    </BrowserRouter>
  );
}
