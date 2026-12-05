import type { Metadata } from "next";
import Link from "next/link";
import { Scale, Calculator, Mic, Users, Lock, CheckCircle2 } from "lucide-react";
import PageTitleBand from "@/components/PageTitleBand";
import IsuRekod from "@/components/IsuRekod";
import ProfilPihak from "@/components/ProfilPihak";

export const metadata: Metadata = {
  title: "Belajar",
};

const tugasAP = [
  {
    icon: Scale,
    title: "Membuat undang-undang",
    description:
      "Membahas dan mengundi rang undang-undang di Dewan Rakyat.",
  },
  {
    icon: Calculator,
    title: "Meluluskan belanjawan",
    description: "Membahas dan mengundi Belanjawan negara.",
  },
  {
    icon: Mic,
    title: "Menyoal kerajaan",
    description: "Bertanya soalan kepada menteri dalam sidang Parlimen.",
  },
  {
    icon: Users,
    title: "Mewakili rakyat kawasan",
    description:
      "Mendengar masalah penduduk melalui pusat khidmat.",
  },
];

const perbandinganRows = [
  {
    perkara: "Dewan",
    ap: "Dewan Rakyat",
    adun: "Dewan Undangan Negeri Selangor",
  },
  {
    perkara: "Peringkat",
    ap: "Persekutuan",
    adun: "Negeri",
  },
  {
    perkara: "Dipilih dalam",
    ap: "Pilihan Raya Umum",
    adun: "Pilihan Raya Negeri",
  },
  {
    perkara: "Contoh isu",
    ap: "Pertahanan, pendidikan, cukai persekutuan",
    adun: "Tanah, kerajaan tempatan, hal ehwal agama Islam negeri",
  },
];

const soalanCalon = [
  "Apa rekod kerja sebenar beliau (bukan janji)?",
  "Apakah cadangan beliau untuk isu yang penting kepada anda?",
  "Adakah dakwaan tentang beliau mempunyai sumber asal dan tarikh?",
  "Adakah beliau calon yang disahkan SPR, atau hanya disebut-sebut?",
  "Isu mana paling penting bagi anda: kos sara hidup, pendidikan, pekerjaan, alam sekitar, pengangkutan?",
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
            <span className="bg-jalur-kuning px-2 py-0.5">Belajar</span>
          </>
        }
        subtitle="Faham peranan wakil rakyat dan cara menilai calon."
      />

      {/* Apa kerja Ahli Parlimen? */}
      <section id="kerja-mp" className="scroll-mt-20 bg-putih py-14">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-jalur-merah">
            Bahagian 1 daripada 6
          </p>
          <h2 className="mt-2 text-2xl font-bold text-jalur-biru sm:text-3xl">
            Apa kerja <span className="text-jalur-merah">Ahli Parlimen?</span>
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tugasAP.map((tugas) => (
              <div
                key={tugas.title}
                className="border border-kelabu-200 bg-putih p-6"
              >
                <tugas.icon className="h-8 w-8 text-jalur-biru" aria-hidden />
                <h3 className="mt-4 text-lg font-bold text-jalur-biru">
                  {tugas.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                  {tugas.description}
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
          <p className="text-xs font-bold uppercase tracking-widest text-jalur-merah">
            Bahagian 2 daripada 6
          </p>
          <h2 className="mt-2 text-2xl font-bold text-jalur-biru sm:text-3xl">
            Ahli Parlimen <span className="text-jalur-merah">vs ADUN</span>
          </h2>
          <div className="mt-6 overflow-x-auto border border-kelabu-200 bg-putih">
            <table className="w-full min-w-[540px] text-left">
              <thead>
                <tr className="border-b border-kelabu-200">
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    Perkara
                  </th>
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    Ahli Parlimen
                  </th>
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    ADUN
                  </th>
                </tr>
              </thead>
              <tbody>
                {perbandinganRows.map((row) => (
                  <tr key={row.perkara} className="border-b border-kelabu-200">
                    <td className="px-5 py-4 text-base font-semibold text-jalur-biru">
                      {row.perkara}
                    </td>
                    <td className="px-5 py-4 text-base text-kelabu-600">
                      {row.ap}
                    </td>
                    <td className="px-5 py-4 text-base text-kelabu-600">
                      {row.adun}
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
          <p className="text-xs font-bold uppercase tracking-widest text-jalur-merah">
            Bahagian 3 daripada 6
          </p>
          <h2 className="mt-2 text-2xl font-bold text-jalur-biru sm:text-3xl">
            Apa yang anda pilih dalam{" "}
            <span className="text-jalur-merah">PRU16?</span>
          </h2>
          <div className="mt-6 border border-kelabu-200 bg-putih p-6 sm:p-8">
            <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
              Di P102 Bangi, kertas undi PRU16 adalah untuk memilih Ahli
              Parlimen. Pilihan raya DUN Selangor diadakan berasingan (kali
              terakhir Ogos 2023), kecuali jika DUN dibubarkan serentak.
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
          <p className="text-xs font-bold uppercase tracking-widest text-jalur-merah">
            Bahagian 4 daripada 6
          </p>
          <h2
            id="kenali-pihak-tajuk"
            className="mt-2 text-2xl font-bold text-jalur-biru sm:text-3xl"
          >
            Kenali <span className="text-jalur-merah">pihak</span>
          </h2>
          <ProfilPihak />
        </div>
      </section>

      <JalurPembahagi />

      {/* Isu & Rekod */}
      <div className="bg-putih py-14">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-jalur-merah">
            Bahagian 5 daripada 6
          </p>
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
          <p className="text-xs font-bold uppercase tracking-widest text-jalur-merah">
            Bahagian 6 daripada 6
          </p>
          <h2 className="mt-2 text-2xl font-bold text-jalur-biru sm:text-3xl">
            Bandingkan <span className="text-jalur-merah">Calon</span>
          </h2>
          <div className="mt-6 border border-kelabu-200 bg-putih p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <Lock className="h-8 w-8 shrink-0 text-kelabu-600" aria-hidden />
              <p className="text-sm leading-relaxed text-kelabu-600 sm:text-base">
                Dibuka selepas SPR mengesahkan calon pada hari penamaan calon
                PRU16.
              </p>
            </div>
          </div>
          <div className="mt-6 border border-kelabu-200 bg-putih p-6 sm:p-8">
            <h3 className="text-xl font-bold text-jalur-biru">
              Soalan untuk menilai mana-mana calon
            </h3>
            <ul className="mt-4 space-y-3">
              {soalanCalon.map((soalan) => (
                <li key={soalan} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-jalur-biru"
                    aria-hidden
                  />
                  <span className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                    {soalan}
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
            Seterusnya: Cara Mengundi →
          </Link>
        </div>
      </section>
    </main>
  );
}
