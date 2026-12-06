import { Link } from "react-router-dom";
import { FormDemo, Isian, IsianSandi } from "../components/Formulir";
import TataLetakAkun from "../components/TataLetakAkun";
import { destinasi } from "../data/destinasi";

export default function Daftar() {
  return (
    <TataLetakAkun
      judul="Daftar akun"
      pengantar="Bergabunglah dengan IndoVenture dan temukan wisata impianmu."
      foto={destinasi[3]}
    >
      <FormDemo tombol="Daftar" hasil="Isian sudah lengkap. Ini versi demo, jadi akun belum dibuat.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Isian id="nama-depan" label="Nama depan" autoComplete="given-name" required />
          <Isian id="nama-belakang" label="Nama belakang" autoComplete="family-name" />
        </div>
        <Isian id="email" label="Email" type="email" autoComplete="email" required />
        <IsianSandi id="sandi" label="Kata sandi" autoComplete="new-password" minLength={8} bantuan="Minimal 8 karakter." />
        <Isian id="telepon" label="Nomor HP" type="tel" inputMode="tel" autoComplete="tel" required />
      </FormDemo>
      <p className="mt-4 text-slate">
        Sudah punya akun?{" "}
        <Link to="/login" className="font-semibold text-sea underline underline-offset-4">
          Masuk sekarang
        </Link>
      </p>
    </TataLetakAkun>
  );
}
