"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import Link from "next/link";

type Kuiz = "awal" | "akhir";

type Soalan = {
  id: number;
  soalan: string;
  pilihan: string[];
  jawapan: number;
  penjelasan: string;
};

const SOALAN: Soalan[] = [
  {
    id: 1,
    soalan: "Apakah yang menentukan kawasan mengundi anda?",
    pilihan: [
      "Alamat sekolah atau asrama",
      "Alamat dalam rekod JPN (MyKad)",
      "Pilihan anda sendiri",
      "Parti yang anda sokong",
    ],
    jawapan: 1,
    penjelasan: "Tempat mengundi ditentukan oleh alamat dalam rekod JPN.",
  },
  {
    id: 2,
    soalan:
      "Pada umur berapa warganegara Malaysia layak didaftar sebagai pemilih?",
    pilihan: ["16 tahun", "18 tahun", "21 tahun", "25 tahun"],
    jawapan: 1,
    penjelasan: "Sejak Undi18, umur layak ialah 18 tahun.",
  },
  {
    id: 3,
    soalan: "Adakah anda perlu memohon sendiri untuk didaftar sebagai pemilih?",
    pilihan: [
      "Ya, di pejabat pos",
      "Ya, melalui parti politik",
      "Tidak, SPR mendaftar secara automatik jika rekod JPN lengkap",
      "Tidak perlu mendaftar langsung untuk mengundi",
    ],
    jawapan: 2,
    penjelasan: "Pendaftaran pemilih kini automatik berdasarkan rekod JPN.",
  },
  {
    id: 4,
    soalan:
      "Di mana anda boleh menyemak status pemilih dan pusat mengundi anda?",
    pilihan: [
      "MySPR Semak",
      "Media sosial calon",
      "Kumpulan WhatsApp",
      "Laman web parti",
    ],
    jawapan: 0,
    penjelasan: "MySPR Semak ialah saluran rasmi SPR.",
  },
  {
    id: 5,
    soalan: "Dalam PRU16 di P102 Bangi, kertas undi anda memilih siapa?",
    pilihan: [
      "Perdana Menteri secara terus",
      "Menteri Besar Selangor",
      "Ahli Parlimen P102 Bangi",
      "Semua ADUN Selangor",
    ],
    jawapan: 2,
    penjelasan:
      "PRU memilih Ahli Parlimen; Perdana Menteri dilantik berdasarkan sokongan majoriti Ahli Parlimen.",
  },
  {
    id: 6,
    soalan: "Bagaimanakah seorang calon memenangi kerusi Parlimen?",
    pilihan: [
      "Mesti dapat lebih 50% undi",
      "Mendapat undi paling banyak di kawasan itu",
      "Dipilih oleh partinya selepas mengundi",
      "Mendapat undi paling banyak di seluruh negeri",
    ],
    jawapan: 1,
    penjelasan: "Malaysia guna sistem undi terbanyak (first-past-the-post).",
  },
  {
    id: 7,
    soalan: "Berapa kerusi Dewan Rakyat diperlukan untuk membentuk kerajaan?",
    pilihan: ["100", "112", "148", "222"],
    jawapan: 1,
    penjelasan: "Dewan Rakyat ada 222 kerusi; majoriti mudah ialah 112.",
  },
  {
    id: 8,
    soalan:
      'Anda terima klip tular tanpa tarikh yang mendakwa seorang calon "menipu rakyat". Apakah langkah pertama terbaik?',
    pilihan: [
      "Kongsi segera supaya orang lain tahu",
      "Percaya kerana ramai sudah kongsi",
      "Cari sumber asal, tarikh dan konteks sebelum percaya",
      "Abaikan semua berita politik",
    ],
    jawapan: 2,
    penjelasan:
      "Semak sumber asal, tarikh dan konteks; boleh rujuk Sebenarnya.my atau MyCheck Malaysia.",
  },
  {
    id: 9,
    soalan:
      '"Saya akan bina tiga sekolah baharu jika menang." Kenyataan ini ialah:',
    pilihan: [
      "Fakta yang telah berlaku",
      "Rekod kerja yang terdokumen",
      "Janji kempen yang belum tentu berlaku",
      "Keputusan rasmi SPR",
    ],
    jawapan: 2,
    penjelasan:
      "Bezakan janji (belum berlaku) daripada rekod kerja yang boleh disemak.",
  },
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

function formatTarikh(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("ms-MY", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function mesejSkor(skor: number): string {
  if (skor <= 3)
    return "Asas yang baik untuk mula. Terokai Kerusi ILMU dan cuba lagi kemudian.";
  if (skor <= 6)
    return "Anda sudah memahami asasnya. Terokai halaman lain untuk mengukuhkan lagi.";
  return "Hebat! Anda sudah hampir bersedia untuk menjadi pengundi baharu.";
}

function BarKemajuan({ nilai }: { nilai: number }) {
  return (
    <div
      className="h-3 w-full bg-kelabu-200"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={nilai}
      aria-label="Kemajuan kuiz"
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
          aria-label={`${label}: ${skor} daripada ${JUMLAH_SOALAN}`}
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
  const skrinPertama = useRef(true);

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

  // Goncang susunan pilihan bagi soalan semasa.
  const pilihanSusun = useMemo(() => {
    if (!soalanSkrin) return [];
    return shuffle(
      soalanSkrin.pilihan.map((teks, asal) => ({ teks, asal })),
    );
  }, [soalanSkrin]);

  function mulakan(k: Kuiz) {
    setKuiz(k);
    setUrutan(
      shuffle(SOALAN.map((_, i) => i)).concat(
        k === "akhir" ? [PENANDA_REFLEKSI] : [],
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

  if (muat) {
    return (
      <div
        className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6"
        aria-busy="true"
      >
        <p className="text-base text-kelabu-600">Memuatkan kuiz…</p>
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
        <div className="lg:flex lg:items-start lg:gap-10">
          <Image
            src="/pelajar.svg"
            alt="Ilustrasi tiga pelajar sekolah menengah Malaysia (Melayu, Cina, India) belajar tentang mengundi"
            width={180}
            height={150}
            className="mx-auto mb-8 block h-auto w-[180px] lg:mb-0 lg:order-2 lg:shrink-0"
          />
          <div className="max-w-2xl border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-jalur-biru">
            Sebelum dan selepas: ukur{" "}
            <span className="text-jalur-merah">kesediaan anda</span>
          </h2>
          <ol className="mt-6 space-y-4">
            <li className="flex gap-4">
              <span className="w-8 shrink-0 text-left text-2xl font-bold text-jalur-merah">
                1
              </span>
              <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                <strong className="text-jalur-biru">Kuiz Awal:</strong> sembilan
                soalan pantas untuk tahu di mana anda berdiri sekarang.
              </p>
            </li>
            <li className="flex gap-4">
              <span className="w-8 shrink-0 text-left text-2xl font-bold text-jalur-merah">
                2
              </span>
              <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                <strong className="text-jalur-biru">Terokai Kerusi ILMU:</strong>{" "}
                baca halaman Kerusi Saya, Belajar, Cara Mengundi dan Semak
                Dakwaan.
              </p>
            </li>
            <li className="flex gap-4">
              <span className="w-8 shrink-0 text-left text-2xl font-bold text-jalur-merah">
                3
              </span>
              <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                <strong className="text-jalur-biru">Kuiz Akhir:</strong> jawab
                semula soalan yang sama dan lihat kad kesediaan anda.
              </p>
            </li>
          </ol>

          {simpanan?.awal ? (
            <div className="mt-8 border-l-4 border-l-jalur-kuning bg-kelabu-50 p-5">
              <p className="text-base text-kelabu-600">
                Skor Kuiz Awal anda:{" "}
                <strong className="text-jalur-biru">
                  {simpanan.awal.skor}/{JUMLAH_SOALAN}
                </strong>{" "}
                ({formatTarikh(simpanan.awal.tarikh)})
              </p>
              <button
                type="button"
                onClick={() => mulakan("akhir")}
                className="mt-4 w-full bg-jalur-biru px-7 py-4 text-sm font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] sm:w-auto"
              >
                Mula Kuiz Akhir
              </button>
              <button
                type="button"
                onClick={() => mulakan("awal")}
                className="mt-3 w-full border border-jalur-biru px-7 py-4 text-sm font-semibold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-kelabu-50 sm:ml-4 sm:mt-0 sm:w-auto"
              >
                Ulang Kuiz Awal
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => mulakan("awal")}
              className="mt-8 w-full bg-jalur-biru px-7 py-4 text-base font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] sm:w-auto"
            >
              Mula Kuiz Awal
            </button>
          )}

          <p className="mt-6 text-sm leading-relaxed text-kelabu-600">
            Kemajuan anda disimpan hanya dalam pelayar ini (localStorage). Tiada
            nama atau data peribadi disimpan atau dihantar ke mana-mana.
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
              Soalan refleksi
            </h2>
            <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
              Tidak dinilai. Jawapan anda akan dipaparkan pada Kad Kesediaan
              Pengundi di akhir.
            </p>
            <label
              htmlFor="refleksi"
              className="mt-6 block text-sm font-semibold text-jalur-biru"
            >
              Isu apa paling penting bagi anda, dan bukti apa yang akan anda
              guna untuk membandingkan calon?
            </label>
            <textarea
              id="refleksi"
              value={refleksi}
              maxLength={MAX_REFLEKSI}
              rows={5}
              onChange={(e) => setRefleksi(e.target.value)}
              className="mt-3 w-full border border-kelabu-200 bg-putih p-4 text-base text-jalur-biru placeholder:text-kelabu-600 focus:border-jalur-biru focus:outline-none sm:text-lg"
              placeholder="Contoh: pendidikan. Saya akan bandingkan rekod kerja dan janji kempen setiap calon…"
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
            Lihat Keputusan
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
              Kuiz {kuiz === "awal" ? "Awal" : "Akhir"}
            </span>
            <span className="text-sm font-semibold text-kelabu-600">
              Soalan {indeks + 1} / {JUMLAH_SOALAN}
            </span>
          </div>
          <div className="mt-4">
            <BarKemajuan nilai={nilaiKemajuan} />
          </div>

          <h2
            key={soalanSkrin.id}
            className="mt-6 text-lg font-bold leading-snug text-jalur-biru sm:text-xl"
          >
            {soalanSkrin.soalan}
          </h2>

          <div
            className="mt-6 space-y-3"
            role="group"
            aria-label="Pilihan jawapan"
          >
            {pilihanSusun.map((p) => {
              const dipilih = jawapanDipilih === p.asal;
              const jawapanBetul = p.asal === soalanSkrin.jawapan;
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
                  key={p.asal}
                  type="button"
                  onClick={() => jawab(p.asal)}
                  disabled={jawapanDipilih !== null}
                  aria-pressed={dipilih}
                  className={`block min-h-14 w-full ${gaya}`}
                >
                  {p.teks}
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
                    ? "BETUL"
                    : `SALAH. Jawapan betul: ${
                        soalanSkrin.pilihan[soalanSkrin.jawapan]
                      }`}
                </p>
                <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                  {soalanSkrin.penjelasan}
                </p>
                <button
                  type="button"
                  onClick={seterusnya}
                  className="mt-5 w-full bg-jalur-biru px-7 py-4 text-sm font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] sm:w-auto"
                >
                  {indeks === JUMLAH_SOALAN - 1 && kuiz === "akhir"
                    ? "Soalan Refleksi"
                    : "Seterusnya"}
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
              Kuiz Awal selesai!
            </h2>
            <p className="mt-4 text-4xl font-bold text-jalur-biru">
              {skor}
              <span className="text-2xl text-kelabu-600">
                /{JUMLAH_SOALAN}
              </span>
            </p>
            <p className="mt-4 text-base leading-relaxed text-kelabu-600 sm:text-lg">
              {mesejSkor(skor)}
            </p>

            <h3 className="mt-8 text-sm font-bold uppercase tracking-widest text-jalur-merah">
              Terokai dulu, kemudian kuiz semula
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/kerusi-saya"
                  className="block border border-kelabu-200 bg-putih p-4 text-base font-semibold text-jalur-biru transition-colors hover:border-jalur-biru hover:bg-kelabu-50"
                >
                  Kerusi Saya: kenali kerusi P102 Bangi dan wakil anda
                </Link>
              </li>
              <li>
                <Link
                  href="/belajar"
                  className="block border border-kelabu-200 bg-putih p-4 text-base font-semibold text-jalur-biru transition-colors hover:border-jalur-biru hover:bg-kelabu-50"
                >
                  Belajar: faham peranan wakil rakyat dan cara menilai calon
                </Link>
              </li>
              <li>
                <Link
                  href="/cara-mengundi"
                  className="block border border-kelabu-200 bg-putih p-4 text-base font-semibold text-jalur-biru transition-colors hover:border-jalur-biru hover:bg-kelabu-50"
                >
                  Cara Mengundi: dari pendaftaran hingga ke peti undi
                </Link>
              </li>
              <li>
                <Link
                  href="/semak-dakwaan"
                  className="block border border-kelabu-200 bg-putih p-4 text-base font-semibold text-jalur-biru transition-colors hover:border-jalur-biru hover:bg-kelabu-50"
                >
                  Semak Dakwaan: fakta, janji atau khabar angin?
                </Link>
              </li>
            </ul>

            <div className="mt-8 border-l-4 border-l-jalur-kuning bg-kelabu-50 p-5">
              <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                Sudah selesai menerokai? Ambil{" "}
                <strong className="text-jalur-biru">Kuiz Akhir</strong> dengan
                soalan yang sama untuk lihat kemajuan anda.
              </p>
              <button
                type="button"
                onClick={() => mulakan("akhir")}
                className="mt-4 w-full bg-jalur-biru px-7 py-4 text-sm font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] sm:w-auto"
              >
                Mula Kuiz Akhir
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
        <div className="border border-kelabu-200 bg-putih">
          {/* Jalur pengepala kad */}
          <div className="flex h-2.5 w-full" aria-hidden>
            <div className="w-[50%] bg-jalur-biru" />
            <div className="w-[25%] bg-jalur-kuning" />
            <div className="w-[25%] bg-jalur-merah" />
          </div>
          <div className="p-6">
            <h2 className="text-center text-lg font-bold uppercase tracking-widest text-jalur-biru">
              Kad Kesediaan Pengundi
            </h2>
            <p className="mt-1 text-center text-sm font-semibold uppercase tracking-widest text-kelabu-600">
              Kerusi ILMU · Kuiz Kesediaan
            </p>

            <div className="mt-6 space-y-4">
              {simpanan?.awal && (
                <BarSkor
                  label="Sebelum"
                  skor={simpanan.awal.skor}
                  warna="biru"
                />
              )}
              {simpanan?.akhir && (
                <BarSkor
                  label="Selepas"
                  skor={simpanan.akhir.skor}
                  warna="kuning"
                />
              )}
              <div className="flex items-center justify-center gap-3 pt-2">
                <LabelChip teks={`Peningkatan ${bezaTeks}`} latar="merah" />
                {simpanan?.akhir && (
                  <LabelChip
                    teks={formatTarikh(simpanan.akhir.tarikh)}
                    latar="biru"
                  />
                )}
              </div>
            </div>

            {simpanan?.akhir?.refleksi ? (
              <div className="mt-6 border-t border-kelabu-200 pt-4">
                <p className="text-sm font-bold uppercase tracking-widest text-jalur-merah">
                  Refleksi saya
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
          Tangkap layar kad ini dan kongsikan kemajuan anda.
        </p>

        <div className="mt-8 border border-kelabu-200 bg-putih p-6">
          <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
            {mesejSkor(simpanan?.akhir?.skor ?? skor)}
          </p>
          <button
            type="button"
            onClick={ulangDariAwal}
            className="mt-4 w-full border-2 border-jalur-merah bg-putih px-7 py-4 text-sm font-bold uppercase tracking-wide text-jalur-merah transition-colors hover:bg-jalur-merah hover:text-putih sm:w-auto"
          >
            Ulang Dari Awal
          </button>
          <p className="mt-3 text-sm leading-relaxed text-kelabu-600">
            Ini memadam skor Kuiz Awal dan Kuiz Akhir anda dari pelayar ini.
          </p>
        </div>
      </div>
    );
  }

  return null;
}
