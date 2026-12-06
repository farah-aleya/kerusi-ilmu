"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import BahasaToggle from "./BahasaToggle";
import { useKamus } from "@/i18n/T";

const navItems = [
  { href: "/", k: "utama" },
  { href: "/kerusi-saya", k: "kerusiSaya" },
  { href: "/belajar", k: "belajar" },
  { href: "/cara-mengundi", k: "caraMengundi" },
  { href: "/semak-dakwaan", k: "semakDakwaan" },
  { href: "/kuiz", k: "kuiz" },
  { href: "/berita", k: "berita" },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const nav = useKamus("nav");

  return (
    <header className="sticky top-0 z-50 border-b border-kelabu-200 bg-putih">
      <div className="flex h-[5px] w-full">
        <div className="w-[60%] bg-jalur-biru" />
        <div className="w-[20%] bg-jalur-kuning" />
        <div className="w-[20%] bg-jalur-merah" />
      </div>
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" aria-label={nav.lamanUtama} onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label={nav.navigasiUtama} className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-7">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`border-b-2 pb-1 text-base font-semibold uppercase tracking-wide transition-colors ${
                      active
                        ? "border-jalur-merah text-jalur-biru"
                        : "border-transparent text-kelabu-600 hover:text-jalur-biru"
                    }`}
                  >
                    {nav[item.k]}
                  </Link>
                </li>
              );
            })}
            <li className="ml-2 xl:ml-3">
              <BahasaToggle />
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <BahasaToggle />
          <button
            type="button"
            aria-label={open ? nav.tutupMenu : nav.bukaMenu}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center text-jalur-biru lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label={nav.navigasiMudahAlih} className="border-t border-kelabu-200 bg-putih lg:hidden">
          <ul className="mx-auto max-w-7xl px-4 py-2">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block border-l-4 px-4 py-3 text-base font-semibold uppercase tracking-wide ${
                      active
                        ? "border-jalur-merah text-jalur-biru"
                        : "border-transparent text-kelabu-600"
                    }`}
                  >
                    {nav[item.k]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
