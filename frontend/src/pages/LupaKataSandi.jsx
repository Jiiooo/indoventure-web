import { Link } from "react-router-dom";
import { FormDemo, Isian } from "../components/Formulir";
import TataLetakAkun from "../components/TataLetakAkun";
import { destinasi } from "../data/destinasi";

export default function LupaKataSandi() {
  return (
    <TataLetakAkun
      judul="Lupa kata sandi"
      pengantar="Masukkan email akunmu untuk mengatur ulang kata sandi."
      foto={destinasi[0]}
    >
      <FormDemo
        tombol="Kirim tautan atur ulang"
        hasil="Ini versi demo: layanan email belum tersambung, jadi tidak ada tautan yang dikirim."
      >
        <Isian id="email" label="Email" type="email" autoComplete="email" required />
      </FormDemo>
      <Link to="/login" className="link mt-2">
        Kembali ke halaman masuk
      </Link>
    </TataLetakAkun>
  );
}
