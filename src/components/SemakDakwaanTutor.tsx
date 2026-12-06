"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ExternalLink } from "lucide-react";

import data from "@/data/contoh-dakwaan.json";
import { useKamus } from "@/i18n/T";
import { useBahasa } from "@/i18n/useBahasa";
import type { Bahasa } from "@/i18n/kamus";

const HAD_AKSARA = 500;

// Cip contoh yang sentiasa kelihatan; yang selebihnya dilipat di sebalik
// butang "Lagi contoh" supaya baris cip kekal pendek di skrin kecil.
const HAD_CIP = 4;

type Sumber = { nama: string; url: string };

type Contoh = {
  id: string;
  cip: string;
  cip_en?: string;
  dakwaan: string;
  dakwaan_en?: string;
  keputusan: "PALSU" | "BENAR";
  keputusan_en?: "FALSE" | "TRUE";
  sebenarnya: string;
  sebenarnya_en?: string;
  sumber: Sumber[];
};

type DataDakwaan = {
  label: string;
  label_en?: string;
  tajuk_keputusan: string;
  tajuk_keputusan_en?: string;
  nota_keputusan: string;
  nota_keputusan_en?: string;
  contoh: Contoh[];
};

const DATA = data as DataDakwaan;

// Guna medan _en apabila bahasa Inggeris dan medan itu ada; jika tidak,
// jatuh balas kepada medan Bahasa Melayu.
function enJikaAda<T>(lang: Bahasa, en: T | undefined, bm: T): T {
  return lang === "en" && en !== undefined ? en : bm;
}

const KELAS_JENIS: Record<string, string> = {
  fakta_boleh_disemak: "bg-jalur-biru text-putih",
  janji: "bg-jalur-kuning text-jalur-biru",
  pendapat: "bg-kelabu-200 text-jalur-biru",
  khabar_angin: "bg-jalur-merah text-putih",
  soalan_undi: "bg-jalur-biru text-putih",
  tidak_jelas: "bg-kelabu-200 text-jalur-biru",
};

const LABEL_JENIS: Record<string, string> = {
  fakta_boleh_disemak: "jenisFaktaBolehDisemak",
  janji: "jenisJanji",
  pendapat: "jenisPendapat",
  khabar_angin: "jenisKhabarAngin",
  soalan_undi: "jenisSoalanUndi",
  tidak_jelas: "jenisTidakJelas",
};

const LANGKAH_SEMAK = [
  { tajuk: "langkah1Tajuk", teks: "langkah1Teks" },
  { tajuk: "langkah2Tajuk", teks: "langkah2Teks" },
  { tajuk: "langkah3Tajuk", teks: "langkah3Teks" },
  { tajuk: "langkah4Tajuk", teks: "langkah4Teks" },
  { tajuk: "langkah5Tajuk", teks: "langkah5Teks" },
];

type Tempat = { nama: string; url: string; kenapa: string };

type Analisis = {
  ringkasan: string;
  jenis: string;
  sebab_jenis: string;
  soalan_semak: string[];
  tempat_semak: Tempat[];
  tanda_amaran: string[];
  langkah_seterusnya: string;
};

export default function SemakDakwaanTutor() {
  const k = useKamus("semakDakwaan");
  const { lang } = useBahasa();

  const [dakwaan, setDakwaan] = useState("");
  const [contohId, setContohId] = useState<string | null>(null);
  // Papar semua cip contoh selepas butang "+ Lagi contoh" ditekan.
  const [bukaSemua, setBukaSemua] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ralat, setRalat] = useState("");
  const [keputusan, setKeputusan] = useState<Analisis | null>(null);
  const [petaKeputusan, setPetaKeputusan] = useState("");
  const [bahasaKeputusan, setBahasaKeputusan] = useState<Bahasa>("bm");
  // Kad ganti apabila AI tidak dapat dihubungi (503 atau ralat rangkaian).
  const [ganti, setGanti] = useState(false);
  // Sorot kad 5 Langkah seketika apabila kad ganti muncul.
  const [sorot, setSorot] = useState(false);

  const keputusanRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      (keputusan || ganti) &&
      keputusanRef.current &&
      typeof window !== "undefined" &&
      window.innerWidth < 1024
    ) {
      keputusanRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [keputusan, ganti]);

  useEffect(() => {
    if (!sorot) return;
    const t = setTimeout(() => setSorot(false), 1500);
    return () => clearTimeout(t);
  }, [sorot]);

  async function semak() {
    if (loading) return;
    setRalat("");
    setGanti(false);
    setSorot(false);
    const teks = dakwaan.trim();
    if (teks.length < 10 || teks.length > HAD_AKSARA) {
      setRalat(k.ralatPanjang);
      return;
    }

    const kunci = teks.toLowerCase().replace(/\s+/g, " ");
    // Jika bahasa bertukar selepas keputusan dipaparkan, keputusan lama
    // kekal; klik baharu akan panggil API dalam bahasa baharu.
    if (kunci === petaKeputusan && keputusan && bahasaKeputusan === lang)
      return;

    setLoading(true);
    try {
      const res = await fetch("/api/semak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dakwaan: teks, bahasa: lang }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data) {
        setKeputusan(null);
        // Pelayar memulangkan mesej BM; guna status untuk mesej bahasa semasa.
        if (res.status === 400) setRalat(k.ralatPermintaan);
        else if (res.status === 429) setRalat(k.ralatHad);
        else {
          // 503 atau ralat hulu yang lain: kad ganti tenang, bukan baris ralat.
          setGanti(true);
          setSorot(true);
        }
        return;
      }
      setKeputusan(data as Analisis);
      setPetaKeputusan(kunci);
      setBahasaKeputusan(lang);
    } catch {
      setKeputusan(null);
      setGanti(true);
      setSorot(true);
    } finally {
      setLoading(false);
    }
  }

  const jenisLabel = keputusan
    ? k[LABEL_JENIS[keputusan.jenis] ?? LABEL_JENIS.tidak_jelas]
    : null;
  const jenisKelas = keputusan
    ? KELAS_JENIS[keputusan.jenis] ?? KELAS_JENIS.tidak_jelas
    : null;

  const contohDipilih = DATA.contoh.find((c) => c.id === contohId) ?? null;
  // Bilangan cip yang tersembunyi, dikira supaya butang sentiasa betul
  // walaupun data contoh bertambah.
  const bilanganSorok = Math.max(0, DATA.contoh.length - HAD_CIP);
  // Padankan dakwaan BM atau EN supaya menukar bahasa selepas memilih cip
  // tidak menyorokkan keputusan sebenar.
  const tunjukKeputusanSebenar =
    !loading &&
    contohDipilih !== null &&
    (keputusan !== null || ganti) &&
    (dakwaan === contohDipilih.dakwaan ||
      (contohDipilih.dakwaan_en !== undefined &&
        dakwaan === contohDipilih.dakwaan_en));

  // Keputusan sebenar datang daripada data setempat, bukan AI, jadi ia kekal
  // dipaparkan walaupun kad ganti menggantikan keputusan AI.
  const blokKeputusanSebenar =
    tunjukKeputusanSebenar && contohDipilih ? (
      <div
        aria-live="polite"
        className={`mt-6 border-l-4 bg-kelabu-50 p-5 ${
          contohDipilih.keputusan === "PALSU"
            ? "border-l-jalur-merah"
            : "border-l-jalur-biru"
        }`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <p
            className={`text-sm font-bold uppercase tracking-widest ${
              contohDipilih.keputusan === "PALSU"
                ? "text-jalur-merah"
                : "text-jalur-biru"
            }`}
          >
            {enJikaAda(
              lang,
              DATA.tajuk_keputusan_en,
              DATA.tajuk_keputusan,
            )}
          </p>
          <span
            className={`px-3 py-1 text-sm font-bold uppercase tracking-widest ${
              contohDipilih.keputusan === "PALSU"
                ? "bg-jalur-merah text-putih"
                : "bg-jalur-biru text-putih"
            }`}
          >
            {enJikaAda(
              lang,
              contohDipilih.keputusan_en,
              contohDipilih.keputusan,
            )}
          </span>
        </div>
        <p className="mt-3 text-base leading-relaxed text-jalur-biru sm:text-lg">
          {enJikaAda(
            lang,
            contohDipilih.sebenarnya_en,
            contohDipilih.sebenarnya,
          )}
        </p>
        <p className="mt-3 text-base leading-relaxed text-kelabu-600">
          {k.sumber}
          {contohDipilih.sumber.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ", "}
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold underline hover:text-jalur-merah"
              >
                {s.nama}
                <ExternalLink
                  size={14}
                  className="shrink-0 text-jalur-biru"
                  aria-hidden
                />
              </a>
            </span>
          ))}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-kelabu-600">
          {enJikaAda(lang, DATA.nota_keputusan_en, DATA.nota_keputusan)}
        </p>
      </div>
    ) : null;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Bahagian 1: Alat semak */}
      <section aria-labelledby="tajuk-alat">
        <h2 id="tajuk-alat" className="text-2xl font-bold text-jalur-biru">
          {k.alatTajuk}
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-kelabu-600 sm:text-lg">
          {k.alatPerenggan1}
          <strong className="text-jalur-biru">{k.alatCaranya}</strong>
          {k.alatPerenggan2}
        </p>

        <div className="mt-6 bg-kelabu-50 p-4 sm:p-6">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
          {/* Kolum kiri: input, melekat semasa skrol */}
          <div className="lg:sticky lg:top-24">
            <div className="border-2 border-jalur-biru border-t-[6px] border-t-jalur-kuning bg-putih p-6 shadow-[8px_8px_0_0_#E5E7EB] sm:p-8">
              <label
                htmlFor="dakwaan"
                className="block text-sm font-semibold text-jalur-biru"
              >
                {k.labelTampal}
              </label>
              <textarea
                id="dakwaan"
                value={dakwaan}
                maxLength={HAD_AKSARA}
                rows={5}
                onChange={(e) => setDakwaan(e.target.value)}
                placeholder={k.placeholder}
                aria-describedby="dakwaan-bilang"
                className="mt-3 w-full min-h-40 border-2 border-jalur-kuning bg-putih p-4 text-base text-jalur-biru placeholder:text-kelabu-600 focus:border-jalur-biru focus:ring-4 focus:ring-jalur-kuning/40 focus:outline-none sm:text-lg"
              />
              <p
                id="dakwaan-bilang"
                className="mt-2 text-right text-sm text-kelabu-600"
                aria-live="polite"
              >
                {dakwaan.length}/{HAD_AKSARA}
              </p>

              <p className="mt-4 text-sm font-bold uppercase tracking-widest text-kelabu-600">
                {enJikaAda(lang, DATA.label_en, DATA.label)}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DATA.contoh.map((c, i) => {
                  const tersorok = i >= HAD_CIP && !bukaSemua;
                  if (tersorok) return null;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setContohId(c.id);
                        setDakwaan(enJikaAda(lang, c.dakwaan_en, c.dakwaan));
                        setKeputusan(null);
                        setPetaKeputusan("");
                        setRalat("");
                      }}
                      className="border border-kelabu-200 bg-putih px-3 py-2 text-base font-semibold text-jalur-biru transition-colors hover:border-jalur-biru hover:bg-kelabu-50"
                    >
                      {enJikaAda(lang, c.cip_en, c.cip)}
                    </button>
                  );
                })}
                {bilanganSorok > 0 && (
                  <button
                    type="button"
                    aria-expanded={bukaSemua}
                    onClick={() => setBukaSemua((v) => !v)}
                    className="px-1 py-2 text-sm font-bold text-jalur-biru underline transition-colors hover:text-jalur-merah"
                  >
                    {bukaSemua
                      ? k.tunjukKurang
                      : `${k.lagiContoh}${bilanganSorok})`}
                  </button>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={semak}
                  disabled={loading}
                  className="w-full bg-jalur-biru px-7 py-4 text-sm font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {loading ? k.butangMenganalisis : k.butangSemak}
                </button>
                <span className="text-sm font-semibold text-kelabu-600">
                  {k.dikuasakan}
                </span>
              </div>

              {ralat && (
                <p role="alert" className="mt-4 text-sm font-semibold text-jalur-merah">
                  {ralat}
                </p>
              )}
            </div>
          </div>

          {/* Kolum kanan: keputusan dan langkah semak */}
          <div className="space-y-6">
            {loading && (
              <div className="border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
                <p className="text-sm font-bold uppercase tracking-widest text-jalur-biru">
                  {k.muatTajuk}
                </p>
                <div className="mt-4 h-4 animate-pulse bg-kelabu-200" />
                <div className="mt-3 h-4 w-2/3 animate-pulse bg-kelabu-200" />
              </div>
            )}

            {ganti && !keputusan && (
              <div
                ref={keputusanRef}
                aria-live="polite"
                className="border border-kelabu-200 border-t-4 border-t-jalur-kuning bg-putih p-6 sm:p-8"
              >
                <p className="text-sm font-bold uppercase tracking-widest text-jalur-biru">
                  {k.gantiTajuk}
                </p>
                <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                  {k.gantiTeks}
                </p>
                <button
                  type="button"
                  onClick={semak}
                  disabled={loading}
                  className="mt-5 border-2 border-jalur-biru bg-putih px-5 py-3 text-sm font-bold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-kelabu-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? k.butangMenganalisis : k.gantiButang}
                </button>
                {blokKeputusanSebenar}
              </div>
            )}

            {keputusan && (
              <div
                ref={keputusanRef}
                aria-live="polite"
                className="border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih"
              >
                <div className="p-6 sm:p-8">
                  <p className="text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    {k.keputusanDakwaan}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-jalur-biru sm:text-lg">
                    {keputusan.ringkasan}
                  </p>

                  <div className="mt-5">
                    <span
                      className={`inline-block px-3 py-1.5 text-sm font-bold uppercase tracking-widest ${jenisKelas}`}
                    >
                      {jenisLabel}
                    </span>
                    <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                      {keputusan.sebab_jenis}
                    </p>
                  </div>

                  {blokKeputusanSebenar}

                  {keputusan.jenis === "soalan_undi" && (
                    <div className="mt-7 border-l-4 border-l-jalur-biru bg-kelabu-50 p-5">
                      <p className="text-base leading-relaxed text-jalur-biru sm:text-lg">
                        {k.soalanUndiTeks}
                        <a
                          href="/belajar#bandingkan-calon"
                          className="font-bold underline hover:text-jalur-merah"
                        >
                          {k.soalanUndiPautan}
                        </a>
                        {k.soalanUndiAnak}
                      </p>
                    </div>
                  )}

                  <h3 className="mt-7 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    {k.soalanSemak}
                  </h3>
                  <ol className="mt-3 space-y-3">
                    {keputusan.soalan_semak.map((s, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="w-6 shrink-0 text-left text-lg font-bold text-jalur-merah">
                          {i + 1}
                        </span>
                        <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">{s}</p>
                      </li>
                    ))}
                  </ol>

                  <h3 className="mt-7 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    {k.tempatSemak}
                  </h3>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {keputusan.tempat_semak.map((t) => (
                      <li key={t.url}>
                        <a
                          href={t.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-full flex-col border border-kelabu-200 bg-putih p-4 transition-colors hover:border-jalur-biru hover:bg-kelabu-50"
                        >
                          <span className="flex items-center justify-between gap-2 text-base font-bold text-jalur-biru">
                            {t.nama}
                            <ExternalLink
                              className="h-4 w-4 shrink-0 text-jalur-biru"
                              aria-hidden
                            />
                          </span>
                          <span className="mt-2 text-sm leading-relaxed text-kelabu-600">
                            {t.kenapa}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>

                  <h3 className="mt-7 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    {k.tandaAmaran}
                  </h3>
                  <ul className="mt-3 space-y-3">
                    {keputusan.tanda_amaran.map((t, i) => (
                      <li key={i} className="flex gap-3">
                        <AlertTriangle
                          className="h-5 w-5 shrink-0 text-jalur-merah"
                          aria-hidden
                        />
                        <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">{t}</p>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-l-4 border-l-jalur-kuning bg-kelabu-50 p-5">
                    <p className="text-sm font-bold uppercase tracking-widest text-jalur-biru">
                      {k.langkahSeterusnya}
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-jalur-biru sm:text-lg">
                      {keputusan.langkah_seterusnya}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-kelabu-200 pt-4 text-sm leading-relaxed text-kelabu-600">
                    {k.penafian}
                  </p>
                </div>
              </div>
            )}

            {/* Bahagian 2: 5 langkah statik */}
            <section
              aria-labelledby="tajuk-lima-langkah"
              className={`border border-kelabu-200 border-t-4 border-t-jalur-merah bg-putih p-6 sm:p-8 motion-safe:transition-shadow motion-safe:duration-500 ${
                sorot ? "ring-2 ring-jalur-kuning" : ""
              }`}
            >
              <h2 id="tajuk-lima-langkah" className="text-2xl font-bold text-jalur-biru">
                {k.limaLangkahTajuk}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                {k.limaLangkahTeks}
              </p>
              <ol className="mt-6 space-y-4">
                {LANGKAH_SEMAK.map((l, i) => (
                  <li key={l.tajuk} className="flex gap-4">
                    <span className="w-8 shrink-0 text-left text-2xl font-bold text-jalur-merah">
                      {i + 1}
                    </span>
                    <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                      <strong className="text-jalur-biru">{k[l.tajuk]}</strong> {k[l.teks]}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
          </div>
        </div>
      </section>
    </div>
  );
}
