"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass } from "lucide-react";

const MODES = [
  { href: "/", label: "Mode Wisatawan" },
  { href: "/admin", label: "Mode Pengurus Desa" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="mx-auto w-full max-w-[1440px] px-3 pt-[calc(env(safe-area-inset-top)+0.75rem)] sm:px-5 lg:px-8">
      <nav
        aria-label="Navigasi mode Samasta AI"
        className="liquid-glass flex min-h-16 flex-wrap items-center justify-between gap-3 rounded-lg px-3 py-2.5 sm:px-5"
      >
        <Link href="/" className="flex items-center gap-2.5 text-navy">
          <span className="grid h-10 w-10 place-items-center rounded-sm bg-navy text-gold">
            <Compass size={20} aria-hidden="true" />
          </span>
          <span className="font-serif text-lg font-semibold leading-tight sm:text-xl">
            Samasta AI
          </span>
        </Link>

        <div className="flex items-center gap-1 rounded-md bg-white/65 p-1">
          {MODES.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-sm border px-2.5 py-2 text-[10px] font-bold transition-all duration-300 ease-out sm:px-4 sm:text-xs ${
                  active
                    ? "border-amber-200 bg-amber-50 text-amber-700 shadow-sm"
                    : "border-transparent text-navy/75 hover:border-stone-200 hover:bg-white hover:text-navy"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
