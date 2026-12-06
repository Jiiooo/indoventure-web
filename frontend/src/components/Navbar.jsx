import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { PiList, PiX } from "react-icons/pi";
import Logo from "./Logo";

const tautan = [
  ["/", "Beranda"],
  ["/destinasi", "Destinasi"],
  ["/tentang", "Tentang"],
  ["/hubungi-kami", "Hubungi Kami"],
];

export default function Navbar() {
  const [buka, setBuka] = useState(false);
  const { key } = useLocation();

  // key berubah di setiap navigasi, termasuk ke halaman yang sedang dibuka
  useEffect(() => setBuka(false), [key]);

  useEffect(() => {
    if (!buka) return;
    const tutup = (e) => e.key === "Escape" && setBuka(false);
    window.addEventListener("keydown", tutup);
    return () => window.removeEventListener("keydown", tutup);
  }, [buka]);

  const kelas = ({ isActive }) =>
    `flex min-h-11 items-center border-b-2 text-[15px] font-semibold transition-colors hover:text-sea ${
      isActive ? "border-sea text-sea" : "border-transparent text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <a href="#konten" className="skip-link">
        Lewati ke konten
      </a>
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Utama" className="hidden items-center gap-8 lg:flex">
          {tautan.map(([to, label]) => (
            <NavLink key={to} to={to} end className={kelas}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/login" className="btn btn-quiet">
            Masuk
          </Link>
          <Link to="/register" className="btn btn-primary">
            Daftar
          </Link>
        </div>
        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center rounded-full lg:hidden"
          aria-expanded={buka}
          aria-controls="menu-hp"
          aria-label={buka ? "Tutup menu" : "Buka menu"}
          onClick={() => setBuka(!buka)}
        >
          {buka ? <PiX size={26} aria-hidden /> : <PiList size={26} aria-hidden />}
        </button>
      </div>
      {buka && (
        <div id="menu-hp" className="absolute inset-x-0 top-full border-b border-line bg-white pb-6 shadow-lg lg:hidden">
          <nav aria-label="Utama" className="wrap flex flex-col items-start py-2">
            {tautan.map(([to, label]) => (
              <NavLink key={to} to={to} end className={kelas}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="wrap grid grid-cols-2 gap-3">
            <Link to="/login" className="btn btn-outline">
              Masuk
            </Link>
            <Link to="/register" className="btn btn-primary">
              Daftar
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
