import Link from "next/link";
import { MapPin, CheckSquare, Search, ListChecks, GraduationCap, UserCheck, Vote } from "lucide-react";
import IlustrasiPelajar from "@/components/IlustrasiPelajar";
import { T } from "@/i18n/T";

const steps = [
  {
    number: "01",
    href: "/kerusi-saya",
    icon: MapPin,
    border: "border-t-jalur-biru",
  },
  {
    number: "02",
    href: "/cara-mengundi",
    icon: CheckSquare,
    border: "border-t-jalur-kuning",
  },
  {
    number: "03",
    href: "/semak-dakwaan",
    icon: Search,
    border: "border-t-jalur-merah",
  },
  {
    number: "04",
    href: "/kuiz",
    icon: ListChecks,
    border: "border-t-jalur-biru",
  },
];

const umurCards = [
  {
    icon: GraduationCap,
    border: "border-l-jalur-biru",
  },
  {
    icon: UserCheck,
    border: "border-l-jalur-kuning",
  },
  {
    icon: Vote,
    border: "border-l-jalur-merah",
  },
];

export default async function Home() {
  return (
    <main>
      {/* 5a. Hero */}
      <section className="bg-kelabu-50">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-jalur-merah">
              <T ns="utama" k="prLabel" />
            </p>
            <h1 className="mt-5 text-[2.9rem] font-bold leading-[1.1] text-jalur-biru sm:text-5xl xl:text-[5.25rem]">
              <span className="block">
                <T ns="utama" k="heroBaris1" />
              </span>
              <span className="mt-2 block">
                {" "}
                <T ns="utama" k="heroDengan" />{" "}
                <span className="box-decoration-clone bg-jalur-kuning px-2 py-0.5">
                  <T ns="utama" k="heroYakin" />
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-kelabu-600 sm:text-lg">
              <T ns="utama" k="heroPerenggan" />
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/kerusi-saya#cari"
                className="bg-jalur-biru px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
              >
                <T ns="utama" k="butangCari" />
              </Link>
              <Link
                href="/kuiz"
                className="border-2 border-jalur-biru px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-jalur-biru hover:text-putih"
              >
                <T ns="utama" k="butangKuiz" />
              </Link>
            </div>
          </div>

          <aside className="border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
            <h2 className="text-lg font-bold text-jalur-biru sm:text-xl">
              <T ns="utama" k="contohTajuk" />
            </h2>
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                  <T ns="utama" k="labelKerusiParlimen" />
                </dt>
                <dd className="mt-1 text-base font-semibold text-jalur-biru">
                  <T ns="utama" k="nilaiKerusiParlimen" />
                </dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                  <T ns="utama" k="labelKerusiDun" />
                </dt>
                <dd className="mt-1 text-base font-semibold text-jalur-biru">
                  <T ns="utama" k="nilaiKerusiDun" />
                </dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                  <T ns="utama" k="labelStatusPru" />
                </dt>
                <dd className="mt-1">
                  <span className="inline-block bg-jalur-merah px-2 py-0.5 text-sm font-semibold uppercase tracking-wide text-putih">
                    <T ns="utama" k="nilaiStatusPru" />
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                  <T ns="utama" k="labelBubar" />
                </dt>
                <dd className="mt-1 text-base font-semibold text-jalur-biru">
                  <T ns="utama" k="nilaiBubar" />
                  <span className="mt-1 block text-sm font-normal text-kelabu-600">
                    <T ns="utama" k="nilaiBubarNota" />
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                  <T ns="utama" k="labelUmurLayak" />
                </dt>
                <dd className="mt-1 text-base font-semibold text-jalur-biru">
                  <T ns="utama" k="nilaiUmurLayak" />
                </dd>
              </div>
            </dl>
            <Link
              href="/kerusi-saya"
              className="mt-6 inline-block text-base font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
            >
              <T ns="utama" k="pautanProfil" />
            </Link>
            <Link
              href="/kerusi-saya#cari"
              className="mt-2 inline-block text-base font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
            >
              <T ns="utama" k="pautanCari" />
            </Link>
            <p className="mt-4 text-sm text-kelabu-600">
              <T ns="utama" k="notaLiputan" />
            </p>
          </aside>
        </div>
      </section>

      {/* Untuk siapa Kerusi ILMU? */}
      <section aria-labelledby="untuk-siapa">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-20">
          <IlustrasiPelajar />
          <div>
            <h2
              id="untuk-siapa"
              className="text-2xl font-bold text-jalur-biru sm:text-3xl lg:text-4xl"
            >
              <T ns="utama" k="untukSiapa1" />
              <span className="text-jalur-merah">
                <T ns="utama" k="untukSiapa2" />
              </span>
            </h2>
            <div className="mt-8 space-y-4">
              {umurCards.map((card, i) => (
                <div
                  key={i}
                  className={`border border-kelabu-200 border-l-4 bg-putih p-5 sm:p-6 ${card.border}`}
                >
                  <div className="flex items-center gap-3">
                    <card.icon className="h-6 w-6 shrink-0 text-jalur-biru" aria-hidden />
                    <h3 className="text-lg font-bold text-jalur-biru sm:text-xl">
                      <T ns="utama" k={`umur${i + 1}Tajuk`} />
                    </h3>
                  </div>
                  <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                    <T ns="utama" k={`umur${i + 1}Teks`} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5b. Empat langkah */}
      <section aria-labelledby="empat-langkah" className="bg-kelabu-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <h2
            id="empat-langkah"
            className="text-2xl font-bold text-jalur-biru sm:text-3xl lg:text-4xl"
          >
            <T ns="utama" k="langkahTajuk1" />
            <span className="text-jalur-merah">
              <T ns="utama" k="langkahTajuk2" />
            </span>
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Link
                key={step.href}
                href={step.href}
                className={`group border border-kelabu-200 border-t-4 bg-putih p-6 transition-all duration-200 hover:-translate-y-1 hover:border-jalur-biru ${step.border}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-jalur-merah">
                    {step.number}
                  </span>
                  <step.icon className="h-7 w-7 text-jalur-biru" aria-hidden />
                </div>
                <h3 className="mt-4 text-xl font-bold text-jalur-biru">
                  <T ns="utama" k={`langkah${i + 1}Tajuk`} />
                </h3>
                <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                  <T ns="utama" k={`langkah${i + 1}Teks`} />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5e. CTA */}
      <section className="bg-jalur-biru text-putih">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 text-center sm:px-6 lg:py-24">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            <T ns="utama" k="ctaTajuk1" />
            <span className="box-decoration-clone bg-jalur-kuning px-2 py-0.5 text-jalur-biru">
              <T ns="utama" k="ctaTajuk2" />
            </span>
          </h2>
          <Link
            href="/semak-dakwaan"
            className="mt-8 inline-block bg-jalur-kuning px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-[#ffd633]"
          >
            <T ns="utama" k="ctaButang" />
          </Link>
        </div>
      </section>
    </main>
  );
}
