"use client";

import Link from "next/link";
import Logo from "./Logo";
import { useKamus } from "@/i18n/T";

const belajarLinks = [
  { href: "/kerusi-saya", k: "kerusiSaya" },
  { href: "/belajar", k: "belajar" },
  { href: "/cara-mengundi", k: "caraMengundi" },
] as const;

const semakLinks = [
  { href: "/semak-dakwaan", k: "semakDakwaan" },
  { href: "/kuiz", k: "kuiz" },
  { href: "/berita", k: "berita" },
] as const;

const sumberLinks = [
  { href: "https://www.spr.gov.my", label: "SPR" },
  { href: "https://mysprsemak.spr.gov.my", label: "MySPR Semak" },
  { href: "https://open.dosm.gov.my", label: "DOSM" },
];

// Label pautan kolum Belajar/Semak berkongsi kamus "nav".
export default function Footer() {
  const footer = useKamus("footer");
  const nav = useKamus("nav");

  return (
    <footer className="bg-jalur-biru text-putih">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" aria-label={footer.lamanUtama}>
            <Logo strokeColor="#ffffff" tickColor="#ffcc00" size={36} />
          </Link>
          <p className="mt-4 max-w-xs text-base leading-relaxed text-putih/80">
            {footer.pengenalan}
          </p>
        </div>

        <nav aria-label={footer.belajar}>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-jalur-kuning">
            {footer.belajar}
          </h2>
          <ul className="mt-4 space-y-2">
            {belajarLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-base text-putih/80 transition-colors hover:text-jalur-kuning">
                  {nav[link.k]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={footer.semak}>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-jalur-kuning">
            {footer.semak}
          </h2>
          <ul className="mt-4 space-y-2">
            {semakLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-base text-putih/80 transition-colors hover:text-jalur-kuning">
                  {nav[link.k]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={footer.sumberRasmi}>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-jalur-kuning">
            {footer.sumberRasmi}
          </h2>
          <ul className="mt-4 space-y-2">
            {sumberLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-putih/80 transition-colors hover:text-jalur-kuning"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-putih/20">
        <p className="mx-auto w-full max-w-7xl px-4 py-4 text-base text-putih/70 sm:px-6">
          {footer.hakCipta}
        </p>
      </div>
    </footer>
  );
}
