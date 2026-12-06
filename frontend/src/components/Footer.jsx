import { Link } from "react-router-dom";

const tautan = [
  ["/destinasi", "Destinasi"],
  ["/tentang", "Tentang"],
  ["/hubungi-kami", "Hubungi Kami"],
  ["/register", "Daftar akun"],
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
          <p className="text-2xl font-extrabold tracking-tight">IndoVenture</p>
          <p className="mt-2 text-mist">Teman mencari dan merencanakan perjalanan wisata di Indonesia.</p>
        </div>
        <nav aria-label="Kaki halaman" className="flex flex-wrap gap-x-7">
          {tautan.map(([to, label]) => (
            <Link key={to} to={to} className="link-light">
              {label}
            </Link>
          ))}
          <a href="https://github.com/Jiiooo/indoventure-web" className="link-light">
            Kode sumber
          </a>
        </nav>
      </div>
      <div className="wrap border-t border-white/15 py-5 pr-24 text-sm text-mist">
        © {new Date().getFullYear()} IndoVenture. Proyek portofolio.
      </div>
    </footer>
  );
}
