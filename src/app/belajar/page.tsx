import type { Metadata } from "next";
import Link from "next/link";
import { Scale, Calculator, Mic, Users, Lock, CheckCircle2 } from "lucide-react";
import PageTitleBand from "@/components/PageTitleBand";
import IsuRekod from "@/components/IsuRekod";
import ProfilPihak from "@/components/ProfilPihak";
import { T } from "@/i18n/T";
import Bahagian from "@/components/Bahagian";

export const metadata: Metadata = {
  title: "Belajar",
};

const tugasAP = [
  {
    icon: Scale,
    tajuk: "tugas1Tajuk",
    teks: "tugas1Teks",
  },
  {
    icon: Calculator,
    tajuk: "tugas2Tajuk",
    teks: "tugas2Teks",
  },
  {
    icon: Mic,
    tajuk: "tugas3Tajuk",
    teks: "tugas3Teks",
  },
  {
    icon: Users,
    tajuk: "tugas4Tajuk",
    teks: "tugas4Teks",
  },
];

const perbandinganRows = [
  {
    perkara: "vsBarisDewan",
    ap: "vsDewanAp",
    adun: "vsDewanAdun",
  },
  {
    perkara: "vsBarisPeringkat",
    ap: "vsPeringkatAp",
    adun: "vsPeringkatAdun",
  },
  {
    perkara: "vsBarisDipilih",
    ap: "vsDipilihAp",
    adun: "vsDipilihAdun",
  },
  {
    perkara: "vsBarisContoh",
    ap: "vsContohAp",
    adun: "vsContohAdun",
  },
];

const soalanCalon = [
  "calonSoalan1",
  "calonSoalan2",
  "calonSoalan3",
  "calonSoalan4",
  "calonSoalan5",
];

function JalurPembahagi() {
  return (
    <div className="flex h-1.5 w-full" aria-hidden>
      <div className="w-1/3 bg-jalur-biru" />
      <div className="w-1/3 bg-jalur-kuning" />
      <div className="w-1/3 bg-jalur-merah" />
    </div>
  );
}

export default function Belajar() {
  return (
    <main>
      <PageTitleBand
        title={
          <>
            <span className="bg-jalur-kuning px-2 py-0.5">
              <T ns="belajar" k="tajukBand" />
            </span>
          </>
        }
        subtitle={<T ns="belajar" k="subtajuk" />}
      />

      {/* Apa kerja Ahli Parlimen? */}
      <section id="kerja-mp" className="scroll-mt-20 bg-putih py-14">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <Bahagian n={1} />
          <h2 className="mt-2 text-2xl font-bold text-jalur-biru sm:text-3xl">
            <T ns="belajar" k="kerjaTajuk1" />
            <span className="text-jalur-merah">
              <T ns="belajar" k="kerjaTajuk2" />
            </span>
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tugasAP.map((tugas) => (
              <div
                key={tugas.tajuk}
                className="border border-kelabu-200 bg-putih p-6"
              >
                <tugas.icon className="h-8 w-8 text-jalur-biru" aria-hidden />
                <h3 className="mt-4 text-lg font-bold text-jalur-biru">
                  <T ns="belajar" k={tugas.tajuk} />
                </h3>
                <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                  <T ns="belajar" k={tugas.teks} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <JalurPembahagi />

      {/* Ahli Parlimen vs ADUN */}
      <section id="mp-vs-adun" className="scroll-mt-20 bg-kelabu-50 py-14">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <Bahagian n={2} />
          <h2 className="mt-2 text-2xl font-bold text-jalur-biru sm:text-3xl">
            <T ns="belajar" k="vsTajuk1" />
            <span className="text-jalur-merah">
              <T ns="belajar" k="vsTajuk2" />
            </span>
          </h2>
          <div className="mt-6 overflow-x-auto border border-kelabu-200 bg-putih">
            <table className="w-full min-w-[540px] text-left">
              <thead>
                <tr className="border-b border-kelabu-200">
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    <T ns="belajar" k="vsKolumPerkara" />
                  </th>
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    <T ns="belajar" k="vsKolumAp" />
                  </th>
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    <T ns="belajar" k="vsKolumAdun" />
                  </th>
                </tr>
              </thead>
              <tbody>
                {perbandinganRows.map((row) => (
                  <tr key={row.perkara} className="border-b border-kelabu-200">
                    <td className="px-5 py-4 text-base font-semibold text-jalur-biru">
                      <T ns="belajar" k={row.perkara} />
                    </td>
                    <td className="px-5 py-4 text-base text-kelabu-600">
                      <T ns="belajar" k={row.ap} />
                    </td>
                    <td className="px-5 py-4 text-base text-kelabu-600">
                      <T ns="belajar" k={row.adun} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <JalurPembahagi />

      {/* Apa yang anda pilih dalam PRU16? */}
      <section id="kertas-undi" className="scroll-mt-20 bg-putih py-14">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <Bahagian n={3} />
          <h2 className="mt-2 text-2xl font-bold text-jalur-biru sm:text-3xl">
            <T ns="belajar" k="pilihTajuk1" />
            <span className="text-jalur-merah">
              <T ns="belajar" k="pilihTajuk2" />
            </span>
          </h2>
          <div className="mt-6 border border-kelabu-200 bg-putih p-6 sm:p-8">
            <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
              <T ns="belajar" k="pilihTeks" />
            </p>
          </div>
        </div>
      </section>

      <JalurPembahagi />

      {/* Kenali pihak */}
      <section
        id="kenali-pihak"
        aria-labelledby="kenali-pihak-tajuk"
        className="scroll-mt-20 bg-kelabu-50 py-14"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <Bahagian n={4} />
          <h2
            id="kenali-pihak-tajuk"
            className="mt-2 text-2xl font-bold text-jalur-biru sm:text-3xl"
          >
            <T ns="belajar" k="kenaliTajuk1" />
            <span className="text-jalur-merah">
              <T ns="belajar" k="kenaliTajuk2" />
            </span>
          </h2>
          <ProfilPihak />
        </div>
      </section>

      <JalurPembahagi />

      {/* Isu & Rekod */}
      <div className="bg-putih py-14">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <Bahagian n={5} />
          <IsuRekod />
        </div>
      </div>

      <JalurPembahagi />

      {/* Bandingkan Calon */}
      <section
        id="bandingkan-calon"
        className="scroll-mt-20 bg-kelabu-50 py-14"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <Bahagian n={6} />
          <h2 className="mt-2 text-2xl font-bold text-jalur-biru sm:text-3xl">
            <T ns="belajar" k="calonTajuk1" />
            <span className="text-jalur-merah">
              <T ns="belajar" k="calonTajuk2" />
            </span>
          </h2>
          <div className="mt-6 border border-kelabu-200 bg-putih p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <Lock className="h-8 w-8 shrink-0 text-kelabu-600" aria-hidden />
              <p className="text-sm leading-relaxed text-kelabu-600 sm:text-base">
                <T ns="belajar" k="calonNotaKunci" />
              </p>
            </div>
          </div>
          <div className="mt-6 border border-kelabu-200 bg-putih p-6 sm:p-8">
            <h3 className="text-xl font-bold text-jalur-biru">
              <T ns="belajar" k="calonSoalanTajuk" />
            </h3>
            <ul className="mt-4 space-y-3">
              {soalanCalon.map((soalan) => (
                <li key={soalan} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-jalur-biru"
                    aria-hidden
                  />
                  <span className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                    <T ns="belajar" k={soalan} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <JalurPembahagi />

      {/* Seterusnya */}
      <section className="bg-putih py-14">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <Link
            href="/cara-mengundi"
            className="inline-block bg-jalur-biru px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
          >
            <T ns="belajar" k="butangSeterusnya" />
          </Link>
        </div>
      </section>
    </main>
  );
}
