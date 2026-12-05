import Link from "next/link";
import Image from "next/image";
import { MapPin, CheckSquare, Search, ListChecks, GraduationCap, UserCheck, Vote } from "lucide-react";
import { getNewsItems } from "@/lib/news";

const steps = [
  {
    number: "01",
    href: "/kerusi-saya",
    title: "Kerusi Saya",
    description: "Siapa wakil anda dan apa tugasnya.",
    icon: MapPin,
    border: "border-t-jalur-biru",
  },
  {
    number: "02",
    href: "/cara-mengundi",
    title: "Cara Mengundi",
    description: "Dari pendaftaran hingga peti undi.",
    icon: CheckSquare,
    border: "border-t-jalur-kuning",
  },
  {
    number: "03",
    href: "/semak-dakwaan",
    title: "Semak Dakwaan",
    description: "Fakta, janji atau khabar angin?",
    icon: Search,
    border: "border-t-jalur-merah",
  },
  {
    number: "04",
    href: "/kuiz",
    title: "Kuiz Kesediaan",
    description: "Uji kesediaan anda sebagai pengundi.",
    icon: ListChecks,
    border: "border-t-jalur-biru",
  },
];

const umurCards = [
  {
    icon: GraduationCap,
    border: "border-l-jalur-biru",
    title: "16–17 tahun · Bersedia awal",
    text: "Kenali kerusi anda dan cara pilihan raya berfungsi sebelum anda layak mengundi.",
  },
  {
    icon: UserCheck,
    border: "border-l-jalur-kuning",
    title: "18 tahun · Pengundi baharu",
    text: "Anda didaftar secara automatik. Semak status anda di MySPR Semak.",
  },
  {
    icon: Vote,
    border: "border-l-jalur-merah",
    title: "19 tahun · Undi pertama",
    text: "Bandingkan calon dan semak dakwaan tular sebelum membuat keputusan.",
  },
];

const angkaRows = [
  { perkara: "Penduduk", nilai: "688 ribu", sumber: "DOSM, Banci 2020" },
  {
    perkara: "Kerusi DUN",
    nilai: "3 (Kajang, Sungai Ramal, Balakong)",
    sumber: "Warta SPR",
  },
  { perkara: "Umur layak mengundi", nilai: "18 tahun", sumber: "SPR" },
  { perkara: "Pendaftaran pemilih", nilai: "Automatik", sumber: "SPR" },
];

export default async function Home() {
  const news = await getNewsItems(3, 1);

  return (
    <main>
      {/* 5a. Hero */}
      <section className="bg-kelabu-50">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-jalur-merah">
              PRU16 · Kerusi Perintis P102 Bangi
            </p>
            <h1 className="mt-5 text-[2.9rem] font-bold leading-[1.1] text-jalur-biru sm:text-5xl xl:text-[5.25rem]">
              <span className="block">Undi Pertama,</span>
              <span className="mt-2 block">
                {" "}
                Dengan{" "}
                <span className="box-decoration-clone bg-jalur-kuning px-2 py-0.5">
                  Yakin.
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-kelabu-600 sm:text-lg">
              Kenali wakil anda, faham cara mengundi, dan semak dakwaan politik
              sebelum percaya. Untuk belia Malaysia 16 hingga 19 tahun.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/kerusi-saya#cari"
                className="bg-jalur-biru px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
              >
                Cari Kerusi Saya
              </Link>
              <Link
                href="/kuiz"
                className="border-2 border-jalur-biru px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-jalur-biru hover:text-putih"
              >
                Ambil Kuiz
              </Link>
            </div>
          </div>

          <aside className="border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
            <h2 className="text-lg font-bold text-jalur-biru sm:text-xl">
              Kerusi Perintis: P102 Bangi
            </h2>
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                  Kerusi Parlimen
                </dt>
                <dd className="mt-1 text-base font-semibold text-jalur-biru">
                  P102 Bangi, Selangor
                </dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                  Kerusi DUN di bawahnya
                </dt>
                <dd className="mt-1 text-base font-semibold text-jalur-biru">
                  N25 Kajang, N26 Sungai Ramal, N27 Balakong
                </dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                  Status PRU16
                </dt>
                <dd className="mt-1">
                  <span className="inline-block bg-jalur-merah px-2 py-0.5 text-sm font-semibold uppercase tracking-wide text-putih">
                    Belum diumumkan
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                  Parlimen bubar automatik
                </dt>
                <dd className="mt-1 text-base font-semibold text-jalur-biru">
                  selewat-lewatnya 19 Disember 2027
                  <span className="mt-1 block text-sm font-normal text-kelabu-600">
                    5 tahun dari sidang pertama 19 Dis 2022, Perlembagaan
                    Persekutuan Perkara 55
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                  Umur layak mengundi
                </dt>
                <dd className="mt-1 text-base font-semibold text-jalur-biru">
                  18 tahun · Pendaftaran automatik
                </dd>
              </div>
            </dl>
            <Link
              href="/kerusi-saya"
              className="mt-6 inline-block text-base font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
            >
              Lihat profil kerusi →
            </Link>
            <Link
              href="/kerusi-saya#cari"
              className="mt-2 inline-block text-base font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
            >
              Bukan di Bangi? Cari kerusi anda →
            </Link>
          </aside>
        </div>
      </section>

      {/* Untuk siapa Kerusi ILMU? */}
      <section aria-labelledby="untuk-siapa">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-20">
          <div className="flex justify-center lg:justify-start">
            <Image
              src="/pelajar.svg"
              alt="Ilustrasi tiga pelajar sekolah menengah Malaysia (Melayu, Cina, India) belajar tentang mengundi"
              width={360}
              height={300}
              priority
              className="h-auto w-[260px] lg:w-[360px]"
            />
          </div>
          <div>
            <h2
              id="untuk-siapa"
              className="text-2xl font-bold text-jalur-biru sm:text-3xl lg:text-4xl"
            >
              Untuk siapa <span className="text-jalur-merah">Kerusi ILMU?</span>
            </h2>
            <div className="mt-8 space-y-4">
              {umurCards.map((card) => (
                <div
                  key={card.title}
                  className={`border border-kelabu-200 border-l-4 bg-putih p-5 sm:p-6 ${card.border}`}
                >
                  <div className="flex items-center gap-3">
                    <card.icon className="h-6 w-6 shrink-0 text-jalur-biru" aria-hidden />
                    <h3 className="text-lg font-bold text-jalur-biru sm:text-xl">
                      {card.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5b. Empat langkah */}
      <section aria-labelledby="empat-langkah">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <h2
            id="empat-langkah"
            className="text-2xl font-bold text-jalur-biru sm:text-3xl lg:text-4xl"
          >
            Empat Langkah <span className="text-jalur-merah">ke Peti Undi</span>
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <Link
                key={step.href}
                href={step.href}
                className={`group border border-kelabu-200 border-t-4 bg-kelabu-50 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-jalur-biru ${step.border}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-jalur-merah">
                    {step.number}
                  </span>
                  <step.icon className="h-7 w-7 text-jalur-biru" aria-hidden />
                </div>
                <h3 className="mt-4 text-xl font-bold text-jalur-biru">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                  {step.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5c. Berita */}
      <section id="berita" aria-labelledby="berita-terkini" className="bg-kelabu-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <h2
            id="berita-terkini"
            className="text-2xl font-bold text-jalur-biru sm:text-3xl lg:text-4xl"
          >
            Berita Pilihan Raya <span className="text-jalur-merah">Terkini</span>
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-kelabu-600 sm:text-lg">
            Tajuk berita dikumpul secara automatik. Sentiasa baca sumber asal.
          </p>
          <Link
            href="/semak-dakwaan"
            className="mt-3 inline-block text-base font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
          >
            Ragu-ragu dengan sesuatu dakwaan? Semak di sini →
          </Link>

          {news.length === 0 ? (
            <p className="mt-10 border border-kelabu-200 bg-putih p-6 text-base text-kelabu-600">
              Berita tidak dapat dimuatkan buat masa ini.
            </p>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {news.map((item) => (
                <a
                  key={item.link}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col border border-kelabu-200 bg-putih p-6 transition-all duration-200 hover:-translate-y-1 hover:border-jalur-biru"
                >
                  <span className="text-sm font-semibold uppercase tracking-widest text-jalur-merah">
                    {item.source}
                  </span>
                  <h3 className="mt-3 line-clamp-3 text-lg font-semibold leading-snug text-jalur-biru">
                    {item.title}
                  </h3>
                  <span className="mt-auto pt-4 text-sm text-kelabu-600">
                    {`${item.dateLabel} · ${item.timeLabel}`}
                  </span>
                </a>
              ))}
            </div>
          )}
          <Link
            href="/berita"
            className="mt-10 inline-block border-2 border-jalur-biru px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-jalur-biru hover:text-putih"
          >
            Lihat semua berita →
          </Link>
        </div>
      </section>

      {/* 5d. Dalam angka */}
      <section aria-labelledby="dalam-angka">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <h2
            id="dalam-angka"
            className="text-2xl font-bold text-jalur-biru sm:text-3xl lg:text-4xl"
          >
            P102 Bangi <span className="text-jalur-merah">Dalam Angka</span>
          </h2>
          <div className="mt-10 overflow-x-auto border border-kelabu-200 bg-putih">
            <table className="w-full min-w-[540px] text-left">
              <thead>
                <tr className="border-b border-kelabu-200">
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    Perkara
                  </th>
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    Nilai
                  </th>
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    Sumber
                  </th>
                </tr>
              </thead>
              <tbody>
                {angkaRows.map((row, i) => (
                  <tr
                    key={row.perkara}
                    className={i === 0 ? "bg-jalur-kuning text-jalur-biru" : "text-jalur-biru"}
                  >
                    <td className="px-5 py-4 text-base font-semibold">{row.perkara}</td>
                    <td className="px-5 py-4 text-base">{row.nilai}</td>
                    <td className="px-5 py-4 text-base text-kelabu-600">{row.sumber}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5e. CTA */}
      <section className="bg-jalur-biru text-putih">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 text-center sm:px-6 lg:py-24">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Semak sebelum{" "}
            <span className="box-decoration-clone bg-jalur-kuning px-2 py-0.5 text-jalur-biru">
              percaya.
            </span>
          </h2>
          <Link
            href="/semak-dakwaan"
            className="mt-8 inline-block bg-jalur-kuning px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-[#ffd633]"
          >
            Cuba Semak Dakwaan
          </Link>
        </div>
      </section>
    </main>
  );
}
