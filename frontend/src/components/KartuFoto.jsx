import { PiMapPin } from "react-icons/pi";
import { mapsUrl } from "../data/destinasi";

export default function KartuFoto({ d, rasio = "aspect-[4/3]", judul: Judul = "h3", className = "" }) {
  return (
    <article className={`group flex flex-col ${className}`}>
      <div className={`overflow-hidden rounded-2xl bg-line ${rasio}`}>
        <img
          src={d.foto}
          alt={d.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <Judul className="mt-4 text-xl font-bold tracking-tight">{d.nama}</Judul>
      <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-sea">
        <PiMapPin aria-hidden /> {d.lokasi}
      </p>
      <p className="mt-2 max-w-prose text-slate">{d.deskripsi}</p>
      <a href={mapsUrl(d)} target="_blank" rel="noreferrer" className="link mt-1 self-start">
        Lihat di peta<span className="sr-only">: {d.nama} (tab baru)</span>
      </a>
    </article>
  );
}
