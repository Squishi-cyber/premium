import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-800 bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-semibold text-slate-200">Donut Market</p>
          <p className="max-w-sm">
            Demo katalog proizvoda. Zamijeni tekst, slike i kontakt podacima
            svog brenda i deploy-uj na Vercel u par klikova.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 md:justify-end">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold text-slate-300">
              Linkovi
            </span>
            <div className="flex flex-wrap gap-3">
              <Link href="/" className="hover:text-emerald-300">
                Katalog
              </Link>
              <a
                href="mailto:hello@donutmarket.example"
                className="hover:text-emerald-300"
              >
                Email
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold text-slate-300">
              Status
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2 py-1 text-[11px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Online kataloška aplikacija
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
