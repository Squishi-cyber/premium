import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg transition hover:-translate-y-1 hover:border-emerald-400 hover:bg-slate-900/80"
    >
      {product.badge && (
        <div className="absolute left-3 top-3 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-slate-950">
          {product.badge}
        </div>
      )}

      <div className="relative mb-3 h-40 w-full overflow-hidden rounded-xl bg-slate-800">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mb-1 flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold">{product.name}</h3>
        {product.tag && (
          <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-emerald-400">
            {product.tag}
          </span>
        )}
      </div>

      <p className="mb-3 line-clamp-2 text-sm text-slate-300">
        {product.description}
      </p>

      <div className="mt-auto flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="text-sm text-slate-400">Cijena</span>
          <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
        </div>

        <div className="flex flex-col items-end gap-1">
          <span
            className={`text-xs font-semibold ${
              product.inStock ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {product.inStock ? "Na stanju" : "Nema na stanju"}
          </span>
          <span className="rounded-full border border-slate-700 px-3 py-1 text-[11px] text-slate-300">
            Detalji proizvoda
          </span>
        </div>
      </div>
    </Link>
  );
}
