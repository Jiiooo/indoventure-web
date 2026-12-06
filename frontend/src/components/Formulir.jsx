import { useState } from "react";
import { PiCheckCircle, PiEye, PiEyeSlash } from "react-icons/pi";

export function Isian({ id, label, textarea, bantuan, ...props }) {
  const El = textarea ? "textarea" : "input";
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <El
        id={id}
        name={id}
        className="field w-full"
        rows={textarea ? 4 : undefined}
        aria-describedby={bantuan ? `${id}-bantuan` : undefined}
        {...props}
      />
      {bantuan && (
        <p id={`${id}-bantuan`} className="mt-1.5 text-sm text-slate">
          {bantuan}
        </p>
      )}
    </div>
  );
}

export function IsianSandi({ id, label, ...props }) {
  const [tampil, setTampil] = useState(false);
  return (
    <div className="relative">
      <Isian id={id} label={label} type={tampil ? "text" : "password"} required {...props} />
      <button
        type="button"
        onClick={() => setTampil(!tampil)}
        aria-pressed={tampil}
        aria-label="Tampilkan kata sandi"
        className="absolute right-1 top-[29px] grid h-11 w-11 place-items-center rounded-full text-slate"
      >
        {tampil ? <PiEyeSlash size={20} aria-hidden /> : <PiEye size={20} aria-hidden />}
      </button>
    </div>
  );
}

// Belum ada backend: formulir divalidasi, lalu pengguna diberi tahu apa adanya.
export function FormDemo({ tombol, hasil, children, className = "" }) {
  const [terkirim, setTerkirim] = useState(false);
  return (
    <form
      className={`space-y-5 ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        setTerkirim(true);
      }}
      onChange={() => setTerkirim(false)}
      onReset={() => setTerkirim(false)}
    >
      {children}
      <button type="submit" className="btn btn-primary w-full">
        {tombol}
      </button>
      <div role="status">
        {terkirim && (
          <p className="flex gap-2.5 rounded-xl bg-tint p-4 text-sm">
            <PiCheckCircle size={20} className="shrink-0 text-sea" aria-hidden />
            {hasil}
          </p>
        )}
      </div>
    </form>
  );
}
