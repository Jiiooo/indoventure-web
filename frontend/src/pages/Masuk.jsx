import { Link } from "react-router-dom";
import { FormDemo, Isian, IsianSandi } from "../components/Formulir";
import TataLetakAkun from "../components/TataLetakAkun";
import { destinasi } from "../data/destinasi";

export default function Masuk() {
  return (
    <TataLetakAkun judul="Masuk" pengantar="Lanjutkan merencanakan perjalananmu." foto={destinasi[1]}>
      <FormDemo tombol="Masuk" hasil="Ini versi demo: layanan akun belum tersambung, jadi kamu belum masuk.">
        <Isian id="pengguna" label="Nama pengguna atau email" autoComplete="username" required />
        <IsianSandi id="sandi" label="Kata sandi" autoComplete="current-password" />
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <label className="flex min-h-11 items-center gap-2.5 text-sm">
            <input type="checkbox" name="ingat" className="h-5 w-5 accent-sea" />
            Ingatkan saya
          </label>
          <Link to="/lupa-kata-sandi" className="link text-sm">
            Lupa kata sandi?
          </Link>
        </div>
      </FormDemo>
      <p className="mt-4 text-slate">
        Belum punya akun?{" "}
        <Link to="/register" className="font-semibold text-sea underline underline-offset-4">
          Daftar sekarang
        </Link>
      </p>
    </TataLetakAkun>
  );
}
