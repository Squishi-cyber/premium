import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { products } from "@/data/products";

type Props = {
  params: { id: string };
};

export function generateMetadata({ params }: Props): Metadata {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return {
      title: "Proizvod nije pronađen – Donut Market",
    };
  }

  return {
    title: `${product.name} – Donut Market`,
    description: product.description,
  };
}

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-8">
        <div className="mb-4 text-xs text-slate-400">
          <Link
            href="/"
            className="rounded-full border border-slate-700 px-3 py-1 hover:border-emerald-400 hover:text-emerald-300"
          >
            ← Nazad na katalog
          </Link>
        </div>
        <p className="text-sm text-slate-300">
          Proizvod koji tražiš nije pronađen.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 pb-16 pt-8">
      <div className="mb-4 text-xs text-slate-400">
        <Link
          href="/"
          className="rounded-full border border-slate-700 px-3 py-1 hover:border-emerald-400 hover:text-emerald-300"
        >
          ← Nazad na katalog
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-[1.1fr,1fr]">
        <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 md:h-96">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold md:text-3xl">{product.name}</h1>
            {product.category && (
              <span className="inline-flex items-center rounded-full bg-slate-900 px-3 py-1 text-xs text-emerald-300">
                {product.category}
              </span>
            )}
          </div>

          <div className="space-y-2 text-sm text-slate-300">
            <p>{product.longDescription ?? product.description}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-sm text-slate-400">Cijena</span>
              <span className="text-2xl font-bold">
                ${product.price.toFixed(2)}
              </span>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                product.inStock
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-red-500/10 text-red-400"
              }`}
            >
              {product.inStock ? "Na stanju" : "Trenutno nije dostupno"}
            </span>
          </div>

          <div className="flex flex-col gap-2 text-xs text-slate-400">
            <p>
              * Ovo je demo online katalog. Zamijeni tekst, cijene i dostupnost
              stvarnim podacima svojih proizvoda.
            </p>
          </div>

          <div className="mt-2 flex flex-wrap gap-3 text-sm">
            <button
              disabled={!product.inStock}
              className={`rounded-full px-5 py-2 font-semibold transition ${
                product.inStock
                  ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                  : "cursor-not-allowed bg-slate-800 text-slate-500"
              }`}
            >
              {product.inStock ? "Pošalji upit" : "Obavijesti me"}
            </button>

            <a
              href="mailto:hello@donutmarket.example"
              className="rounded-full border border-slate-700 px-4 py-2 text-xs text-slate-200 hover:border-emerald-400 hover:text-emerald-300"
            >
              Pitaj za ovaj proizvod
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
