"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import PetaNegeri from "@/components/PetaNegeri";
import angkaKerusiJson from "@/data/angka-kerusi.json";
import daerahMengundi from "@/data/daerah-mengundi-p102.json";
import kerusiParlimen from "@/data/kerusi-parlimen.json";
import wakilRakyatJson from "@/data/wakil-rakyat.json";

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

type WakilDun = {
  kod: string;
  nama: string;
  adun: string | null;
  tiket: string;
  catatan?: string;
};

type WakilKerusi = {
  kod: string;
  nama: string;
  dun: WakilDun[];
};

type WakilNegeri = {
  nama: string;
  ada_dun: boolean;
  label_parti?: string;
  nota?: string;
  sumber?: { nama: string; url: string }[];
  kerusi: WakilKerusi[];
};

type WakilRakyat = {
  tajuk: string;
  setakat: string;
  nota_wp: string;
  sumber: { nama: string; url: string }[];
  negeri: WakilNegeri[];
};

type AngkaKerusi = {
  penduduk: number;
  keluasan_km2: number;
  pengundi_pru15: number;
  pengundi_18_29: number;
  peratus_18_29: number;
};

type AngkaKerusiData = {
  sumber: { nama: string; url: string }[];
  nota: string;
  kerusi: Record<string, AngkaKerusi>;
};

type PoskodData = {
  sumber: { nama: string; url: string }[];
  nota: string;
  poskod: Record<string, [bandar: string, negeri: string, kod: string[]]>;
};

const angkaKerusi = angkaKerusiJson as AngkaKerusiData;

const daerah: DaerahMengundi[] = (
  daerahMengundi as { daerah_mengundi: DaerahMengundi[] }
).daerah_mengundi;

const daerahSorted = [...daerah].sort((a, b) =>
  a.nama.localeCompare(b.nama, "ms"),
);

const kerusiDewanRakyat: KerusiParlimen[] = (
  kerusiParlimen as { kerusi: KerusiParlimen[] }
).kerusi;

const wakilRakyat = wakilRakyatJson as WakilRakyat;

const TIADA_DALAM_SENARAI = "tiada-dalam-senarai";

const MYSPR_URL = "https://mysprsemak.spr.gov.my";

function Bendera({
  negeri,
  kecil,
}: {
  negeri: string;
  kecil?: boolean;
}) {
  const [ada, setAda] = useState(true);
  if (!ada) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/bendera/${slugNegeri(negeri)}.svg`}
      alt={`Bendera ${negeri}`}
      onError={() => setAda(false)}
      className={
        kecil
          ? "h-6 w-auto border border-kelabu-200"
          : "h-10 w-auto border border-kelabu-200"
      }
    />
  );
}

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

function kodDun(dun: string): string {
  // "N25 Kajang" -> "N.25"
  const sepadan = dun.match(/^N(\d+)\b/);
  return sepadan ? `N.${sepadan[1]}` : dun;
}

function barisPartiDun(negeri: WakilNegeri, dun: WakilDun): string {
  const label = negeri.label_parti ?? "Parti";
  if (negeri.nama === "Selangor") {
    return dun.catatan
      ? `${dun.catatan} atas tiket ${dun.tiket}`
      : `${label} ${dun.tiket}`;
  }
  return dun.catatan
    ? `${dun.catatan} · ${label}: ${dun.tiket}`
    : `${label}: ${dun.tiket}`;
}

function slugNegeri(negeri: string): string {
  return negeri.toLowerCase().replaceAll(" ", "-");
}

function nilaiDun(
  negeri: string,
  negeriWakil: WakilNegeri | undefined,
  kerusiDipilih: WakilKerusi | null,
): string {
  if (!negeriWakil?.ada_dun) {
    if (negeri === "Sarawak") {
      return "DUN dibubarkan, PRN 12 Disember 2026";
    }
    return "Tiada DUN";
  }
  const dun = kerusiDipilih?.dun ?? [];
  return `${dun.length} (${dun.map((d) => d.nama).join(", ")})`;
}

type AngkaRow = { perkara: string; nilai: ReactNode; sumber: string };

const TIADA_DATA = "Tiada data";

function nombor(nilai: number): string {
  return nilai.toLocaleString("en-MY");
}

function angkaRows(
  negeri: string,
  negeriWakil: WakilNegeri | undefined,
  kerusiDipilih: WakilKerusi | null,
): AngkaRow[] {
  const angka = kerusiDipilih
    ? angkaKerusi.kerusi[kerusiDipilih.kod]
    : undefined;

  return [
    {
      perkara: "Penduduk",
      nilai: angka ? nombor(angka.penduduk) : TIADA_DATA,
      sumber: "DOSM, Banci 2020",
    },
    {
      perkara: "Keluasan",
      nilai: angka ? `${angka.keluasan_km2} km²` : TIADA_DATA,
      sumber: "DOSM, Banci 2020",
    },
    {
      perkara: "Pengundi berdaftar",
      nilai: angka ? nombor(angka.pengundi_pru15) : TIADA_DATA,
      sumber: "SPR, PRU15 (2022)",
    },
    {
      perkara: "Pengundi muda (18 hingga 29 tahun)",
      nilai: angka ? (
        <>
          {nombor(angka.pengundi_18_29)}{" "}
          <span className="font-bold text-jalur-merah">
            ({angka.peratus_18_29}%)
          </span>
        </>
      ) : (
        TIADA_DATA
      ),
      sumber: "SPR, PRU15 (2022)",
    },
    {
      perkara: "Kerusi DUN",
      nilai: nilaiDun(negeri, negeriWakil, kerusiDipilih),
      sumber: "Warta SPR",
    },
    { perkara: "Umur layak mengundi", nilai: "18 tahun", sumber: "SPR" },
    { perkara: "Pendaftaran pemilih", nilai: "Automatik", sumber: "SPR" },
  ];
}

export default function KerusiSayaContent() {
  const [negeri, setNegeri] = useState<string>("");
  const [pilihan, setPilihan] = useState<string>("");
  const [kerusiKod, setKerusiKod] = useState<string>("");
  const [dunKod, setDunKod] = useState<string>("");
  const [kilat, setKilat] = useState<boolean>(false);
  const kadHasilRef = useRef<HTMLDivElement>(null);
  const gridNegeriRef = useRef<HTMLDivElement>(null);
  const dunRef = useRef<HTMLDivElement>(null);
  const kawasanSelectRef = useRef<HTMLSelectElement>(null);
  const kilatTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const poskodFetchRef = useRef<Promise<PoskodData> | null>(null);

  const [poskodInput, setPoskodInput] = useState<string>("");
  const [ralatPoskod, setRalatPoskod] = useState<string>("");
  const [poskodData, setPoskodData] = useState<PoskodData | null>(null);
  const [muatPoskodGagal, setMuatPoskodGagal] = useState<boolean>(false);
  const [hasilPoskod, setHasilPoskod] = useState<{
    poskod: string;
    data: [string, string, string[]] | null;
  } | null>(null);

  const negeriWakil = wakilRakyat.negeri.find((n) => n.nama === negeri);
  const kerusiWakil = negeriWakil?.kerusi ?? [];
  const perluDun = negeriWakil?.ada_dun ?? false;
  const kerusiDipilih = kerusiWakil.find((k) => k.kod === kerusiKod) ?? null;
  const dunDipilih = kerusiDipilih?.dun.find((d) => d.kod === dunKod) ?? null;
  const mpDipilih =
    kerusiDewanRakyat.find((k) => k.kod === kerusiKod)?.ahliParlimen ?? null;
  const adaWakil = kerusiDipilih !== null && (!perluDun || dunDipilih !== null);

  const jumlahKerusiParlimen = kerusiDewanRakyat.filter(
    (k) => k.negeri === negeri,
  ).length;

  const jumlahDun = kerusiWakil.reduce((a, k) => a + k.dun.length, 0);

  let catatanKerusi = " · Ahli Parlimen sahaja";
  if (negeriWakil?.ada_dun) {
    catatanKerusi = ` · ${jumlahDun} DUN`;
  } else if (negeri === "Sarawak") {
    catatanKerusi = " · DUN dibubarkan, PRN 12 Disember 2026";
  } else {
    catatanKerusi = " · Tiada DUN";
  }

  function tatal(sasaran: HTMLElement | null) {
    requestAnimationFrame(() => {
      sasaran?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  function kilatkan() {
    if (kilatTimer.current) clearTimeout(kilatTimer.current);
    setKilat(true);
    kilatTimer.current = setTimeout(() => setKilat(false), 600);
  }

  function onChangeNegeri(nilai: string) {
    setNegeri(nilai);
    setPilihan("");
    setKerusiKod("");
    setDunKod("");
    requestAnimationFrame(() => {
      gridNegeriRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  function pilihKerusi(kod: string, negeriKerusi?: string) {
    const nilaiNegeri = negeriKerusi ?? negeri;
    if (nilaiNegeri !== negeri) {
      setNegeri(nilaiNegeri);
      setPilihan("");
      setDunKod("");
    }
    setKerusiKod(kod);
    const wakil = wakilRakyat.negeri.find((n) => n.nama === nilaiNegeri);
    if (wakil?.ada_dun) {
      tatal(dunRef.current);
    } else {
      kilatkan();
      tatal(kadHasilRef.current);
    }
  }

  function muatPoskod(): Promise<PoskodData> {
    if (!poskodFetchRef.current) {
      poskodFetchRef.current = fetch("/data/poskod-kerusi.json").then(
        (res) => {
          if (!res.ok) throw new Error("Gagal muat data poskod");
          return res.json() as Promise<PoskodData>;
        },
      );
    }
    return poskodFetchRef.current;
  }

  async function cariPoskod() {
    const nilai = poskodInput.trim();
    if (!/^\d{5}$/.test(nilai)) {
      setHasilPoskod(null);
      setRalatPoskod("Masukkan 5 digit poskod.");
      return;
    }
    setRalatPoskod("");
    setMuatPoskodGagal(false);
    try {
      const data = await muatPoskod();
      setPoskodData(data);
      const entri = data.poskod[nilai];
      setHasilPoskod({ poskod: nilai, data: entri ?? null });
    } catch {
      setMuatPoskodGagal(true);
      setHasilPoskod(null);
    }
  }

  function pilihKerusiPoskod(kod: string) {
    if (!hasilPoskod) return;
    // Poskod sempadan: amalkan negeri kerusi sebenar, bukan negeri poskod.
    const negeriKerusi =
      kerusiDewanRakyat.find((k) => k.kod === kod)?.negeri ??
      hasilPoskod.data?.[1] ??
      "";
    onChangeNegeri(negeriKerusi);
    pilihKerusi(kod, negeriKerusi);
  }

  function pilihDun(kod: string) {
    setDunKod(kod);
    kilatkan();
    tatal(kadHasilRef.current);
  }

  function onChangeKawasan(nilai: string) {
    setPilihan(nilai);
    if (nilai === TIADA_DALAM_SENARAI || nilai === "") return;
    const daerahDipilih = daerah.find((d) => d.kod === nilai);
    if (daerahDipilih) {
      setDunKod(kodDun(daerahDipilih.dun));
      kilatkan();
      tatal(kadHasilRef.current);
    }
  }

  const kilatKelas = kilat
    ? " ring-2 ring-jalur-kuning transition-shadow duration-300"
    : " transition-shadow duration-300";

  let mesejWakil: string;
  if (negeri === "") {
    mesejWakil = "Pilih negeri anda di atas untuk mula.";
  } else if (!kerusiDipilih) {
    mesejWakil = "Pilih kerusi parlimen anda di atas untuk melihat wakil anda.";
  } else if (perluDun && !dunDipilih) {
    mesejWakil = "Pilih DUN anda di atas untuk melihat wakil anda.";
  } else {
    mesejWakil = "";
  }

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
          Pilih negeri anda, kemudian kerusi parlimen anda mengikut alamat
          dalam MyKad. Tiada data disimpan.
        </p>

        <div className="mt-6 border border-kelabu-200 border-t-4 border-t-jalur-kuning bg-putih p-5 shadow-[6px_6px_0_0_#E5E7EB]">
          <label
            htmlFor="cari-poskod"
            className="block text-sm font-semibold uppercase tracking-wide text-jalur-biru"
          >
            Cari dengan poskod
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="cari-poskod"
              type="text"
              inputMode="numeric"
              maxLength={5}
              value={poskodInput}
              placeholder="Contoh: 43000"
              aria-label="Poskod"
              onChange={(e) => {
                setPoskodInput(e.target.value);
                if (ralatPoskod) setRalatPoskod("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void cariPoskod();
                }
              }}
              className="w-full border border-kelabu-200 bg-putih px-4 py-4 text-base text-jalur-biru transition-colors focus:border-jalur-biru focus:outline-none sm:text-lg"
            />
            <button
              type="button"
              onClick={() => void cariPoskod()}
              className="shrink-0 bg-jalur-biru px-6 py-4 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
            >
              Cari
            </button>
          </div>
          {ralatPoskod && (
            <p className="mt-2 text-sm text-jalur-merah">{ralatPoskod}</p>
          )}
          <p className="mt-2 text-sm text-kelabu-600">
            Atau pilih negeri pada peta di bawah.
          </p>

          {muatPoskodGagal && (
            <p className="mt-4 text-sm text-jalur-merah">
              Carian poskod tidak dapat dimuatkan. Cuba lagi.
            </p>
          )}

          {hasilPoskod && hasilPoskod.data && (
            <div className="mt-4 border-t border-kelabu-200 pt-4">
              <p className="text-base font-bold text-jalur-biru">
                {hasilPoskod.poskod} · {hasilPoskod.data[0]},{" "}
                {hasilPoskod.data[1]}
              </p>
              <p className="mt-3 text-sm text-kelabu-600">
                Kemungkinan kerusi Parlimen anda:
              </p>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {hasilPoskod.data[2].map((kod, i) => {
                  const kerusi = kerusiDewanRakyat.find(
                    (k) => k.kod === kod,
                  );
                  return (
                    <button
                      key={kod}
                      type="button"
                      onClick={() => pilihKerusiPoskod(kod)}
                      className={`flex items-start justify-between gap-3 p-4 text-left transition-colors ${
                        kerusiKod === kod
                          ? "border border-jalur-biru bg-kelabu-50"
                          : "border border-kelabu-200 bg-putih hover:bg-kelabu-50"
                      }`}
                    >
                      <span>
                        <span className="block text-sm font-semibold text-kelabu-600">
                          {kod}
                        </span>
                        <span className="mt-1 block text-base font-semibold text-jalur-biru">
                          {kerusi?.nama ?? kod}
                        </span>
                      </span>
                      {i === 0 && (
                        <span className="shrink-0 bg-jalur-kuning px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-jalur-biru">
                          Paling mungkin
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {poskodData && (
                <>
                  <p className="mt-4 text-sm text-kelabu-600">
                    {poskodData.nota}{" "}
                    <a
                      href={MYSPR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
                    >
                      Sahkan di MySPR Semak
                    </a>
                    .
                  </p>
                  <p className="mt-1 text-sm text-kelabu-600">
                    Sumber:{" "}
                    {poskodData.sumber.map((s, i) => (
                      <span key={s.url}>
                        {i > 0 ? ", " : ""}
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
                        >
                          {s.nama}
                        </a>
                      </span>
                    ))}
                    .
                  </p>
                </>
              )}
            </div>
          )}

          {hasilPoskod && !hasilPoskod.data && (
            <div className="mt-4 border-t border-kelabu-200 pt-4">
              <p className="text-base leading-relaxed text-kelabu-600">
                Poskod {hasilPoskod.poskod} tiada dalam data kami. Pilih negeri
                pada peta atau{" "}
                <a
                  href={MYSPR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
                >
                  semak di MySPR Semak
                </a>
                .
              </p>
            </div>
          )}
        </div>

        <div className="mt-6">
          <PetaNegeri selected={negeri} onSelect={onChangeNegeri} />
        </div>

        {negeri !== "" && (
          <div className="mt-4 flex items-center gap-4 border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-4">
            <Bendera negeri={negeri} />
            <div className="min-w-0 flex-1">
              <p className="text-lg font-bold text-jalur-biru">{negeri}</p>
              <p className="text-sm text-kelabu-600">
                {jumlahKerusiParlimen} kerusi Parlimen{catatanKerusi}
              </p>
            </div>
            <button
              type="button"
              onClick={() => tatal(gridNegeriRef.current)}
              className="shrink-0 border border-jalur-biru bg-putih px-4 py-2 text-sm font-semibold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-kelabu-50"
            >
              Lihat kerusi
            </button>
          </div>
        )}

        <div className="mt-6">
          <label
            htmlFor="pilih-negeri"
            className="block text-sm font-semibold uppercase tracking-wide text-jalur-biru"
          >
            Atau pilih daripada senarai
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
            <p className="text-sm text-kelabu-600">
              Liputan semua 16 negeri. Carian kawasan rumah tersedia untuk P102
              Bangi.
            </p>

            <h3 className="mt-6 flex flex-wrap items-center gap-3 text-xl font-bold text-jalur-biru sm:text-2xl">
              <Bendera negeri={negeri} kecil />
              <span>
                Kerusi Parlimen di {negeri}{" "}
                <span className="text-jalur-merah">
                  ({kerusiWakil.length} kerusi)
                </span>
              </span>
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {kerusiWakil.map((k) => {
                const mp =
                  kerusiDewanRakyat.find((p) => p.kod === k.kod)
                    ?.ahliParlimen ?? null;
                return (
                  <button
                    key={k.kod}
                    type="button"
                    onClick={() => pilihKerusi(k.kod)}
                    className={`flex items-start justify-between gap-3 p-4 text-left transition-colors ${
                      kerusiKod === k.kod
                        ? "border border-jalur-biru bg-kelabu-50"
                        : "border border-kelabu-200 bg-putih hover:bg-kelabu-50"
                    }`}
                  >
                    <span>
                      <span className="block text-sm font-semibold text-kelabu-600">
                        {k.kod}
                      </span>
                      <span className="mt-1 block text-base font-semibold text-jalur-biru">
                        {k.nama}
                      </span>
                      <span className="mt-1 block text-base text-kelabu-600">
                        {mp ?? "Kerusi kosong buat masa ini"}
                      </span>
                    </span>
                    {k.kod === "P.102" && (
                      <span className="shrink-0 bg-jalur-biru px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-putih">
                        Perintis
                      </span>
                    )}
                  </button>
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
          </div>
        )}

        {perluDun && kerusiDipilih && (
          <div ref={dunRef} className="mt-6 scroll-mt-24">
            <h3 className="text-xl font-bold text-jalur-biru sm:text-2xl">
              Pilih DUN anda di {kerusiDipilih.kod} {kerusiDipilih.nama}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {kerusiDipilih.dun.map((d) => (
                <button
                  key={d.kod}
                  type="button"
                  onClick={() => pilihDun(d.kod)}
                  className={`p-4 text-left transition-colors ${
                    dunKod === d.kod
                      ? "border border-jalur-biru bg-kelabu-50"
                      : "border border-kelabu-200 bg-putih hover:bg-kelabu-50"
                  }`}
                >
                  <span className="block text-sm font-semibold text-kelabu-600">
                    {d.kod}
                  </span>
                  <span className="mt-1 block text-base font-semibold text-jalur-biru">
                    {d.nama}
                  </span>
                </button>
              ))}
            </div>

            {kerusiDipilih.kod === "P.102" && (
              <div className="mt-6">
                <label
                  htmlFor="pilih-kawasan"
                  className="block text-sm text-kelabu-600"
                >
                  Tak pasti DUN anda? Pilih kawasan rumah:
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
                  Sumber: senarai daerah mengundi P102 Bangi, Warta Persekutuan
                  18 Julai 2023 (53 daripada 62 daerah mengundi). Senarai tidak
                  lengkap.
                </p>
              </div>
            )}

            <p className="mt-4 text-sm text-kelabu-600">
              Tak pasti? Semak di MySPR Semak.
            </p>
            <a
              href="https://mysprsemak.spr.gov.my"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block bg-jalur-biru px-6 py-3 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
            >
              Semak di MySPR Semak
            </a>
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

      {/* Siapa wakil anda? */}
      <section aria-labelledby="wakil-anda" className="mt-12">
        <h2
          id="wakil-anda"
          className="text-2xl font-bold text-jalur-biru sm:text-3xl"
        >
          Siapa wakil <span className="text-jalur-merah">anda?</span>
        </h2>

        {adaWakil && kerusiDipilih ? (
          <>
            {perluDun && dunDipilih ? (
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div
                  ref={kadHasilRef}
                  className={`scroll-mt-24 border border-kelabu-200 bg-putih p-6 sm:p-8${kilatKelas}`}
                >
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-jalur-merah">
                    Ahli Parlimen anda · {kerusiDipilih.kod}{" "}
                    {kerusiDipilih.nama}
                  </h3>
                  <p className="mt-3 text-lg font-semibold text-jalur-biru">
                    {mpDipilih ?? "Kerusi kosong buat masa ini"}
                  </p>
                </div>
                <div
                  className={`border border-kelabu-200 bg-putih p-6 sm:p-8${kilatKelas}`}
                >
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-jalur-merah">
                    ADUN anda · {dunDipilih.kod} {dunDipilih.nama}
                  </h3>
                  <p className="mt-3 text-lg font-semibold text-jalur-biru">
                    {dunDipilih.adun ?? "Kerusi kosong"}
                  </p>
                  <p className="mt-1 text-sm text-kelabu-600">
                    {dunDipilih.adun === null
                      ? dunDipilih.catatan
                      : negeriWakil
                        ? barisPartiDun(negeriWakil, dunDipilih)
                        : ""}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-6 max-w-2xl">
                <div
                  ref={kadHasilRef}
                  className={`scroll-mt-24 border border-kelabu-200 bg-putih p-6 sm:p-8${kilatKelas}`}
                >
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-jalur-merah">
                    Ahli Parlimen anda · {kerusiDipilih.kod}{" "}
                    {kerusiDipilih.nama}
                  </h3>
                  <p className="mt-3 text-lg font-semibold text-jalur-biru">
                    {mpDipilih ?? "Kerusi kosong buat masa ini"}
                  </p>
                </div>
                <div className="mt-6 border-l-4 border-l-jalur-kuning bg-kelabu-50 p-5">
                  <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                    {negeriWakil?.nota ?? wakilRakyat.nota_wp}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-4 space-y-1 text-sm text-kelabu-600">
              <p>{wakilRakyat.setakat}.</p>
              {negeriWakil?.nota && <p>{negeriWakil.nota}</p>}
              <p>
                Sumber:{" "}
                {(negeriWakil?.sumber ?? wakilRakyat.sumber).map((s, i) => (
                  <span key={s.url}>
                    {i > 0 ? ", " : ""}
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
                    >
                      {s.nama}
                    </a>
                  </span>
                ))}
                .
              </p>
            </div>
          </>
        ) : (
          <p className="mt-3 text-base leading-relaxed text-kelabu-600 sm:text-lg">
            {mesejWakil}
          </p>
        )}
      </section>

      {/* Dalam angka */}
      {kerusiDipilih && (
        <section aria-labelledby="dalam-angka" className="mt-12">
          <h2
            id="dalam-angka"
            className="text-2xl font-bold text-jalur-biru sm:text-3xl"
          >
            {kerusiDipilih.kod} {kerusiDipilih.nama}{" "}
            <span className="text-jalur-merah">Dalam Angka</span>
          </h2>
          <div className="mt-6 overflow-x-auto border border-kelabu-200 bg-putih">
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
                {angkaRows(negeri, negeriWakil, kerusiDipilih).map((row, i) => (
                  <tr
                    key={row.perkara}
                    className={
                      i === 0 ? "bg-jalur-kuning text-jalur-biru" : "text-jalur-biru"
                    }
                  >
                    <td className="px-5 py-4 text-base font-semibold">
                      {row.perkara}
                    </td>
                    <td className="px-5 py-4 text-base">{row.nilai}</td>
                    <td className="px-5 py-4 text-base text-kelabu-600">
                      {row.sumber}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-kelabu-600">{angkaKerusi.nota}</p>
          <p className="mt-1 text-sm text-kelabu-600">
            Sumber:{" "}
            {angkaKerusi.sumber.map((s, i) => (
              <span key={s.url}>
                {i > 0 ? ", " : ""}
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
                >
                  {s.nama}
                </a>
              </span>
            ))}
            .
          </p>
        </section>
      )}

      {/* Seterusnya */}
      <section className="mt-12 border-t border-kelabu-200 pt-6">
        <Link
          href="/belajar"
          className="inline-block bg-jalur-biru px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
        >
          Seterusnya: Belajar tentang wakil dan calon →
        </Link>
      </section>
    </div>
  );
}
