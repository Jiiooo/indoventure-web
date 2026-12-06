import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import KartuFoto from "../components/KartuFoto";
import { FormDemo, Isian } from "../components/Formulir";
import { cariDestinasi } from "../data/destinasi";

const saringan = [
  ["semua", "Semua"],
  ["rekomendasi", "Rekomendasi"],
  ["trending", "Trending"],
];

export default function Destinasi() {
  const [params, setParams] = useSearchParams();
  const [kategori, setKategori] = useState("semua");
  const q = params.get("q") ?? "";
  const hasil = cariDestinasi(q).filter((d) => kategori === "semua" || d.kategori === kategori);

  const ubahQ = (nilai) => setParams(nilai ? { q: nilai } : {}, { replace: true });

  return (
    <>
      <section className="wrap section">
        <h1 className="h1">Destinasi</h1>
        <p className="mt-3 max-w-xl text-lg text-slate">Jelajahi candi, perbukitan, sungai, dan sudut kota pilihan.</p>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="md:w-80">
            <label htmlFor="saring" className="sr-only">
              Cari destinasi
            </label>
            <input
              id="saring"
              type="search"
              className="field w-full"
              placeholder="Cari nama tempat atau daerah"
              value={q}
              onChange={(e) => ubahQ(e.target.value)}
            />
          </div>
          <div role="group" aria-label="Kategori" className="flex flex-wrap gap-2">
            {saringan.map(([nilai, label]) => (
              <button
                key={nilai}
                type="button"
                aria-pressed={kategori === nilai}
                onClick={() => setKategori(nilai)}
                className={`btn !px-4 ${kategori === nilai ? "bg-ink text-white" : "btn-outline"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p role="status" className="mt-6 text-sm text-slate">
          {hasil.length} destinasi
        </p>

        {hasil.length ? (
          <div className="mt-4 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {hasil.map((d) => (
              <KartuFoto key={d.id} d={d} judul="h2" />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-line bg-white p-8">
            <h2 className="text-xl font-bold">Belum ada destinasi yang cocok</h2>
            <p className="mt-2 text-slate">Coba kata lain, atau tampilkan kembali semua destinasi.</p>
            <button
              type="button"
              className="btn btn-primary mt-5"
              onClick={() => {
                ubahQ("");
                setKategori("semua");
              }}
            >
              Tampilkan semua
            </button>
          </div>
        )}
      </section>

      <section id="tambah" className="scroll-mt-[72px] bg-white">
        <div className="wrap section grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="h2">Tambahkan destinasi</h2>
            <p className="mt-4 max-w-md text-slate">
              Ceritakan tempat wisata yang kamu temui, agar lebih banyak orang mengenal tempat menarik dan tersembunyi.
            </p>
          </div>
          <FormDemo
            tombol="Simpan destinasi"
            hasil="Isian sudah lengkap. Ini versi demo, jadi destinasi belum disimpan ke server."
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Isian id="nama-wisata" label="Nama wisata" required />
              <Isian id="alamat-wisata" label="Alamat wisata" required />
            </div>
            <Isian id="detail-wisata" label="Cerita perjalanan" textarea required />
            <Isian id="foto-wisata" label="Foto (opsional)" type="file" accept="image/*" />
            <button type="reset" className="link">
              Kosongkan isian
            </button>
          </FormDemo>
        </div>
      </section>
    </>
  );
}
