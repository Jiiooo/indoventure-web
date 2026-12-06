import Logo from "./Logo";

export default function TataLetakAkun({ judul, pengantar, foto, children }) {
  return (
    <div className="grid min-h-dvh bg-white lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <img src={foto.foto} alt={foto.alt} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <main className="flex flex-col px-5 py-5 sm:px-10">
        <Logo />
        <div className="m-auto w-full max-w-sm py-10">
          <h1 className="text-3xl font-extrabold tracking-tight">{judul}</h1>
          <p className="mb-8 mt-2 text-slate">{pengantar}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
