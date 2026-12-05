import Link from "next/link";
import Logo from "./Logo";

const belajarLinks = [
  { href: "/kerusi-saya", label: "Kerusi Saya" },
  { href: "/belajar", label: "Belajar" },
  { href: "/cara-mengundi", label: "Cara Mengundi" },
];

const semakLinks = [
  { href: "/semak-dakwaan", label: "Semak Dakwaan" },
  { href: "/kuiz", label: "Kuiz" },
  { href: "/#berita", label: "Berita" },
];

const sumberLinks = [
  { href: "https://www.spr.gov.my", label: "SPR" },
  { href: "https://mysprsemak.spr.gov.my", label: "MySPR Semak" },
  { href: "https://open.dosm.gov.my", label: "DOSM" },
];

export default function Footer() {
  return (
    <footer className="bg-jalur-biru text-putih">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" aria-label="Kerusi ILMU — Laman utama">
            <Logo strokeColor="#ffffff" tickColor="#ffcc00" size={36} />
          </Link>
          <p className="mt-4 max-w-xs text-base leading-relaxed text-putih/80">
            Kerusi ILMU ialah platform pendidikan pengundi yang tidak berpihak.
            Kami tidak menyokong mana-mana parti atau calon.
          </p>
        </div>

        <nav aria-label="Belajar">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-jalur-kuning">
            Belajar
          </h2>
          <ul className="mt-4 space-y-2">
            {belajarLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-base text-putih/80 transition-colors hover:text-jalur-kuning">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Semak">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-jalur-kuning">
            Semak
          </h2>
          <ul className="mt-4 space-y-2">
            {semakLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-base text-putih/80 transition-colors hover:text-jalur-kuning">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Sumber rasmi">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-jalur-kuning">
            Sumber rasmi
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
          © 2026 Pasukan FOREFRONT · Dibina untuk ILMUcode: Jom Bina
        </p>
      </div>
    </footer>
  );
}
