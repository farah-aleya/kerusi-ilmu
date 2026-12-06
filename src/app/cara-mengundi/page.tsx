import type { Metadata } from "next";
import Link from "next/link";
import PageTitleBand from "@/components/PageTitleBand";
import { T } from "@/i18n/T";
import KadUndiTerbanyakMenang from "./KadUndiTerbanyakMenang";

export const metadata: Metadata = {
  title: "Cara Mengundi",
};

const langkah = [
  { tajuk: "langkah1Tajuk", teks: "langkah1Teks" },
  { tajuk: "langkah2Tajuk", teks: "langkah2Teks" },
  { tajuk: "langkah3Tajuk", teks: "langkah3Teks" },
  { tajuk: "langkah4Tajuk", teks: "langkah4Teks" },
  { tajuk: "langkah5Tajuk", teks: "langkah5Teks" },
  { tajuk: "langkah6Tajuk", teks: "langkah6Teks" },
];

export default function CaraMengundi() {
  return (
    <main>
      <PageTitleBand
        title={
          <>
            <T ns="caraMengundi" k="tajukBand1" />
            <span className="bg-jalur-kuning px-2 py-0.5">
              <T ns="caraMengundi" k="tajukBand2" />
            </span>
          </>
        }
        subtitle={<T ns="caraMengundi" k="subtajuk" />}
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Langkah mengundi */}
        <section aria-labelledby="langkah-mengundi">
          <h2
            id="langkah-mengundi"
            className="text-2xl font-bold text-jalur-biru sm:text-3xl"
          >
            <T ns="caraMengundi" k="langkahTajuk1" />
            <span className="text-jalur-merah">
              <T ns="caraMengundi" k="langkahTajuk2" />
            </span>
          </h2>
          <ol className="mt-8 space-y-0">
            {langkah.map((step, i) => (
              <li key={step.tajuk} className="relative flex gap-6 pb-8">
                {i < langkah.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-12 left-6 h-[calc(100%-3rem)] w-0.5 bg-kelabu-200"
                  />
                )}
                <span className="w-12 shrink-0 text-left text-4xl font-bold text-jalur-merah sm:text-5xl">
                  {i + 1}
                </span>
                <div className="border border-kelabu-200 bg-putih p-5 shadow-[6px_6px_0_0_#E5E7EB] sm:p-6">
                  <h3 className="text-xl font-bold text-jalur-biru sm:text-xl">
                    <T ns="caraMengundi" k={step.tajuk} />
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                    <T ns="caraMengundi" k={step.teks} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
            <T ns="caraMengundi" k="semakStatus1" />
            <a
              href="https://mysprsemak.spr.gov.my"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
            >
              MySPR Semak
            </a>
            <T ns="caraMengundi" k="semakStatus2" />
          </p>
        </section>

        {/* Bagaimana kerusi dimenangi? */}
        <section aria-labelledby="kerusi-dimenangi" className="mt-12">
          <h2
            id="kerusi-dimenangi"
            className="text-2xl font-bold text-jalur-biru sm:text-3xl"
          >
            <T ns="caraMengundi" k="kerusiTajuk1" />
            <span className="text-jalur-merah">
              <T ns="caraMengundi" k="kerusiTajuk2" />
            </span>
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Card 1: Undi terbanyak menang */}
            <KadUndiTerbanyakMenang />

            {/* Card 2: Membentuk kerajaan */}
            <div className="border border-kelabu-200 bg-putih p-6 shadow-[6px_6px_0_0_#E5E7EB] sm:p-8">
              <h3 className="text-lg font-bold text-jalur-biru sm:text-xl">
                <T ns="caraMengundi" k="kerajaanTajuk" />
              </h3>
              <p className="mt-3 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                <T ns="caraMengundi" k="kerajaanTeks" />
              </p>

              <div className="mt-6">
                <div className="relative h-8 w-full bg-jalur-biru">
                  <div
                    className="absolute top-0 left-[50.45%] h-full w-0.5 bg-jalur-kuning"
                    aria-hidden
                  />
                </div>
                <div className="relative mt-1 h-4 text-xs text-kelabu-600">
                  <span className="absolute left-0">0</span>
                  <span className="absolute left-1/2 -translate-x-1/2 font-semibold text-jalur-biru">
                    <T ns="caraMengundi" k="kerusi112" />
                  </span>
                  <span className="absolute right-0">222</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-kelabu-600">
                  <T ns="caraMengundi" k="barKeterangan" />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/kuiz"
              className="inline-block bg-jalur-biru px-7 py-3.5 text-center text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
            >
              <T ns="caraMengundi" k="butangKuiz" />
            </Link>
            <a
              href="https://www.spr.gov.my"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
            >
              <T ns="caraMengundi" k="pautanSpr" />
            </a>
          </div>
        </section>

        <p className="mt-12 border-t border-kelabu-200 pt-6 text-sm text-kelabu-600">
          <T ns="caraMengundi" k="notaTarikh" />
        </p>
      </div>
    </main>
  );
}
