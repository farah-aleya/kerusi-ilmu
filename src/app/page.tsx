import Link from "next/link";

const cards = [
  {
    href: "/kerusi-saya",
    title: "Kerusi Saya",
    description: "Kenali kerusi Parlimen P102 Bangi dan wakil anda.",
  },
  {
    href: "/cara-mengundi",
    title: "Cara Mengundi",
    description: "Langkah demi langkah proses mengundi pada hari pilihan raya.",
  },
  {
    href: "/semak-dakwaan",
    title: "Semak Dakwaan",
    description: "Semak fakta sebelum percaya dakwaan yang anda terima.",
  },
  {
    href: "/kuiz",
    title: "Kuiz Kesediaan",
    description: "Uji pengetahuan anda tentang pilihan raya Malaysia.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-slate-900">Kerusi ILMU</h1>
        <p className="mt-3 text-lg text-slate-600">
          Kenali kerusi anda. Semak sebelum percaya. Undi dengan yakin.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-400 hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-slate-900">
              {card.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{card.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
