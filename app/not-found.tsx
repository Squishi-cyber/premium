import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-2 text-3xl font-bold">Stranica nije pronađena</h1>
      <p className="mb-4 text-sm text-slate-300">
        Proizvod ili stranica koju tražiš ne postoji ili je uklonjena.
      </p>
      <Link
        href="/"
        className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
      >
        Nazad na katalog
      </Link>
    </main>
  );
}
