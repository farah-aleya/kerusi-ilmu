"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import PetaNegeri from "@/components/PetaNegeri";
import angkaKerusiJson from "@/data/angka-kerusi.json";
import daerahMengundi from "@/data/daerah-mengundi-p102.json";
import kerusiParlimen from "@/data/kerusi-parlimen.json";
import wakilRakyatJson from "@/data/wakil-rakyat.json";
import { paparNegeri, type Bahasa } from "@/i18n/kamus";
import { useBahasa } from "@/i18n/useBahasa";
import { useKamus, useTemplat } from "@/i18n/T";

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
  catatan_en?: string;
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
  label_parti_en?: string;
  nota?: string;
  nota_en?: string;
  sumber?: { nama: string; url: string }[];
  kerusi: WakilKerusi[];
};

type WakilRakyat = {
  tajuk: string;
  tajuk_en?: string;
  setakat: string;
  setakat_en?: string;
  nota_wp: string;
  nota_wp_en?: string;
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
  nota_en?: string;
  kerusi: Record<string, AngkaKerusi>;
};

type PoskodData = {
  sumber: { nama: string; url: string }[];
  nota: string;
  nota_en?: string;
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

// Guna medan _en apabila bahasa Inggeris dan medan itu ada; jika tidak,
// jatuh balas kepada medan Bahasa Melayu.
function enJikaAda<T>(lang: Bahasa, en: T | undefined, bm: T): T {
  return lang === "en" && en !== undefined ? en : bm;
}

function Bendera({
  negeri,
  kecil,
}: {
  negeri: string;
  kecil?: boolean;
}) {
  const [ada, setAda] = useState(true);
  const k = useKamus("peta");
  const { lang } = useBahasa();
  if (!ada) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/bendera/${slugNegeri(negeri)}.svg`}
      alt={`${k.bendera}${paparNegeri(negeri, lang)}`}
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

function barisPartiDun(
  negeri: WakilNegeri,
  dun: WakilDun,
  lang: Bahasa,
  t: ReturnType<typeof useTemplat>,
): string {
  const label = enJikaAda(
    lang,
    negeri.label_parti_en,
    negeri.label_parti ?? "Parti",
  );
  const catatan = enJikaAda(lang, dun.catatan_en, dun.catatan);
  if (negeri.nama === "Selangor") {
    return catatan
      ? t("atasTiket", catatan, dun.tiket)
      : `${label} ${dun.tiket}`;
  }
  return catatan
    ? `${catatan} · ${label}: ${dun.tiket}`
    : `${label}: ${dun.tiket}`;
}

function slugNegeri(negeri: string): string {
  return negeri.toLowerCase().replaceAll(" ", "-");
}

function nilaiDun(
  negeri: string,
  negeriWakil: WakilNegeri | undefined,
  kerusiDipilih: WakilKerusi | null,
  k: ReturnType<typeof useKamus>,
): string {
  if (!negeriWakil?.ada_dun) {
    if (negeri === "Sarawak") {
      return k.dunBubar;
    }
    return k.tiadaDun;
  }
  const dun = kerusiDipilih?.dun ?? [];
  return `${dun.length} (${dun.map((d) => d.nama).join(", ")})`;
}

type AngkaRow = { perkara: string; nilai: ReactNode; sumber: string };

function nombor(nilai: number): string {
  return nilai.toLocaleString("en-MY");
}

function angkaRows(
  negeri: string,
  negeriWakil: WakilNegeri | undefined,
  kerusiDipilih: WakilKerusi | null,
  k: ReturnType<typeof useKamus>,
): AngkaRow[] {
  const angka = kerusiDipilih
    ? angkaKerusi.kerusi[kerusiDipilih.kod]
    : undefined;

  return [
    {
      perkara: k.angkaPenduduk,
      nilai: angka ? nombor(angka.penduduk) : k.tiadaData,
      sumber: k.sumberDosm,
    },
    {
      perkara: k.angkaKeluasan,
      nilai: angka ? `${angka.keluasan_km2} km²` : k.tiadaData,
      sumber: k.sumberDosm,
    },
    {
      perkara: k.angkaPengundi,
      nilai: angka ? nombor(angka.pengundi_pru15) : k.tiadaData,
      sumber: k.sumberSpr15,
    },
    {
      perkara: k.angkaPengundiMuda,
      nilai: angka ? (
        <>
          {nombor(angka.pengundi_18_29)}{" "}
          <span className="font-bold text-jalur-merah">
            ({angka.peratus_18_29}%)
          </span>
        </>
      ) : (
        k.tiadaData
      ),
      sumber: k.sumberSpr15,
    },
    {
      perkara: k.angkaKerusiDun,
      nilai: nilaiDun(negeri, negeriWakil, kerusiDipilih, k),
      sumber: k.sumberWarta,
    },
    { perkara: k.angkaUmur, nilai: k.angkaUmurNilai, sumber: k.sumberSpr },
    {
      perkara: k.angkaPendaftaran,
      nilai: k.angkaPendaftaranNilai,
      sumber: k.sumberSpr,
    },
  ];
}

export default function KerusiSayaContent() {
  const k = useKamus("kerusiSaya");
  const t = useTemplat();
  const { lang } = useBahasa();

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

  let catatanKerusi = ` · ${k.catatanMpSahaja}`;
  if (negeriWakil?.ada_dun) {
    catatanKerusi = t("catatanDun", jumlahDun);
  } else if (negeri === "Sarawak") {
    catatanKerusi = ` · ${k.dunBubar}`;
  } else {
    catatanKerusi = ` · ${k.tiadaDun}`;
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
      setRalatPoskod(k.ralatPoskod);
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
    mesejWakil = k.mesejPilihNegeri;
  } else if (!kerusiDipilih) {
    mesejWakil = k.mesejPilihKerusi;
  } else if (perluDun && !dunDipilih) {
    mesejWakil = k.mesejPilihDun;
  } else {
    mesejWakil = "";
  }

  const notaNegeri = negeriWakil
    ? enJikaAda(lang, negeriWakil.nota_en, negeriWakil.nota)
    : undefined;
  const notaWp = enJikaAda(lang, wakilRakyat.nota_wp_en, wakilRakyat.nota_wp);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Cari kerusi anda */}
      <section id="cari" aria-labelledby="cari-kerusi">
        <h2
          id="cari-kerusi"
          className="text-2xl font-bold text-jalur-biru sm:text-3xl"
        >
          {k.cariTajuk1}
          <span className="text-jalur-merah">{k.cariTajuk2}</span>
        </h2>
        <p className="mt-3 text-base leading-relaxed text-kelabu-600 sm:text-lg">
          {k.cariPerenggan}
        </p>

        <div className="mt-6 border border-kelabu-200 border-t-4 border-t-jalur-kuning bg-putih p-5 shadow-[6px_6px_0_0_#E5E7EB]">
          <label
            htmlFor="cari-poskod"
            className="block text-sm font-semibold uppercase tracking-wide text-jalur-biru"
          >
            {k.labelPoskod}
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="cari-poskod"
              type="text"
              inputMode="numeric"
              maxLength={5}
              value={poskodInput}
              placeholder={k.placeholderPoskod}
              aria-label={k.ariaPoskod}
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
              {k.butangCari}
            </button>
          </div>
          {ralatPoskod && (
            <p className="mt-2 text-sm text-jalur-merah">{ralatPoskod}</p>
          )}
          <p className="mt-2 text-sm text-kelabu-600">{k.pilihPeta}</p>

          {muatPoskodGagal && (
            <p className="mt-4 text-sm text-jalur-merah">
              {k.ralatMuatPoskod}
            </p>
          )}

          {hasilPoskod && hasilPoskod.data && (
            <div className="mt-4 border-t border-kelabu-200 pt-4">
              <p className="text-base font-bold text-jalur-biru">
                {hasilPoskod.poskod} · {hasilPoskod.data[0]},{" "}
                {paparNegeri(hasilPoskod.data[1], lang)}
              </p>
              <p className="mt-3 text-sm text-kelabu-600">
                {k.kemungkinanKerusi}
              </p>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {hasilPoskod.data[2].map((kod, i) => {
                  const kerusi = kerusiDewanRakyat.find(
                    (p) => p.kod === kod,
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
                          {k.palingMungkin}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {poskodData && (
                <>
                  <p className="mt-4 text-sm text-kelabu-600">
                    {enJikaAda(lang, poskodData.nota_en, poskodData.nota)}{" "}
                    <a
                      href={MYSPR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
                    >
                      {k.sahkanMyspr}
                    </a>
                    .
                  </p>
                  <p className="mt-1 text-sm text-kelabu-600">
                    {k.sumber}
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
                {k.poskodTiada1}
                {hasilPoskod.poskod}
                {k.poskodTiada2}
                <a
                  href={MYSPR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
                >
                  {k.semakMyspr}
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
              <p className="text-lg font-bold text-jalur-biru">
                {paparNegeri(negeri, lang)}
              </p>
              <p className="text-sm text-kelabu-600">
                {t("kerusiParlimenNegeri", jumlahKerusiParlimen, catatanKerusi)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => tatal(gridNegeriRef.current)}
              className="shrink-0 border border-jalur-biru bg-putih px-4 py-2 text-sm font-semibold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-kelabu-50"
            >
              {k.butangLihatKerusi}
            </button>
          </div>
        )}

        <div className="mt-6">
          <label
            htmlFor="pilih-negeri"
            className="block text-sm font-semibold uppercase tracking-wide text-jalur-biru"
          >
            {k.labelSenarai}
          </label>
          <select
            id="pilih-negeri"
            value={negeri}
            onChange={(e) => onChangeNegeri(e.target.value)}
            className="mt-2 w-full appearance-none border border-kelabu-200 bg-putih px-4 py-4 text-base text-jalur-biru transition-colors focus:border-jalur-biru focus:outline-none sm:text-lg"
          >
            <option value="" disabled>
              {k.negeriPlaceholder}
            </option>
            {negeriList.map((n) => (
              <option key={n} value={n}>
                {paparNegeri(n, lang)}
              </option>
            ))}
          </select>
        </div>

        {negeri !== "" && (
          <div ref={gridNegeriRef} className="mt-6 scroll-mt-24">
            <p className="text-sm text-kelabu-600">{k.notaLiputan}</p>

            <h3 className="mt-6 flex flex-wrap items-center gap-3 text-xl font-bold text-jalur-biru sm:text-2xl">
              <Bendera negeri={negeri} kecil />
              <span>
                {k.tajukKerusi1}
                {paparNegeri(negeri, lang)}{" "}
                <span className="text-jalur-merah">
                  {t("kiraKerusi", kerusiWakil.length)}
                </span>
              </span>
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {kerusiWakil.map((kerusi) => {
                const mp =
                  kerusiDewanRakyat.find((p) => p.kod === kerusi.kod)
                    ?.ahliParlimen ?? null;
                return (
                  <button
                    key={kerusi.kod}
                    type="button"
                    onClick={() => pilihKerusi(kerusi.kod)}
                    className={`flex items-start justify-between gap-3 p-4 text-left transition-colors ${
                      kerusiKod === kerusi.kod
                        ? "border border-jalur-biru bg-kelabu-50"
                        : "border border-kelabu-200 bg-putih hover:bg-kelabu-50"
                    }`}
                  >
                    <span>
                      <span className="block text-sm font-semibold text-kelabu-600">
                        {kerusi.kod}
                      </span>
                      <span className="mt-1 block text-base font-semibold text-jalur-biru">
                        {kerusi.nama}
                      </span>
                      <span className="mt-1 block text-base text-kelabu-600">
                        {mp ?? k.kerusiKosongBuatMasaIni}
                      </span>
                    </span>
                    {kerusi.kod === "P.102" && (
                      <span className="shrink-0 bg-jalur-biru px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-putih">
                        {k.perintis}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-kelabu-600">
              {k.sumberSenaraiMp}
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
              {k.tajukDun1}
              {kerusiDipilih.kod} {kerusiDipilih.nama}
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
                  {k.labelKawasan}
                </label>
                <select
                  id="pilih-kawasan"
                  ref={kawasanSelectRef}
                  value={pilihan}
                  onChange={(e) => onChangeKawasan(e.target.value)}
                  className="mt-2 w-full appearance-none border border-kelabu-200 bg-putih px-4 py-4 text-base text-jalur-biru transition-colors focus:border-jalur-biru focus:outline-none sm:text-lg"
                >
                  <option value="" disabled>
                    {k.kawasanPlaceholder}
                  </option>
                  {daerahSorted.map((d) => (
                    <option key={d.kod} value={d.kod}>
                      {d.nama}
                    </option>
                  ))}
                  <option value={TIADA_DALAM_SENARAI}>
                    {k.kawasanTiada}
                  </option>
                </select>
                <p className="mt-2 text-sm text-kelabu-600">
                  {k.sumberKawasan}
                </p>
              </div>
            )}

            <p className="mt-4 text-sm text-kelabu-600">{k.takPastiMyspr}</p>
            <a
              href="https://mysprsemak.spr.gov.my"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block bg-jalur-biru px-6 py-3 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
            >
              {k.butangSemakMyspr}
            </a>
          </div>
        )}

        {pilihan === TIADA_DALAM_SENARAI && (
          <div className="mt-6 border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
            <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
              {k.kawasanLuar}
            </p>
            <a
              href="https://mysprsemak.spr.gov.my"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block bg-jalur-biru px-6 py-3 text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
            >
              {k.sahkanMyspr}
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
          {k.wakilTajuk1}
          <span className="text-jalur-merah">{k.wakilTajuk2}</span>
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
                    {k.mpAnda}
                    {kerusiDipilih.kod} {kerusiDipilih.nama}
                  </h3>
                  <p className="mt-3 text-lg font-semibold text-jalur-biru">
                    {mpDipilih ?? k.kerusiKosongBuatMasaIni}
                  </p>
                </div>
                <div
                  className={`border border-kelabu-200 bg-putih p-6 sm:p-8${kilatKelas}`}
                >
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-jalur-merah">
                    {k.adunAnda}
                    {dunDipilih.kod} {dunDipilih.nama}
                  </h3>
                  <p className="mt-3 text-lg font-semibold text-jalur-biru">
                    {dunDipilih.adun ?? k.kerusiKosong}
                  </p>
                  <p className="mt-1 text-sm text-kelabu-600">
                    {dunDipilih.adun === null
                      ? enJikaAda(lang, dunDipilih.catatan_en, dunDipilih.catatan)
                      : negeriWakil
                        ? barisPartiDun(negeriWakil, dunDipilih, lang, t)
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
                    {k.mpAnda}
                    {kerusiDipilih.kod} {kerusiDipilih.nama}
                  </h3>
                  <p className="mt-3 text-lg font-semibold text-jalur-biru">
                    {mpDipilih ?? k.kerusiKosongBuatMasaIni}
                  </p>
                </div>
                <div className="mt-6 border-l-4 border-l-jalur-kuning bg-kelabu-50 p-5">
                  <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                    {notaNegeri ?? notaWp}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-4 space-y-1 text-sm text-kelabu-600">
              <p>{enJikaAda(lang, wakilRakyat.setakat_en, wakilRakyat.setakat)}.</p>
              {notaNegeri && <p>{notaNegeri}</p>}
              <p>
                {k.sumber}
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
            <span className="text-jalur-merah">{k.dalamAngka}</span>
          </h2>
          <div className="mt-6 overflow-x-auto border border-kelabu-200 bg-putih">
            <table className="w-full min-w-[540px] text-left">
              <thead>
                <tr className="border-b border-kelabu-200">
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    {k.perkara}
                  </th>
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    {k.nilai}
                  </th>
                  <th className="px-5 py-4 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    {k.sumberTajuk}
                  </th>
                </tr>
              </thead>
              <tbody>
                {angkaRows(negeri, negeriWakil, kerusiDipilih, k).map(
                  (row, i) => (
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
                  ),
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-kelabu-600">
            {enJikaAda(lang, angkaKerusi.nota_en, angkaKerusi.nota)}
          </p>
          <p className="mt-1 text-sm text-kelabu-600">
            {k.sumber}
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
          {k.butangSeterusnya}
        </Link>
      </section>
    </div>
  );
}
