"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { toPng } from "html-to-image";
import IlustrasiPelajar from "@/components/IlustrasiPelajar";
import { useKamus, usePilihan, useTemplat } from "@/i18n/T";
import { useBahasa } from "@/i18n/useBahasa";
import type { Bahasa } from "@/i18n/kamus";

type Kuiz = "awal" | "akhir";

// Teks soalan, pilihan dan penjelasan diambil dari kamus "kuiz" dengan kunci
// "soalan{id}", "soalan{id}Pilihan" dan "soalan{id}Penjelasan". Struktur di
// bawah hanya menyimpan indeks, jadi jawapan dan skor tidak bergantung pada
// bahasa; menukar bahasa semasa atau selepas kuiz mengekalkan kemajuan.
type Soalan = {
  id: number;
  bilPilihan: number;
  jawapan: number;
};

const SOALAN: Soalan[] = [
  { id: 1, bilPilihan: 4, jawapan: 1 },
  { id: 2, bilPilihan: 4, jawapan: 1 },
  { id: 3, bilPilihan: 4, jawapan: 2 },
  { id: 4, bilPilihan: 4, jawapan: 0 },
  { id: 5, bilPilihan: 4, jawapan: 2 },
  { id: 6, bilPilihan: 4, jawapan: 1 },
  { id: 7, bilPilihan: 4, jawapan: 1 },
  { id: 8, bilPilihan: 4, jawapan: 2 },
  { id: 9, bilPilihan: 4, jawapan: 2 },
];

const JUMLAH_SOALAN = SOALAN.length;
const PENANDA_REFLEKSI = JUMLAH_SOALAN; // sentinel urutan untuk skrin refleksi
const STORAGE_KEY = "kerusi-kuiz";
const MAX_REFLEKSI = 280;

type Simpanan = {
  awal: { skor: number; tarikh: string } | null;
  akhir: { skor: number; tarikh: string; refleksi: string } | null;
};

type Skrin = "mula" | "soalan" | "refleksi" | "keputusan";

function shuffle<T>(arr: T[]): T[] {
  const salinan = [...arr];
  for (let i = salinan.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [salinan[i], salinan[j]] = [salinan[j], salinan[i]];
  }
  return salinan;
}

function bacaSimpanan(): Simpanan | null {
  try {
    const mentah = window.localStorage.getItem(STORAGE_KEY);
    if (!mentah) return null;
    const data = JSON.parse(mentah);
    if (data && typeof data === "object" && ("awal" in data || "akhir" in data)) {
      return data as Simpanan;
    }
    return null;
  } catch {
    return null;
  }
}

// False semasa render pelayan dan hidrasi, benar selepas itu. Elakkan
// ketidakpadanan hidrasi tanpa perlu set state dalam useEffect.
function useSediaDiKlien() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

const BULAN_BM = [
  "Januari",
  "Februari",
  "Mac",
  "April",
  "Mei",
  "Jun",
  "Julai",
  "Ogos",
  "September",
  "Oktober",
  "November",
  "Disember",
];
const BULAN_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatTarikh(iso: string, lang: Bahasa): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const bulan =
    lang === "en" ? BULAN_EN[d.getMonth()] : BULAN_BM[d.getMonth()];
  return `${d.getDate()} ${bulan} ${d.getFullYear()}`;
}

function mesejSkor(skor: number, k: Record<string, string>): string {
  if (skor <= 3) return k.mesejSkor1;
  if (skor <= 6) return k.mesejSkor2;
  return k.mesejSkor3;
}

function BarKemajuan({ nilai }: { nilai: number }) {
  const k = useKamus("kuiz");
  return (
    <div
      className="h-3 w-full bg-kelabu-200"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={nilai}
      aria-label={k.labelKemajuan}
    >
      <div
        className="h-full bg-jalur-biru transition-all duration-300"
        style={{ width: `${nilai}%` }}
      />
    </div>
  );
}

function BarSkor({
  label,
  skor,
  warna,
}: {
  label: string;
  skor: number;
  warna: "biru" | "kuning";
}) {
  const t = useTemplat();
  const peratus = Math.round((skor / JUMLAH_SOALAN) * 100);
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-bold uppercase tracking-widest text-jalur-biru">
          {label}
        </span>
        <span className="text-base font-bold text-jalur-biru">
          {skor}/{JUMLAH_SOALAN}
        </span>
      </div>
      <div className="mt-1 h-4 w-full bg-kelabu-200">
        <div
          className={`h-full ${
            warna === "biru" ? "bg-jalur-biru" : "bg-jalur-kuning"
          }`}
          style={{ width: `${peratus}%` }}
          role="img"
          aria-label={t("barSkorAria", label, skor, JUMLAH_SOALAN)}
        />
      </div>
    </div>
  );
}

function LabelChip({
  teks,
  latar,
}: {
  teks: string;
  latar: "biru" | "merah";
}) {
  const gaya =
    latar === "biru"
      ? "bg-jalur-biru text-putih"
      : "bg-jalur-merah text-putih";
  return (
    <span
      className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${gaya}`}
    >
      {teks}
    </span>
  );
}

export default function KuizKesediaan() {
  const k = useKamus("kuiz");
  const pilihan = usePilihan("kuiz");
  const t = useTemplat();
  const { lang: bahasa } = useBahasa();
  const sediaDiKlien = useSediaDiKlien();
  // Muat simpanan hanya di pelayar; semasa hidrasi skrin "Memuatkan"
  // masih dipaparkan supaya tiada ketidakpadanan dengan HTML pelayan.
  const [simpanan, setSimpanan] = useState<Simpanan | null>(() =>
    typeof window !== "undefined" ? bacaSimpanan() : null,
  );
  const [kuiz, setKuiz] = useState<Kuiz>("awal");
  const [skrin, setSkrin] = useState<Skrin>("mula");
  const [indeks, setIndeks] = useState(0);
  const [skor, setSkor] = useState(0);
  const [jawapanDipilih, setJawapanDipilih] = useState<number | null>(null);
  const [urutan, setUrutan] = useState<number[]>([]);
  const [refleksi, setRefleksi] = useState("");
  const penandaRefleksi = useRef<HTMLDivElement>(null);
  const bekasRef = useRef<HTMLDivElement>(null);
  const kadRef = useRef<HTMLDivElement>(null);
  const skrinPertama = useRef(true);
  // Ralat jana gambar: mesej kecil sahaja, tidak mengganggu aliran.
  const [ralatGambar, setRalatGambar] = useState("");
  const [menjanaGambar, setMenjanaGambar] = useState(false);

  const muat = !sediaDiKlien;

  // Simpan hanya selepas hidrasi selesai, supaya tidak memadam
  // data sedia ada sebelum sempat dibaca.
  useEffect(() => {
    if (!muat && simpanan) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(simpanan));
    }
  }, [simpanan, muat]);

  useEffect(() => {
    if (skrin === "refleksi") {
      penandaRefleksi.current?.focus();
    }
  }, [skrin]);

  // Gulir bekas kuiz ke pandangan setiap kali skrin atau soalan berubah,
  // melainkan semasa muatan pertama (pengguna masih berada di situ).
  useEffect(() => {
    if (skrinPertama.current) {
      skrinPertama.current = false;
      return;
    }
    bekasRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [skrin, indeks]);

  const soalanSkrin = useMemo(
    () =>
      urutan.length > 0 && urutan[indeks] !== undefined
        ? SOALAN[urutan[indeks]]
        : null,
    [urutan, indeks],
  );

  const soalanTeks = soalanSkrin ? k[`soalan${soalanSkrin.id}`] : "";
  const pilihanTeks = soalanSkrin
    ? pilihan(`soalan${soalanSkrin.id}Pilihan`)
    : [];
  const penjelasanTeks = soalanSkrin ? k[`soalan${soalanSkrin.id}Penjelasan`] : "";

  // Goncang susunan pilihan bagi soalan semasa; hanya indeks asal disimpan
  // supaya susunan tidak berubah semasa menukar bahasa.
  const pilihanSusun = useMemo(() => {
    if (!soalanSkrin) return [];
    return shuffle(
      Array.from({ length: soalanSkrin.bilPilihan }, (_, i) => i),
    );
  }, [soalanSkrin]);

  function mulakan(kz: Kuiz) {
    setKuiz(kz);
    setUrutan(
      shuffle(SOALAN.map((_, i) => i)).concat(
        kz === "akhir" ? [PENANDA_REFLEKSI] : [],
      ),
    );
    setIndeks(0);
    setSkor(0);
    setJawapanDipilih(null);
    setRefleksi("");
    setSkrin("soalan");
  }

  function jawab(i: number) {
    if (jawapanDipilih !== null) return;
    setJawapanDipilih(i);
    if (urutan[indeks] !== undefined && i === SOALAN[urutan[indeks]].jawapan) {
      setSkor((s) => s + 1);
    }
  }

  function seterusnya() {
    const berikut = indeks + 1;
    if (urutan[berikut] === PENANDA_REFLEKSI) {
      setSkrin("refleksi");
      return;
    }
    if (berikut >= urutan.length) {
      tamatkan(refleksi);
      return;
    }
    setIndeks(berikut);
    setJawapanDipilih(null);
  }

  function tamatkan(refleksiAkhir?: string) {
    const tarikh = new Date().toISOString();
    if (kuiz === "awal") {
      setSimpanan((s) => ({
        awal: { skor, tarikh },
        akhir: s?.akhir ?? null,
      }));
    } else {
      setSimpanan((s) => ({
        awal: s?.awal ?? null,
        akhir: { skor, tarikh, refleksi: refleksiAkhir ?? "" },
      }));
    }
    setSkrin("keputusan");
  }

  function ulangDariAwal() {
    window.localStorage.removeItem(STORAGE_KEY);
    setSimpanan(null);
    setKuiz("awal");
    setIndeks(0);
    setSkor(0);
    setJawapanDipilih(null);
    setRefleksi("");
    setUrutan([]);
    setSkrin("mula");
  }

  // Jana PNG kad dalam bahasa semasa. Kad hanya memaparkan kandungan sedia
  // ada (skor, tarikh, pautan laman); tiada nama atau data peribadi.
  async function janaGambar(): Promise<Blob | null> {
    if (!kadRef.current) return null;
    try {
      const dataUrl = await toPng(kadRef.current, {
        pixelRatio: 2,
        backgroundColor: "#ffffff",
      });
      const blob = await (await fetch(dataUrl)).blob();
      return blob;
    } catch {
      return null;
    }
  }

  async function simpanGambar() {
    if (menjanaGambar) return;
    setMenjanaGambar(true);
    setRalatGambar("");
    try {
      const blob = await janaGambar();
      if (!blob) {
        setRalatGambar(k.ralatGambar);
        return;
      }
      const url = URL.createObjectURL(blob);
      const pautan = document.createElement("a");
      pautan.href = url;
      pautan.download = "kad-kesediaan-pengundi.png";
      pautan.click();
      URL.revokeObjectURL(url);
    } finally {
      setMenjanaGambar(false);
    }
  }

  async function kongsiKad() {
    if (menjanaGambar) return;
    setMenjanaGambar(true);
    setRalatGambar("");
    try {
      const blob = await janaGambar();
      if (!blob) {
        setRalatGambar(k.ralatGambar);
        return;
      }
      const fail = new File([blob], "kad-kesediaan-pengundi.png", {
        type: "image/png",
      });
      if (navigator.canShare?.({ files: [fail] })) {
        await navigator.share({
          files: [fail],
          text: k.teksKongsi,
        });
        return;
      }
      // Sandaran: WhatsApp Web dengan teks kongsi sahaja.
      window.open(
        `https://wa.me/?text=${encodeURIComponent(k.teksKongsi)}`,
        "_blank",
        "noopener,noreferrer",
      );
    } catch {
      // navigator.share boleh dibatalkan oleh pengguna; itu bukan ralat.
      setRalatGambar("");
    } finally {
      setMenjanaGambar(false);
    }
  }

  if (muat) {
    return (
      <div
        className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6"
        aria-busy="true"
      >
        <p className="text-base text-kelabu-600">{k.muatkan}</p>
      </div>
    );
  }

  /* ---------- Skrin: Mula ---------- */
  if (skrin === "mula") {
    return (
      <div
        ref={bekasRef}
        className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:py-16"
      >
        <div className="lg:flex lg:items-center lg:gap-10">
          <div className="mx-auto mb-8 w-full max-w-[360px] lg:mb-0 lg:order-2 lg:shrink-0">
            <IlustrasiPelajar />
          </div>
          <div className="max-w-2xl border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-jalur-biru">
            {k.introTajuk1}
            <span className="text-jalur-merah">{k.introTajuk2}</span>
          </h2>
          <ol className="mt-6 space-y-4">
            <li className="flex gap-4">
              <span className="w-8 shrink-0 text-left text-2xl font-bold text-jalur-merah">
                1
              </span>
              <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                <strong className="text-jalur-biru">{k.introLangkah1Label}</strong>
                {k.introLangkah1Teks}
              </p>
            </li>
            <li className="flex gap-4">
              <span className="w-8 shrink-0 text-left text-2xl font-bold text-jalur-merah">
                2
              </span>
              <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                <strong className="text-jalur-biru">{k.introLangkah2Label}</strong>
                {k.introLangkah2Teks}
              </p>
            </li>
            <li className="flex gap-4">
              <span className="w-8 shrink-0 text-left text-2xl font-bold text-jalur-merah">
                3
              </span>
              <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                <strong className="text-jalur-biru">{k.introLangkah3Label}</strong>
                {k.introLangkah3Teks}
              </p>
            </li>
          </ol>

          {simpanan?.awal ? (
            <div className="mt-8 border-l-4 border-l-jalur-kuning bg-kelabu-50 p-5">
              <p className="text-base text-kelabu-600">
                {k.skorAwal}
                <strong className="text-jalur-biru">
                  {simpanan.awal.skor}/{JUMLAH_SOALAN}
                </strong>{" "}
                ({formatTarikh(simpanan.awal.tarikh, bahasa)})
              </p>
              <button
                type="button"
                onClick={() => mulakan("akhir")}
                className="mt-4 w-full bg-jalur-biru px-7 py-4 text-sm font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] sm:w-auto"
              >
                {k.mulaAkhir}
              </button>
              <button
                type="button"
                onClick={() => mulakan("awal")}
                className="mt-3 w-full border border-jalur-biru px-7 py-4 text-sm font-semibold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-kelabu-50 sm:ml-4 sm:mt-0 sm:w-auto"
              >
                {k.ulangAwal}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => mulakan("awal")}
              className="mt-8 w-full bg-jalur-biru px-7 py-4 text-base font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] sm:w-auto"
            >
              {k.mulaAwal}
            </button>
          )}

          <p className="mt-6 text-sm leading-relaxed text-kelabu-600">
            {k.notaPrivasi}
          </p>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Skrin: Refleksi (Kuiz Akhir sahaja) ---------- */
  if (skrin === "refleksi") {
    return (
      <div
        ref={bekasRef}
        className="mx-auto w-full max-w-2xl scroll-mt-24 px-4 py-12 sm:px-6 lg:py-16"
      >
        <div className="border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
          <BarKemajuan nilai={100} />
          <div ref={penandaRefleksi} tabIndex={-1} className="mt-6 outline-none">
            <h2 className="text-xl font-bold text-jalur-biru sm:text-2xl">
              {k.refleksiTajuk}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
              {k.refleksiTeks}
            </p>
            <label
              htmlFor="refleksi"
              className="mt-6 block text-sm font-semibold text-jalur-biru"
            >
              {k.refleksiLabel}
            </label>
            <textarea
              id="refleksi"
              value={refleksi}
              maxLength={MAX_REFLEKSI}
              rows={5}
              onChange={(e) => setRefleksi(e.target.value)}
              className="mt-3 w-full border border-kelabu-200 bg-putih p-4 text-base text-jalur-biru placeholder:text-kelabu-600 focus:border-jalur-biru focus:outline-none sm:text-lg"
              placeholder={k.refleksiPlaceholder}
              aria-describedby="refleksi-bilang"
            />
            <p
              id="refleksi-bilang"
              className="mt-2 text-right text-sm text-kelabu-600"
            >
              {refleksi.length}/{MAX_REFLEKSI}
            </p>
          </div>
          <button
            type="button"
            onClick={() => tamatkan(refleksi)}
            className="mt-6 w-full bg-jalur-biru px-7 py-4 text-sm font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] sm:w-auto"
          >
            {k.butangKeputusan}
          </button>
        </div>
      </div>
    );
  }

  /* ---------- Skrin: Soalan ---------- */
  if (skrin === "soalan" && soalanSkrin) {
    const betul =
      jawapanDipilih !== null && jawapanDipilih === soalanSkrin.jawapan;
    const nilaiKemajuan = Math.round(
      ((jawapanDipilih !== null ? indeks + 1 : indeks) / JUMLAH_SOALAN) * 100,
    );

    return (
      <div
        ref={bekasRef}
        className="mx-auto w-full max-w-2xl scroll-mt-24 px-4 py-12 sm:px-6 lg:py-16"
      >
        <div className="border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold uppercase tracking-widest text-jalur-merah">
              {kuiz === "awal" ? k.labelKuizAwal : k.labelKuizAkhir}
            </span>
            <span className="text-sm font-semibold text-kelabu-600">
              {t("soalanKemajuan", indeks + 1, JUMLAH_SOALAN)}
            </span>
          </div>
          <div className="mt-4">
            <BarKemajuan nilai={nilaiKemajuan} />
          </div>

          <h2
            key={soalanSkrin.id}
            className="mt-6 text-lg font-bold leading-snug text-jalur-biru sm:text-xl"
          >
            {soalanTeks}
          </h2>

          <div
            className="mt-6 space-y-3"
            role="group"
            aria-label={k.labelPilihan}
          >
            {pilihanSusun.map((asal) => {
              const dipilih = jawapanDipilih === asal;
              const jawapanBetul = asal === soalanSkrin.jawapan;
              let gaya =
                "border border-kelabu-200 bg-putih p-4 text-left text-base font-semibold text-jalur-biru transition-colors hover:border-jalur-biru hover:bg-kelabu-50";
              if (jawapanDipilih !== null) {
                if (jawapanBetul) {
                  gaya =
                    "border-2 border-jalur-biru bg-putih p-4 text-left text-base font-bold text-jalur-biru";
                } else if (dipilih) {
                  gaya =
                    "border-2 border-jalur-merah bg-putih p-4 text-left text-base font-bold text-jalur-merah";
                } else {
                  gaya =
                    "border border-kelabu-200 bg-putih p-4 text-left text-base font-semibold text-kelabu-600 opacity-60";
                }
              }
              return (
                <button
                  key={asal}
                  type="button"
                  onClick={() => jawab(asal)}
                  disabled={jawapanDipilih !== null}
                  aria-pressed={dipilih}
                  className={`block min-h-14 w-full ${gaya}`}
                >
                  {pilihanTeks[asal]}
                </button>
              );
            })}
          </div>

          <div aria-live="polite">
            {jawapanDipilih !== null && (
              <div className="mt-6">
                <p
                  className={`text-sm font-bold ${
                    betul ? "text-jalur-biru" : "text-jalur-merah"
                  }`}
                >
                  {betul
                    ? k.betul
                    : `${k.salah}${pilihanTeks[soalanSkrin.jawapan]}`}
                </p>
                <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                  {penjelasanTeks}
                </p>
                <button
                  type="button"
                  onClick={seterusnya}
                  className="mt-5 w-full bg-jalur-biru px-7 py-4 text-sm font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] sm:w-auto"
                >
                  {indeks === JUMLAH_SOALAN - 1 && kuiz === "akhir"
                    ? k.butangRefleksi
                    : k.butangSeterusnya}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Skrin: Keputusan ---------- */
  if (skrin === "keputusan") {
    if (kuiz === "awal") {
      return (
        <div
          ref={bekasRef}
          className="mx-auto w-full max-w-2xl scroll-mt-24 px-4 py-12 sm:px-6 lg:py-16"
        >
          <div className="border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-jalur-biru">
              {k.awalSelesai}
            </h2>
            <p className="mt-4 text-4xl font-bold text-jalur-biru">
              {skor}
              <span className="text-2xl text-kelabu-600">
                /{JUMLAH_SOALAN}
              </span>
            </p>
            <p className="mt-4 text-base leading-relaxed text-kelabu-600 sm:text-lg">
              {mesejSkor(skor, k)}
            </p>

            <h3 className="mt-8 text-sm font-bold uppercase tracking-widest text-jalur-merah">
              {k.awalTerokaiTajuk}
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/kerusi-saya"
                  className="block border border-kelabu-200 bg-putih p-4 text-base font-semibold text-jalur-biru transition-colors hover:border-jalur-biru hover:bg-kelabu-50"
                >
                  {k.awalPautanKerusi}
                </Link>
              </li>
              <li>
                <Link
                  href="/belajar"
                  className="block border border-kelabu-200 bg-putih p-4 text-base font-semibold text-jalur-biru transition-colors hover:border-jalur-biru hover:bg-kelabu-50"
                >
                  {k.awalPautanBelajar}
                </Link>
              </li>
              <li>
                <Link
                  href="/cara-mengundi"
                  className="block border border-kelabu-200 bg-putih p-4 text-base font-semibold text-jalur-biru transition-colors hover:border-jalur-biru hover:bg-kelabu-50"
                >
                  {k.awalPautanMengundi}
                </Link>
              </li>
              <li>
                <Link
                  href="/semak-dakwaan"
                  className="block border border-kelabu-200 bg-putih p-4 text-base font-semibold text-jalur-biru transition-colors hover:border-jalur-biru hover:bg-kelabu-50"
                >
                  {k.awalPautanSemak}
                </Link>
              </li>
            </ul>

            <div className="mt-8 border-l-4 border-l-jalur-kuning bg-kelabu-50 p-5">
              <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                {k.awalCta1}
                <strong className="text-jalur-biru">{k.labelKuizAkhir}</strong>
                {k.awalCta2}
              </p>
              <button
                type="button"
                onClick={() => mulakan("akhir")}
                className="mt-4 w-full bg-jalur-biru px-7 py-4 text-sm font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] sm:w-auto"
              >
                {k.mulaAkhir}
              </button>
            </div>
          </div>
        </div>
      );
    }

    const beza =
      (simpanan?.akhir?.skor ?? skor) - (simpanan?.awal?.skor ?? 0);
    const bezaTeks = beza > 0 ? `+${beza}` : `${beza}`;

    return (
      <div
        ref={bekasRef}
        className="mx-auto w-full max-w-2xl scroll-mt-24 px-4 py-12 sm:px-6 lg:py-16"
      >
        <div ref={kadRef} className="border border-kelabu-200 bg-putih">
          {/* Jalur pengepala kad */}
          <div className="flex h-2.5 w-full" aria-hidden>
            <div className="w-[50%] bg-jalur-biru" />
            <div className="w-[25%] bg-jalur-kuning" />
            <div className="w-[25%] bg-jalur-merah" />
          </div>
          <div className="p-6">
            <h2 className="text-center text-lg font-bold uppercase tracking-widest text-jalur-biru">
              {k.kadTajuk}
            </h2>
            <p className="mt-1 text-center text-sm font-semibold uppercase tracking-widest text-kelabu-600">
              {k.kadSubtajuk}
            </p>

            <div className="mt-6 space-y-4">
              {simpanan?.awal && (
                <BarSkor
                  label={k.labelSebelum}
                  skor={simpanan.awal.skor}
                  warna="biru"
                />
              )}
              {simpanan?.akhir && (
                <BarSkor
                  label={k.labelSelepas}
                  skor={simpanan.akhir.skor}
                  warna="kuning"
                />
              )}
              <div className="flex items-center justify-center gap-3 pt-2">
                <LabelChip
                  teks={`${k.chipPeningkatan}${bezaTeks}`}
                  latar="merah"
                />
                {simpanan?.akhir && (
                  <LabelChip
                    teks={formatTarikh(simpanan.akhir.tarikh, bahasa)}
                    latar="biru"
                  />
                )}
              </div>
            </div>

            {simpanan?.akhir?.refleksi ? (
              <div className="mt-6 border-t border-kelabu-200 pt-4">
                <p className="text-sm font-bold uppercase tracking-widest text-jalur-merah">
                  {k.refleksiSaya}
                </p>
                <p className="mt-2 text-base leading-relaxed text-jalur-biru sm:text-lg">
                  {simpanan.akhir.refleksi}
                </p>
              </div>
            ) : null}

            <p className="mt-6 border-t border-kelabu-200 pt-4 text-center text-sm font-semibold text-kelabu-600">
              kerusi-ilmu.vercel.app
            </p>
          </div>
        </div>
        <p className="mt-3 text-center text-sm text-kelabu-600">
          {k.kadKongsi}
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={simpanGambar}
            disabled={menjanaGambar}
            className="bg-jalur-biru px-7 py-4 text-sm font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] disabled:cursor-not-allowed disabled:opacity-60 sm:flex-1"
          >
            {k.butangSimpanGambar}
          </button>
          <button
            type="button"
            onClick={kongsiKad}
            disabled={menjanaGambar}
            className="border-2 border-jalur-biru bg-putih px-7 py-4 text-sm font-bold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-kelabu-50 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-1"
          >
            {k.butangKongsi}
          </button>
        </div>
        <div aria-live="polite">
          {ralatGambar && (
            <p className="mt-3 text-sm text-kelabu-600" role="alert">
              {ralatGambar}
            </p>
          )}
        </div>

        <div className="mt-8 border border-kelabu-200 bg-putih p-6">
          <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
            {mesejSkor(simpanan?.akhir?.skor ?? skor, k)}
          </p>
          <button
            type="button"
            onClick={ulangDariAwal}
            className="mt-4 w-full border-2 border-jalur-merah bg-putih px-7 py-4 text-sm font-bold uppercase tracking-wide text-jalur-merah transition-colors hover:bg-jalur-merah hover:text-putih sm:w-auto"
          >
            {k.butangUlang}
          </button>
          <p className="mt-3 text-sm leading-relaxed text-kelabu-600">
            {k.notaPadam}
          </p>
        </div>
      </div>
    );
  }

  return null;
}
