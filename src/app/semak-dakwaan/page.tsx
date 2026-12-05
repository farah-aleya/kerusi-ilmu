import Link from "next/link";

export default function SemakDakwaan() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <Link href="/" className="text-sm text-slate-500 hover:text-slate-800">
        &larr; Kembali ke Laman Utama
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">Semak Dakwaan</h1>
      <p className="mt-6 text-lg text-slate-600">Akan datang</p>
    </main>
  );
}
