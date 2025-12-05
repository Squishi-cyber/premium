import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function CatalogPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-16 pt-8">
      <section className="mb-8 grid gap-6 md:grid-cols-[2fr,1fr]">
        <div>
          <h1 className="mb-3 text-3xl font-bold md:text-4xl">
            Pregled svih proizvoda u našem{" "}
            <span className="text-emerald-400">katalogu</span>.
          </h1>
          <p className="mb-4 max-w-xl text-sm text-slate-300 md:text-base">
            Ovo je demo kataloška stranica. Ubaci svoje proizvode, slike i
            opise, a zatim deploy-uj aplikaciju direktno na Vercel i koristi je
            kao online katalog.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-200">
              ⚡ Next.js + Tailwind
            </span>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-200">
              ☁️ Hostano na Vercel
            </span>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-200">
              🛒 Responsive grid
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="mb-3 text-sm font-semibold text-slate-100">
            Pretraga &amp; filteri
          </h2>
          <div className="mb-3">
            <label className="mb-1 block text-xs text-slate-400">
              Pretraži proizvode
            </label>
            <input
              type="text"
              placeholder="npr. chocolate, classic..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-500/40 focus:border-emerald-400 focus:ring-2"
            />
          </div>

          <div className="mb-4 grid grid-cols-2 gap-2 text-xs">
            <button className="rounded-full border border-slate-700 px-3 py-1 text-left hover:border-emerald-400 hover:text-emerald-300">
              Sve
            </button>
            <button className="rounded-full border border-slate-700 px-3 py-1 text-left hover:border-emerald-400 hover:text-emerald-300">
              Na stanju
            </button>
            <button className="rounded-full border border-slate-700 px-3 py-1 text-left hover:border-emerald-400 hover:text-emerald-300">
              Best seller
            </button>
            <button className="rounded-full border border-slate-700 px-3 py-1 text-left hover:border-emerald-400 hover:text-emerald-300">
              Novo
            </button>
          </div>

          <p className="text-[11px] text-slate-400">
            * Momentano su filteri samo vizuelni. Možeš lako dodati pravu logiku
            filtriranja koristeći React state.
          </p>
        </div>
      </section>

      <section id="catalog">
        <div className="mb-4 flex items-center justify-between text-sm text-slate-300">
          <span>Prikazano proizvoda: {products.length}</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Sortiraj po:</span>
            <select className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs outline-none focus:border-emerald-400">
              <option>Najnovije</option>
              <option>Cijena (niža prvo)</option>
              <option>Cijena (viša prvo)</option>
              <option>Abecedno</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
