"use client";

import { useRef, useState } from "react";
import {
  Scale,
  Calculator,
  Mic,
  Users,
  Lock,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import daerahMengundi from "@/data/daerah-mengundi-p102.json";
import kerusiParlimen from "@/data/kerusi-parlimen.json";

type DaerahMengundi = {
  kod: string;
  nama: string;
  dun: string;
  parlimen: string;
};

type KerusiParlimen = {
  kod: string;
  nama: string;
  negeri: string;
  ahliParlimen: string | null;
};

const daerah: DaerahMengundi[] = (
  daerahMengundi as { daerah_mengundi: DaerahMengundi[] }
).daerah_mengundi;

const daerahSorted = [...daerah].sort((a, b) =>
  a.nama.localeCompare(b.nama, "ms"),
);

const kerusiDewanRakyat: KerusiParlimen[] = (
  kerusiParlimen as { kerusi: KerusiParlimen[] }
).kerusi;

const TIADA_DALAM_SENARAI = "tiada-dalam-senarai";

const negeriList = [
  "Perlis",
  "Kedah",
  "Kelantan",
  "Terengganu",
  "Pulau Pinang",
  "Perak",
  "Pahang",
  "Selangor",
  "WP Kuala Lumpur",
  "WP Putrajaya",
  "Negeri Sembilan",
  "Melaka",
  "Johor",
  "WP Labuan",
  "Sabah",
  "Sarawak",
];

const kerusiMengikutNegeri = negeriList.map((negeri) => ({
  negeri,
  kerusi: kerusiDewanRakyat.filter((k) => k.negeri === negeri),
}));

const adunRows = [
  {
    dun: "N25 Kajang",
    nama: "David Cheong Kian Young",
    parti: "PH-PKR",
    pilihan: "Dipilih: PRN Selangor 2023",
  },
  {
    dun: "N26 Sungai Ramal",
    nama: "Mohd Shafie Ngah",
    parti: "PN-PAS",
    pilihan: "Dipilih: PRN Selangor 2023",
  },
  {
    dun: "N27 Balakong",
    nama: "Wayne Ong Chun Wei",
    parti: "PH-DAP",
    pilihan: "Dipilih: PRN Selangor 2023",
  },
];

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

function adunNama(dun: string): string {
  return adunRows.find((r) => r.dun === dun)?.nama ?? "-";
}

export default function KerusiSayaContent() {
  const [negeri, setNegeri] = useState<string>("");
  const [pilihan, setPilihan] = useState<string>("");
  const [kilat, setKilat] = useState<boolean>(false);
  const [negeriTerbuka, setNegeriTerbuka] = useState<string>("");
  const [notaKod, setNotaKod] = useState<string>("");
  const kadHasilRef = useRef<HTMLDivElement>(null);
  const gridNegeriRef = useRef<HTMLDivElement>(null);
  const kawasanSelectRef = useRef<HTMLSelectElement>(null);
  const kilatTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dipilih = daerah.find((d) => d.kod === pilihan);
  const adaHasil = Boolean(dipilih);
  const pilihSelangor = negeri === "Selangor";
  const kerusiNegeriDipilih = kerusiDewanRakyat.filter(
    (k) => k.negeri === negeri,
  );

  function onChangeNegeri(nilai: string) {
    setNegeri(nilai);
    setPilihan("");
    setNotaKod("");
    requestAnimationFrame(() => {
      gridNegeriRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  function onChangeKawasan(nilai: string) {
    setPilihan(nilai);
    if (nilai !== TIADA_DALAM_SENARAI && nilai !== "") {
      if (kilatTimer.current) clearTimeout(kilatTimer.current);
      setKilat(true);
      kilatTimer.current = setTimeout(() => setKilat(false), 600);
      requestAnimationFrame(() => {
        kadHasilRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }

  function bukaNegeriDiLayari(nilai: string) {
    setNegeriTerbuka(nilai);
    requestAnimationFrame(() => {
      document
        .getElementById("layari")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const kilatKelas = kilat
    ? " ring-2 ring-jalur-kuning transition-shadow duration-300"
    : " transition-shadow duration-300";

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Cari kerusi anda */}
      <section id="cari" aria-labelledby="cari-kerusi">
        <h2
          id="cari-kerusi"
          className="text-2xl font-bold text-jalur-biru sm:text-3xl"
        >
          Cari <span className="text-jalur-merah">kerusi anda</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-kelabu-600 sm:text-lg">
          Pilih negeri anda, kemudian kawasan rumah anda mengikut alamat dalam
          MyKad. Tiada data disimpan.
        </p>

        <div className="mt-6">
          <label
            htmlFor="pilih-negeri"
            className="block text-sm font-semibold uppercase tracking-wide text-jalur-biru"
          >
            Pilih negeri
          </label>
          <select
            id="pilih-negeri"
            value={negeri}
            onChange={(e) => onChangeNegeri(e.target.value)}
            className="mt-2 w-full appearance-none border border-kelabu-200 bg-putih px-4 py-4 text-base text-jalur-biru transition-colors focus:border-jalur-biru focus:outline-none sm:text-lg"
          >
            <option value="" disabled>
              Pilih negeri…
            </option>
            {negeriList.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        {negeri !== "" && (
          <div ref={gridNegeriRef} className="mt-6 scroll-mt-24">
            {!pilihSelangor && (
              <div className="border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
                <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                  Kerusi ILMU sedang dalam fasa perintis di P102 Bangi,
                  Selangor. Untuk {negeri}, lihat senarai kerusi di bawah atau
                  semak kerusi anda di MySPR Semak.
                </p>
                <a
                  href="https://mysprsemak.spr.gov.my"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block bg-jalur-biru px-6 py-3 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
                >
                  Semak di MySPR Semak
                </a>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => bukaNegeriDiLayari(negeri)}
                    className="text-base font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
                  >
                    Layari semua kerusi di {negeri} ↓
                  </button>
                </div>
              </div>
            )}

            <h3 className="mt-6 text-xl font-bold text-jalur-biru sm:text-2xl">
              Kerusi Parlimen di {negeri}{" "}
              <span className="text-jalur-merah">
                ({kerusiNegeriDipilih.length} kerusi)
              </span>
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {kerusiNegeriDipilih.map((k) =>
                k.kod === "P.102" ? (
                  <button
                    key={k.kod}
                    type="button"
                    onClick={() => {
                      kawasanSelectRef.current?.focus();
                    }}
                    className="flex items-start justify-between gap-3 border border-kelabu-200 bg-jalur-kuning p-4 text-left transition-colors hover:bg-[#ffd633]"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-kelabu-600">
                        {k.kod}
                      </span>
                      <span className="mt-1 block text-base font-semibold text-jalur-biru">
                        {k.nama}
                      </span>
                      <span className="mt-1 block text-base text-kelabu-600">
                        {k.ahliParlimen ?? "Kosong"}
                      </span>
                    </span>
                    <span className="shrink-0 bg-jalur-biru px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-putih">
                      Perintis
                    </span>
                  </button>
                ) : (
                  <button
                    key={k.kod}
                    type="button"
                    onClick={() => setNotaKod(notaKod === k.kod ? "" : k.kod)}
                    className="border border-kelabu-200 bg-putih p-4 text-left transition-colors hover:bg-kelabu-50"
                  >
                    <span className="block text-sm font-semibold text-kelabu-600">
                      {k.kod}
                    </span>
                    <span className="mt-1 block text-base font-semibold text-jalur-biru">
                      {k.nama}
                    </span>
                    <span className="mt-1 block text-base text-kelabu-600">
                      {k.ahliParlimen ?? "Kosong"}
                    </span>
                    {notaKod === k.kod && (
                      <span className="mt-2 block text-sm text-kelabu-600">
                        Butiran penuh akan datang. Sahkan di MySPR Semak.
                      </span>
                    )}
                  </button>
                ),
              )}
            </div>
            <p className="mt-4 text-sm text-kelabu-600">
              Sumber: senarai Ahli Dewan Rakyat Parlimen ke-15 (Wikipedia),
              disemak 5 Disember 2026. Mungkin terdapat perubahan; rujuk{" "}
              <a
                href="https://www.parlimen.gov.my"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
              >
                parlimen.gov.my
              </a>
              .
            </p>
          </div>
        )}

        {pilihSelangor && (
          <div className="mt-6">
            <p className="text-sm text-kelabu-600">
              Fasa perintis: carian kawasan hanya untuk P102 Bangi.
            </p>
            <label
              htmlFor="pilih-kawasan"
              className="block text-sm font-semibold uppercase tracking-wide text-jalur-biru"
            >
              Pilih kawasan rumah anda
            </label>
            <select
              id="pilih-kawasan"
              ref={kawasanSelectRef}
              value={pilihan}
              onChange={(e) => onChangeKawasan(e.target.value)}
              className="mt-2 w-full appearance-none border border-kelabu-200 bg-putih px-4 py-4 text-base text-jalur-biru transition-colors focus:border-jalur-biru focus:outline-none sm:text-lg"
            >
              <option value="" disabled>
                Pilih kawasan…
              </option>
              {daerahSorted.map((d) => (
                <option key={d.kod} value={d.kod}>
                  {d.nama}
                </option>
              ))}
              <option value={TIADA_DALAM_SENARAI}>
                Kawasan saya tiada dalam senarai
              </option>
            </select>
            <p className="mt-2 text-sm text-kelabu-600">
              Sumber: senarai daerah mengundi P102 Bangi, Warta Persekutuan 18
              Julai 2023 (53 daripada 62 daerah mengundi). Senarai tidak
              lengkap.
            </p>
          </div>
        )}

        {adaHasil && dipilih && (
          <div
            ref={kadHasilRef}
            className={`mt-6 border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8${kilatKelas}`}
          >
            <div className="space-y-3">
              <div className="border border-kelabu-200 bg-kelabu-50 p-4">
                <p className="text-sm uppercase tracking-wide text-kelabu-600">
                  Parlimen
                </p>
                <p className="mt-1 text-base font-semibold text-jalur-biru sm:text-lg">
                  P102 Bangi · Ahli Parlimen: Syahredzan Johan
                </p>
              </div>
              <p aria-hidden className="text-xl font-bold text-kelabu-600">
                ↓
              </p>
              <div className="border border-kelabu-200 bg-kelabu-50 p-4">
                <p className="text-sm uppercase tracking-wide text-kelabu-600">
                  DUN
                </p>
                <p className="mt-1 text-base font-semibold text-jalur-biru sm:text-lg">
                  {dipilih.dun} · ADUN: {adunNama(dipilih.dun)}
                </p>
              </div>
              <p aria-hidden className="text-xl font-bold text-kelabu-600">
                ↓
              </p>
              <div className="border border-kelabu-200 bg-kelabu-50 p-4">
                <p className="text-sm uppercase tracking-wide text-kelabu-600">
                  Daerah mengundi
                </p>
                <p className="mt-1 text-base font-semibold text-jalur-biru sm:text-lg">
                  {dipilih.nama} ({dipilih.kod})
                </p>
              </div>
            </div>
            <div className="mt-6 border-l-4 border-l-jalur-kuning bg-kelabu-50 p-5">
              <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                Ini panduan sahaja. Kerusi sebenar anda ditentukan oleh alamat
                dalam rekod JPN. Sahkan di MySPR Semak.
              </p>
              <a
                href="https://mysprsemak.spr.gov.my"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block bg-jalur-biru px-6 py-3 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
              >
                Sahkan di MySPR Semak
              </a>
            </div>
            <p className="mt-4 text-sm text-kelabu-600">
              Belum 18 tahun? Anda belum muncul di MySPR Semak. Semak rekod ibu
              bapa yang tinggal di alamat yang sama, kerusi anda biasanya sama.
            </p>
          </div>
        )}

        {pilihan === TIADA_DALAM_SENARAI && (
          <div className="mt-6 border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
            <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
              Kawasan anda mungkin di luar P102 Bangi (contohnya Semenyih di
              bawah P101 Hulu Langat), atau tiada dalam senarai kami. Semak
              kerusi sebenar anda di MySPR Semak.
            </p>
            <a
              href="https://mysprsemak.spr.gov.my"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block bg-jalur-biru px-6 py-3 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
            >
              Sahkan di MySPR Semak
            </a>
          </div>
        )}
      </section>

      {/* A. Kerusi anda */}
      <section aria-labelledby="kerusi-anda" className="mt-12">
        <div className="border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
          <h2
            id="kerusi-anda"
            className="text-xl font-bold text-jalur-biru sm:text-2xl"
          >
            {adaHasil ? "Kerusi anda:" : "Kerusi perintis:"}{" "}
            <span className="text-jalur-merah">P102 Bangi</span>
          </h2>
          <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                Negeri · Daerah
              </dt>
              <dd className="mt-1 text-base font-semibold text-jalur-biru">
                Selangor · Hulu Langat
              </dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                Kerusi DUN di bawah P102
              </dt>
              <dd className="mt-1 text-base font-semibold text-jalur-biru">
                N25 Kajang, N26 Sungai Ramal, N27 Balakong
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm uppercase tracking-wide text-kelabu-600">
                Penduduk
              </dt>
              <dd className="mt-1 text-base font-semibold text-jalur-biru">
                Kira-kira 688 ribu (DOSM, Banci 2020).{" "}
                <a
                  href="https://open.dosm.gov.my/dashboard/kawasanku/Selangor/parlimen/P.102%20Bangi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
                >
                  Lihat profil penuh di DOSM Kawasanku
                </a>
              </dd>
            </div>
          </dl>
          <div className="mt-6 border-l-4 border-l-jalur-kuning bg-kelabu-50 p-5">
            <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
              Kawasan mengundi anda ditentukan oleh alamat dalam rekod JPN
              (MyKad), bukan alamat sekolah atau asrama. Semak kerusi sebenar
              anda di MySPR Semak.
            </p>
            <a
              href="https://mysprsemak.spr.gov.my"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block bg-jalur-biru px-6 py-3 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
            >
              Semak di MySPR Semak
            </a>
          </div>
        </div>
      </section>

      {/* B. Siapa wakil anda sekarang? */}
      <section aria-labelledby="wakil-anda" className="mt-12">
        <h2
          id="wakil-anda"
          className="text-2xl font-bold text-jalur-biru sm:text-3xl"
        >
          {adaHasil ? (
            <>
              Siapa wakil <span className="text-jalur-merah">anda?</span>
            </>
          ) : (
            <>
              Siapa wakil di{" "}
              <span className="text-jalur-merah">P102 Bangi?</span>
            </>
          )}
        </h2>
        {adaHasil ? (
          <>
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div
                className={`border border-kelabu-200 bg-putih p-6 sm:p-8${kilatKelas}`}
              >
                <h3 className="text-xs font-semibold uppercase tracking-widest text-jalur-merah">
                  AHLI PARLIMEN ANDA · P102 BANGI
                </h3>
                <p className="mt-3 text-lg font-semibold text-jalur-biru">
                  Syahredzan Johan
                </p>
                <p className="mt-1 text-base text-kelabu-600">
                  Pakatan Harapan (DAP)
                </p>
                <p className="mt-1 text-base text-kelabu-600">
                  Dipilih: PRU15, 19 November 2022
                </p>
              </div>
              <div
                className={`border border-kelabu-200 bg-putih p-6 sm:p-8${kilatKelas}`}
              >
                <h3 className="text-xs font-semibold uppercase tracking-widest text-jalur-merah">
                  ADUN ANDA · {dipilih?.dun.toUpperCase()}
                </h3>
                <p className="mt-3 text-lg font-semibold text-jalur-biru">
                  {adunNama(dipilih?.dun ?? "")}
                </p>
                <p className="mt-1 text-base text-kelabu-600">
                  {adunRows.find((r) => r.dun === dipilih?.dun)?.parti ?? "-"}
                </p>
                <p className="mt-1 text-base text-kelabu-600">
                  {adunRows.find((r) => r.dun === dipilih?.dun)?.pilihan ??
                    "Dipilih: PRN Selangor 2023"}
                </p>
              </div>
            </div>
            <details className="mt-6 border border-kelabu-200 bg-putih p-6 sm:p-8">
              <summary className="cursor-pointer text-lg font-semibold text-jalur-biru">
                Lihat semua ADUN di P102 Bangi
              </summary>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[320px] text-left">
                  <thead>
                    <tr className="border-b border-kelabu-200">
                      <th className="py-2 pr-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                        DUN
                      </th>
                      <th className="py-2 pr-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                        Nama
                      </th>
                      <th className="py-2 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                        Parti
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {adunRows.map((row) => {
                      const sepadan = dipilih?.dun === row.dun;
                      return (
                        <tr
                          key={row.dun}
                          className={`border-b border-kelabu-200${
                            sepadan ? " bg-[#FFF6CC]" : ""
                          }`}
                        >
                          <td className="py-3 pr-4 text-base font-semibold text-jalur-biru">
                            {row.dun}
                            {sepadan && (
                              <span className="mt-1 inline-block bg-jalur-biru px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-putih">
                                Kawasan anda
                              </span>
                            )}
                          </td>
                          <td className="py-3 pr-4 text-base text-jalur-biru">
                            {row.nama}
                          </td>
                          <td className="py-3 text-base text-kelabu-600">
                            {row.parti}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </details>
          </>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border border-kelabu-200 bg-putih p-6 sm:p-8">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-jalur-merah">
                AHLI PARLIMEN · P102 BANGI
              </h3>
              <p className="mt-3 text-lg font-semibold text-jalur-biru">
                Syahredzan Johan
              </p>
              <p className="mt-1 text-base text-kelabu-600">
                Pakatan Harapan (DAP)
              </p>
              <p className="mt-1 text-base text-kelabu-600">
                Dipilih: PRU15, 19 November 2022
              </p>
            </div>
            <div className="border border-kelabu-200 bg-putih p-6 sm:p-8">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-jalur-merah">
                Ahli Dewan Undangan Negeri (ADUN)
              </h3>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[320px] text-left">
                  <thead>
                    <tr className="border-b border-kelabu-200">
                      <th className="py-2 pr-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                        DUN
                      </th>
                      <th className="py-2 pr-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                        Nama
                      </th>
                      <th className="py-2 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                        Parti
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {adunRows.map((row) => (
                      <tr key={row.dun} className="border-b border-kelabu-200">
                        <td className="py-3 pr-4 text-base font-semibold text-jalur-biru">
                          {row.dun}
                        </td>
                        <td className="py-3 pr-4 text-base text-jalur-biru">
                          {row.nama}
                        </td>
                        <td className="py-3 text-base text-kelabu-600">
                          {row.parti}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        <p className="mt-4 text-sm text-kelabu-600">
          Sumber: Parlimen Malaysia, Dewan Negeri Selangor.
        </p>
      </section>

      {/* Layari mengikut negeri */}
      <section id="layari" aria-labelledby="layari-negeri" className="mt-12">
        <h2
          id="layari-negeri"
          className="text-2xl font-bold text-jalur-biru sm:text-3xl"
        >
          Layari mengikut <span className="text-jalur-merah">negeri</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-kelabu-600 sm:text-lg">
          Semua 222 kerusi Dewan Rakyat dan Ahli Parlimen semasa.
        </p>

        <div className="mt-6 space-y-3">
          {kerusiMengikutNegeri.map(({ negeri: namaNegeri, kerusi }) => {
            const terbuka = negeriTerbuka === namaNegeri;
            return (
              <div
                key={namaNegeri}
                className="border border-kelabu-200 bg-putih"
              >
                <button
                  type="button"
                  aria-expanded={terbuka}
                  onClick={() => setNegeriTerbuka(terbuka ? "" : namaNegeri)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-kelabu-50 sm:px-6"
                >
                  <span className="text-base font-semibold text-jalur-biru sm:text-lg">
                    {namaNegeri}
                    <span className="ml-2 text-sm font-normal text-kelabu-600">
                      {kerusi.length} kerusi
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-jalur-biru transition-transform duration-300 ${
                      terbuka ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  />
                </button>
                {terbuka && (
                  <div className="grid grid-cols-1 gap-x-6 border-t border-kelabu-200 px-5 py-5 sm:grid-cols-2 sm:px-6">
                    {kerusi.map((k) => {
                      const perintis = k.kod === "P.102";
                      return perintis ? (
                        <button
                          key={k.kod}
                          type="button"
                          onClick={() => {
                            setNegeri("Selangor");
                            setPilihan("");
                            requestAnimationFrame(() => {
                              document
                                .getElementById("cari")
                                ?.scrollIntoView({
                                  behavior: "smooth",
                                  block: "start",
                                });
                            });
                          }}
                          className="mb-3 flex items-start justify-between gap-3 border border-kelabu-200 bg-jalur-kuning p-4 text-left transition-colors hover:bg-[#ffd633]"
                        >
                          <span>
                            <span className="block text-sm font-semibold text-kelabu-600">
                              {k.kod}
                            </span>
                            <span className="mt-1 block text-base font-semibold text-jalur-biru">
                              {k.nama}
                            </span>
                            <span className="mt-1 block text-base text-kelabu-600">
                              {k.ahliParlimen ?? "Kosong"}
                            </span>
                          </span>
                          <span className="shrink-0 bg-jalur-biru px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-putih">
                            Perintis
                          </span>
                        </button>
                      ) : (
                        <div
                          key={k.kod}
                          className="mb-3 border-b border-kelabu-200 pb-3"
                        >
                          <p className="text-sm font-semibold text-kelabu-600">
                            {k.kod}
                          </p>
                          <p className="mt-1 text-base font-semibold text-jalur-biru">
                            {k.nama}
                          </p>
                          <p className="mt-1 text-base text-kelabu-600">
                            {k.ahliParlimen ?? "Kosong"}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-sm text-kelabu-600">
          Sumber: senarai Ahli Dewan Rakyat Parlimen ke-15 (Wikipedia),
          disemak 5 Disember 2026. Mungkin terdapat perubahan; rujuk{" "}
          <a
            href="https://www.parlimen.gov.my"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
          >
            parlimen.gov.my
          </a>
          .
        </p>
      </section>

      {/* C. Apa kerja Ahli Parlimen? */}
      <section aria-labelledby="kerja-ap" className="mt-12">
        <h2
          id="kerja-ap"
          className="text-2xl font-bold text-jalur-biru sm:text-3xl"
        >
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

        <div className="mt-8 overflow-x-auto border border-kelabu-200 bg-putih">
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
      </section>

      {/* D. Apa yang anda pilih dalam PRU16? */}
      <section aria-labelledby="pilih-pru16" className="mt-12">
        <h2
          id="pilih-pru16"
          className="text-2xl font-bold text-jalur-biru sm:text-3xl"
        >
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
      </section>

      {/* E. Bandingkan Calon */}
      <section aria-labelledby="bandingkan-calon" className="mt-12">
        <h2
          id="bandingkan-calon"
          className="text-2xl font-bold text-jalur-biru sm:text-3xl"
        >
          Bandingkan <span className="text-jalur-merah">Calon</span>
        </h2>
        <div className="mt-6 border border-kelabu-200 bg-kelabu-50 p-6 sm:p-8">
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
      </section>

      <p className="mt-12 border-t border-kelabu-200 pt-6 text-sm text-kelabu-600">
        Maklumat disemak pada 5 Disember 2026. Sentiasa rujuk sumber rasmi
        SPR.
      </p>
    </div>
  );
}
