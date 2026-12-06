import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PiMagnifyingGlass, PiPause, PiPlay } from "react-icons/pi";
import KartuFoto from "../components/KartuFoto";
import { destinasi } from "../data/destinasi";
import video1 from "../assets/7.mp4";
import video2 from "../assets/8.mp4";
import video3 from "../assets/9.mp4";
import poster1 from "../assets/video-poster/7.webp";
import poster2 from "../assets/video-poster/8.webp";
import poster3 from "../assets/video-poster/9.webp";

const videos = [
  [video1, poster1],
  [video2, poster2],
  [video3, poster3],
];

function Hero() {
  const [indeks, setIndeks] = useState(0);
  const [putar, setPutar] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [video, setVideo] = useState(null);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!video) return;
    video.muted = true;
    if (putar) video.play().catch(() => {});
    else video.pause();
  }, [video, putar]);

  const cari = (e) => {
    e.preventDefault();
    navigate(q.trim() ? `/destinasi?q=${encodeURIComponent(q.trim())}` : "/destinasi");
  };

  const [src, poster] = videos[indeks];

  return (
    <section className="relative flex min-h-[560px] h-[calc(100svh-72px)] max-h-[900px] items-end overflow-hidden bg-ink text-white">
      <video
        ref={setVideo}
        key={src}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="metadata"
        onEnded={() => setIndeks((i) => (i + 1) % videos.length)}
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
      <div className="wrap relative pb-24 md:pb-20">
        <div className="masuk">
          <h1 className="max-w-4xl text-[2.6rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Temukan destinasi impianmu di Indonesia
          </h1>
          <p className="mt-5 max-w-xl text-lg text-mist">
            Bersama IndoVenture, bawa impian perjalananmu menjadi kenyataan.
          </p>
          <form role="search" onSubmit={cari} className="mt-8 flex max-w-xl gap-2 rounded-full bg-white p-1.5">
            <label htmlFor="cari" className="sr-only">
              Cari destinasi
            </label>
            <input
              id="cari"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari tempat"
              className="min-w-0 flex-1 rounded-full bg-transparent px-4 text-ink placeholder:text-slate"
            />
            <button type="submit" className="btn btn-primary">
              <PiMagnifyingGlass size={18} aria-hidden />
              Cari
            </button>
          </form>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPutar(!putar)}
        aria-label={putar ? "Jeda video latar" : "Putar video latar"}
        className="absolute bottom-4 left-5 grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-ink/60 hover:bg-ink md:left-auto md:right-24"
      >
        {putar ? <PiPause aria-hidden /> : <PiPlay aria-hidden />}
      </button>
    </section>
  );
}

export default function Beranda() {
  const rekomendasi = destinasi.filter((d) => d.kategori === "rekomendasi");
  const trending = destinasi.filter((d) => d.kategori === "trending");
  const [utama, ...lainnya] = rekomendasi;

  return (
    <>
      <Hero />

      <section className="wrap section">
        <div className="head">
          <h2 className="h2">Rekomendasi untuk akhir pekan</h2>
          <p className="max-w-md text-slate">Tiga tempat di sekitar Yogyakarta yang enak dijadikan perjalanan singkat.</p>
        </div>
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <KartuFoto d={utama} rasio="aspect-[4/3] lg:aspect-[7/6]" className="lg:col-span-7" />
          <div className="grid content-start gap-12 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {lainnya.map((d) => (
              <KartuFoto key={d.id} d={d} rasio="aspect-[4/3] lg:aspect-[2/1]" />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap section">
          <div className="head">
            <h2 className="h2">Sedang ramai dikunjungi</h2>
            <Link to="/destinasi" className="btn btn-outline">
              Lihat semua destinasi
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
            {trending.map((d) => (
              <KartuFoto key={d.id} d={d} rasio="aspect-[4/3] md:aspect-[3/4]" />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sea text-white">
        <div className="wrap flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between md:py-20">
          <div className="max-w-2xl">
            <h2 className="h2">Tahu tempat yang belum banyak orang tahu?</h2>
            <p className="mt-3 text-lg">Bagikan, supaya wisatawan lain ikut menemukannya.</p>
          </div>
          <Link to="/destinasi#tambah" className="btn btn-light shrink-0">
            Tambahkan destinasi
          </Link>
        </div>
      </section>
    </>
  );
}
