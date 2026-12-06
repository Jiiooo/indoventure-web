import heha from "../assets/foto/heha-sky-view.webp";
import kalibiru from "../assets/foto/kalibiru.webp";
import kaliOyo from "../assets/foto/kali-oyo.webp";
import borobudur from "../assets/foto/borobudur.webp";
import malioboro from "../assets/foto/malioboro.webp";
import gamplong from "../assets/foto/gamplong.webp";

export const destinasi = [
  {
    id: "heha-sky-view",
    nama: "Heha Sky View",
    lokasi: "Gunungkidul, DI Yogyakarta",
    kategori: "rekomendasi",
    foto: heha,
    alt: "Teras bertingkat Heha Sky View dengan balon udara dan pemandangan lembah",
    deskripsi:
      "Dek pandang di perbukitan Patuk. Datang menjelang senja untuk melihat lampu kota Yogyakarta menyala satu per satu.",
  },
  {
    id: "kalibiru",
    nama: "Desa Wisata Kalibiru",
    lokasi: "Kulon Progo, DI Yogyakarta",
    kategori: "rekomendasi",
    foto: kalibiru,
    alt: "Pengunjung duduk di gardu pandang kayu menghadap Waduk Sermo",
    deskripsi:
      "Gardu pandang kayu di Perbukitan Menoreh, sekitar 450 mdpl, menghadap langsung ke Waduk Sermo.",
  },
  {
    id: "kali-oyo",
    nama: "Kali Oyo",
    lokasi: "Gunungkidul, DI Yogyakarta",
    kategori: "rekomendasi",
    foto: kaliOyo,
    alt: "Rombongan susur sungai dengan ban membentuk lingkaran di Kali Oyo",
    deskripsi:
      "Susur sungai dengan ban di antara tebing batu. Airnya paling jernih pada musim kemarau.",
  },
  {
    id: "borobudur",
    nama: "Candi Borobudur",
    lokasi: "Magelang, Jawa Tengah",
    kategori: "trending",
    foto: borobudur,
    alt: "Stupa Candi Borobudur saat matahari terbit",
    deskripsi:
      "Candi Buddha Mahayana dari abad ke-9. Stupa-stupanya paling berkesan saat matahari baru terbit.",
  },
  {
    id: "malioboro",
    nama: "Jalan Malioboro",
    lokasi: "Kota Yogyakarta",
    kategori: "trending",
    foto: malioboro,
    alt: "Trotoar Malioboro dengan bangku kayu dan lampu jalan berukir",
    deskripsi:
      "Jantung kota untuk berjalan kaki, belanja batik, dan menikmati kuliner kaki lima sampai malam.",
  },
  {
    id: "gamplong",
    nama: "Studio Alam Gamplong",
    lokasi: "Sleman, DI Yogyakarta",
    kategori: "trending",
    foto: gamplong,
    alt: "Trem klasik di jalan berlatar bangunan tempo dulu di Studio Alam Gamplong",
    deskripsi:
      "Kompleks set film dengan bangunan dan trem bergaya tempo dulu yang kini dibuka untuk wisatawan.",
  },
];

export const mapsUrl = (d) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${d.nama}, ${d.lokasi}`)}`;

export const cariDestinasi = (q) => {
  const kata = q.trim().toLowerCase();
  return kata
    ? destinasi.filter((d) => `${d.nama} ${d.lokasi} ${d.deskripsi}`.toLowerCase().includes(kata))
    : destinasi;
};
