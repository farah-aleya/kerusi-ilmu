"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ExternalLink } from "lucide-react";

import data from "@/data/contoh-dakwaan.json";

const HAD_AKSARA = 500;

type Sumber = { nama: string; url: string };

type Contoh = {
  id: string;
  cip: string;
  dakwaan: string;
  keputusan: "PALSU" | "BENAR";
  sebenarnya: string;
  sumber: Sumber[];
};

type DataDakwaan = {
  label: string;
  tajuk_keputusan: string;
  nota_keputusan: string;
  contoh: Contoh[];
};

const DATA = data as DataDakwaan;

const JENIS_PAPARAN: Record<string, { label: string; kelas: string }> = {
  fakta_boleh_disemak: {
    label: "Fakta boleh disemak",
    kelas: "bg-jalur-biru text-putih",
  },
  janji: {
    label: "Janji",
    kelas: "bg-jalur-kuning text-jalur-biru",
  },
  pendapat: {
    label: "Pendapat",
    kelas: "bg-kelabu-200 text-jalur-biru",
  },
  khabar_angin: {
    label: "Khabar angin",
    kelas: "bg-jalur-merah text-putih",
  },
  soalan_undi: {
    label: "Soalan pilihan undi",
    kelas: "bg-jalur-biru text-putih",
  },
  tidak_jelas: {
    label: "Tidak jelas",
    kelas: "bg-kelabu-200 text-jalur-biru",
  },
};

const LANGKAH_SEMAK = [
  {
    tajuk: "Siapa yang berkata?",
    teks: "Adakah sumber asal dinyatakan: individu rasmi, agensi, atau sekadar 'kata-kata orang'?",
  },
  {
    tajuk: "Bila ia berlaku?",
    teks: "Ada tarikh? Berita lama yang dikongsi semula boleh kelihatan seperti berita baharu.",
  },
  {
    tajuk: "Di mana sumber asal?",
    teks: "Ada pautan kepada laporan, kenyataan atau dokumen rasmi yang sebenar?",
  },
  {
    tajuk: "Fakta atau janji?",
    teks: "Perkara yang sudah berlaku boleh disemak. Janji kempen hanya boleh dinilai kemudian.",
  },
  {
    tajuk: "Sudah disemak oleh Sebenarnya.my atau MyCheck Malaysia?",
    teks: "Cari kata kunci dakwaan itu di portal semakan fakta sebelum kongsikan.",
  },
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
  const [dakwaan, setDakwaan] = useState("");
  const [contohId, setContohId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [ralat, setRalat] = useState("");
  const [keputusan, setKeputusan] = useState<Analisis | null>(null);
  const [petaKeputusan, setPetaKeputusan] = useState("");

  const keputusanRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      keputusan &&
      keputusanRef.current &&
      typeof window !== "undefined" &&
      window.innerWidth < 1024
    ) {
      keputusanRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [keputusan]);

  async function semak() {
    if (loading) return;
    setRalat("");
    const teks = dakwaan.trim();
    if (teks.length < 10 || teks.length > HAD_AKSARA) {
      setRalat("Sila tampal dakwaan antara 10 hingga 500 aksara.");
      return;
    }

    const kunci = teks.toLowerCase().replace(/\s+/g, " ");
    if (kunci === petaKeputusan && keputusan) return;

    setLoading(true);
    try {
      const res = await fetch("/api/semak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dakwaan: teks }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data) {
        setKeputusan(null);
        setRalat(
          typeof data?.ralat === "string"
            ? data.ralat
            : "Pembantu AI tidak dapat dihubungi buat masa ini.",
        );
        return;
      }
      setKeputusan(data as Analisis);
      setPetaKeputusan(kunci);
    } catch {
      setKeputusan(null);
      setRalat("Pembantu AI tidak dapat dihubungi buat masa ini.");
    } finally {
      setLoading(false);
    }
  }

  const jenisPaparan = keputusan
    ? JENIS_PAPARAN[keputusan.jenis] ?? JENIS_PAPARAN.tidak_jelas
    : null;

  const contohDipilih = DATA.contoh.find((c) => c.id === contohId) ?? null;
  const tunjukKeputusanSebenar =
    !loading &&
    keputusan !== null &&
    contohDipilih !== null &&
    dakwaan === contohDipilih.dakwaan;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Bahagian 1: Alat semak */}
      <section aria-labelledby="tajuk-alat">
        <h2 id="tajuk-alat" className="text-2xl font-bold text-jalur-biru">
          Pembantu Semak Dakwaan
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-kelabu-600 sm:text-lg">
          Terima mesej tular? Tampal di sini. Pembantu AI akan tunjuk{" "}
          <strong className="text-jalur-biru">CARA</strong> menyemaknya, bukan
          memberi jawapan benar atau palsu.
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
                Tampal dakwaan di sini
              </label>
              <textarea
                id="dakwaan"
                value={dakwaan}
                maxLength={HAD_AKSARA}
                rows={5}
                onChange={(e) => setDakwaan(e.target.value)}
                placeholder="Tampal mesej tular di sini…"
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
                {DATA.label}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DATA.contoh.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setContohId(c.id);
                      setDakwaan(c.dakwaan);
                      setKeputusan(null);
                      setPetaKeputusan("");
                      setRalat("");
                    }}
                    className="border border-kelabu-200 bg-putih px-3 py-2 text-base font-semibold text-jalur-biru transition-colors hover:border-jalur-biru hover:bg-kelabu-50"
                  >
                    {c.cip}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={semak}
                  disabled={loading}
                  className="w-full bg-jalur-biru px-7 py-4 text-sm font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {loading ? "Menganalisis…" : "Semak Cara Semak"}
                </button>
                <span className="text-sm font-semibold text-kelabu-600">
                  Dikuasakan oleh ILMU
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
                  Pembantu sedang menganalisis…
                </p>
                <div className="mt-4 h-4 animate-pulse bg-kelabu-200" />
                <div className="mt-3 h-4 w-2/3 animate-pulse bg-kelabu-200" />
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
                    Dakwaan
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-jalur-biru sm:text-lg">
                    {keputusan.ringkasan}
                  </p>

                  <div className="mt-5">
                    <span
                      className={`inline-block px-3 py-1.5 text-sm font-bold uppercase tracking-widest ${jenisPaparan?.kelas}`}
                    >
                      {jenisPaparan?.label}
                    </span>
                    <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                      {keputusan.sebab_jenis}
                    </p>
                  </div>

                  {tunjukKeputusanSebenar && contohDipilih && (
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
                          {DATA.tajuk_keputusan}
                        </p>
                        <span
                          className={`px-3 py-1 text-sm font-bold uppercase tracking-widest ${
                            contohDipilih.keputusan === "PALSU"
                              ? "bg-jalur-merah text-putih"
                              : "bg-jalur-biru text-putih"
                          }`}
                        >
                          {contohDipilih.keputusan}
                        </span>
                      </div>
                      <p className="mt-3 text-base leading-relaxed text-jalur-biru sm:text-lg">
                        {contohDipilih.sebenarnya}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-kelabu-600">
                        Sumber:{" "}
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
                        {DATA.nota_keputusan}
                      </p>
                    </div>
                  )}

                  {keputusan.jenis === "soalan_undi" && (
                    <div className="mt-7 border-l-4 border-l-jalur-biru bg-kelabu-50 p-5">
                      <p className="text-base leading-relaxed text-jalur-biru sm:text-lg">
                        Keputusan undi ialah hak anda. Gunakan senarai semak calon di
                        halaman{" "}
                        <a
                          href="/belajar#bandingkan-calon"
                          className="font-bold underline hover:text-jalur-merah"
                        >
                          Belajar
                        </a>{" "}
                        →
                      </p>
                    </div>
                  )}

                  <h3 className="mt-7 text-sm font-bold uppercase tracking-widest text-jalur-merah">
                    Soalan untuk anda semak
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
                    Di mana nak semak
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
                    Tanda amaran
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
                      Langkah seterusnya
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-jalur-biru sm:text-lg">
                      {keputusan.langkah_seterusnya}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-kelabu-200 pt-4 text-sm leading-relaxed text-kelabu-600">
                    Panduan dijana oleh ILMU, AI Malaysia oleh YTL AI Labs. AI boleh
                    tersilap. Kerusi ILMU tidak memberi keputusan benar atau palsu
                    dan tidak menyokong mana-mana pihak. Sentiasa rujuk sumber asal.
                  </p>
                </div>
              </div>
            )}

            {/* Bahagian 2: 5 langkah statik */}
            <section
              aria-labelledby="tajuk-lima-langkah"
              className="border border-kelabu-200 border-t-4 border-t-jalur-merah bg-putih p-6 sm:p-8"
            >
              <h2 id="tajuk-lima-langkah" className="text-2xl font-bold text-jalur-biru">
                5 Langkah Semak Sebelum Percaya
              </h2>
              <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                Boleh dipraktikkan setiap kali, dengan atau tanpa pembantu AI.
              </p>
              <ol className="mt-6 space-y-4">
                {LANGKAH_SEMAK.map((l, i) => (
                  <li key={l.tajuk} className="flex gap-4">
                    <span className="w-8 shrink-0 text-left text-2xl font-bold text-jalur-merah">
                      {i + 1}
                    </span>
                    <p className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                      <strong className="text-jalur-biru">{l.tajuk}</strong> {l.teks}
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
