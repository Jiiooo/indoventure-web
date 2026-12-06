import { FormDemo, Isian } from "../components/Formulir";
import { destinasi } from "../data/destinasi";

export default function HubungiKami() {
  const foto = destinasi.find((d) => d.id === "kali-oyo");

  return (
    <section className="wrap section grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <h1 className="h1">Hubungi kami</h1>
        <p className="mt-4 max-w-md text-lg text-slate">
          Punya pertanyaan, saran, atau menemukan informasi yang keliru? Tulis pesanmu.
        </p>
        <img src={foto.foto} alt={foto.alt} className="mt-8 hidden aspect-[4/3] w-full rounded-2xl object-cover lg:block" />
      </div>
      <FormDemo
        className="rounded-2xl border border-line bg-white p-6 sm:p-8"
        tombol="Kirim pesan"
        hasil="Isian sudah lengkap. Ini versi demo, jadi pesan belum benar-benar terkirim."
      >
        <Isian id="nama" label="Nama" autoComplete="name" required />
        <Isian id="email" label="Email" type="email" autoComplete="email" required />
        <Isian id="pesan" label="Pesan" textarea required />
      </FormDemo>
    </section>
  );
}
