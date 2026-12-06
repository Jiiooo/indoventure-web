import { Link } from "react-router-dom";
import { PiCompass, PiMapPinPlus, PiTrendUp } from "react-icons/pi";
import { destinasi } from "../data/destinasi";

const fitur = [
  [PiCompass, "Rekomendasi", "Menyajikan rekomendasi wisata yang belum kamu ketahui."],
  [PiTrendUp, "Trending", "Menampilkan keindahan wisata yang sedang naik daun."],
  [PiMapPinPlus, "Destinasi", "Kamu bisa menambahkan destinasimu sendiri."],
];

const alasan = [
  [
    "Kemudahan akses",
    "IndoVenture dirancang untuk mengumpulkan informasi transportasi, akomodasi, dan fasilitas, agar destinasi impian lebih mudah dicapai.",
  ],
  [
    "Pencarian yang ringkas",
    "Cari berdasarkan nama tempat atau daerah, lalu temukan destinasi yang sesuai dengan minatmu.",
  ],
];

export default function Tentang() {
  const foto = (id) => destinasi.find((d) => d.id === id);
  const [borobudur, kalibiru] = [foto("borobudur"), foto("kalibiru")];

  return (
    <>
      <section className="wrap section grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="h1">Tentang IndoVenture</h1>
          <p className="mt-6 max-w-xl text-lg text-slate">
            IndoVenture adalah platform yang membantu para petualang dan wisatawan merencanakan perjalanan mereka di
            Indonesia, dari mencari inspirasi sampai memilih tujuan.
          </p>
          <Link to="/destinasi" className="btn btn-primary mt-8">
            Jelajahi destinasi
          </Link>
        </div>
        <img src={borobudur.foto} alt={borobudur.alt} className="aspect-[4/3] w-full rounded-2xl object-cover" />
      </section>

      <section className="bg-ink text-white">
        <div className="wrap section">
          <h2 className="h2">Fitur layanan kami</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {fitur.map(([Ikon, nama, isi]) => (
              <li key={nama} className="border-t border-white/20 pt-6">
                <Ikon size={36} className="text-sky" aria-hidden />
                <h3 className="mt-4 text-2xl font-bold">{nama}</h3>
                <p className="mt-2 text-mist">{isi}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section grid items-center gap-10 lg:grid-cols-2">
        <img
          src={kalibiru.foto}
          alt={kalibiru.alt}
          loading="lazy"
          className="order-last aspect-[4/3] w-full rounded-2xl object-cover lg:order-first"
        />
        <div>
          <h2 className="h2">Mengapa memilih IndoVenture?</h2>
          <dl className="mt-8 space-y-7">
            {alasan.map(([nama, isi]) => (
              <div key={nama}>
                <dt className="text-xl font-bold">{nama}</dt>
                <dd className="mt-2 max-w-xl text-slate">{isi}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
