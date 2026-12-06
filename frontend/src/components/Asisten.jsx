import { useEffect, useRef, useState } from "react";
import { PiChatCircleDots, PiPaperPlaneRight, PiX } from "react-icons/pi";
import { cariDestinasi, destinasi } from "../data/destinasi";

// Jawaban disusun dari data destinasi di aplikasi, tanpa layanan AI.
const jawab = (teks) => {
  const kata = teks.toLowerCase().match(/[a-z]{4,}/g) ?? [];
  const cocok = destinasi.filter((d) => kata.some((k) => cariDestinasi(k).includes(d))).slice(0, 3);
  if (!cocok.length)
    return "Belum ada yang cocok. Coba nama tempat atau daerah, misalnya “sungai”, “candi”, atau “Sleman”.";
  return cocok.map((d) => `${d.nama} (${d.lokasi}): ${d.deskripsi}`).join("\n\n");
};

export default function Asisten() {
  const [buka, setBuka] = useState(false);
  const [isi, setIsi] = useState("");
  const [pesan, setPesan] = useState([
    { dari: "asisten", teks: "Halo! Mau cari tempat seperti apa? Tulis misalnya “sungai” atau “Magelang”." },
  ]);
  const input = useRef(null);
  const tombol = useRef(null);
  const akhir = useRef(null);

  useEffect(() => {
    if (buka) input.current?.focus();
  }, [buka]);

  // Kurung kurawal wajib: Chrome baru mengembalikan Promise dari scrollIntoView.
  useEffect(() => {
    akhir.current?.scrollIntoView({ block: "nearest" });
  }, [pesan, buka]);

  const tutup = () => {
    setBuka(false);
    tombol.current?.focus();
  };

  const kirim = (e) => {
    e.preventDefault();
    const teks = isi.trim();
    if (!teks) return;
    setPesan((p) => [...p, { dari: "anda", teks }, { dari: "asisten", teks: jawab(teks) }]);
    setIsi("");
  };

  return (
    <>
      {buka && (
        <section
          role="dialog"
          aria-label="Asisten wisata"
          onKeyDown={(e) => e.key === "Escape" && tutup()}
          className="fixed bottom-24 right-4 z-50 flex h-[min(28rem,calc(100dvh-11rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-ink py-1 pl-4 pr-1 text-white">
            <h2 className="font-bold">Asisten wisata</h2>
            <button type="button" onClick={tutup} aria-label="Tutup asisten" className="grid h-11 w-11 place-items-center">
              <PiX size={20} aria-hidden />
            </button>
          </div>
          <div role="log" aria-live="polite" className="flex flex-1 flex-col gap-2 overflow-y-auto p-3 text-sm">
            {pesan.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] whitespace-pre-line rounded-xl px-3 py-2 ${
                  m.dari === "anda" ? "self-end bg-sea text-white" : "self-start bg-paper"
                }`}
              >
                {m.teks}
              </p>
            ))}
            <span ref={akhir} />
          </div>
          <form onSubmit={kirim} className="flex gap-2 border-t border-line p-3">
            <input
              ref={input}
              className="field min-w-0 flex-1"
              aria-label="Pesan untuk asisten"
              placeholder="Tulis pesan"
              value={isi}
              onChange={(e) => setIsi(e.target.value)}
            />
            <button type="submit" className="btn btn-primary w-11 !px-0" aria-label="Kirim">
              <PiPaperPlaneRight size={18} aria-hidden />
            </button>
          </form>
        </section>
      )}
      <button
        ref={tombol}
        type="button"
        onClick={() => setBuka(!buka)}
        aria-expanded={buka}
        aria-label={buka ? "Tutup asisten wisata" : "Buka asisten wisata"}
        className="fixed bottom-4 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-sea text-white shadow-lg ring-2 ring-white transition-transform hover:scale-105 active:scale-95"
      >
        <PiChatCircleDots size={28} aria-hidden />
      </button>
    </>
  );
}
