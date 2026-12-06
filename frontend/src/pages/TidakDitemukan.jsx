import { Link } from "react-router-dom";

export default function TidakDitemukan() {
  return (
    <section className="wrap section min-h-[60vh]">
      <h1 className="h1">Halaman tidak ditemukan</h1>
      <p className="mt-4 max-w-md text-lg text-slate">Alamat ini tidak ada. Periksa lagi, atau mulai dari beranda.</p>
      <Link to="/" className="btn btn-primary mt-8">
        Ke beranda
      </Link>
    </section>
  );
}
