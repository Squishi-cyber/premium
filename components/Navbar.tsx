"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Katalog" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-500 text-sm font-black text-slate-950 md:h-10 md:w-10 md:text-base">
            DM
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold md:text-base">
              Donut Market
            </span>
            <span className="text-[11px] text-slate-400 md:text-xs">
              Sweet catalog experience
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 text-sm text-slate-300 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1 transition ${
                  active
                    ? "bg-emerald-500 text-slate-950"
                    : "border border-transparent hover:border-slate-700 hover:text-emerald-300"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex">
          <a
            href="mailto:hello@donutmarket.example"
            className="rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Kontakt
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="mailto:hello@donutmarket.example"
            className="rounded-full border border-emerald-500 px-3 py-1 text-[11px] font-medium text-emerald-400"
          >
            Kontakt
          </a>
        </div>
      </div>
    </header>
  );
}
