"use client";

import { useEffect, useRef, useState } from "react";
import { useKamus } from "@/i18n/T";
import { useBahasa } from "@/i18n/useBahasa";
import type { Bahasa } from "@/i18n/kamus";

type SoalanIsu = { isu: string; senarai: string[] };

const ISU = [
  { id: "pendidikan", kunci: "isuPendidikan" },
  { id: "kerja", kunci: "isuKerja" },
  { id: "rumah", kunci: "isuRumah" },
  { id: "kos", kunci: "isuKos" },
  { id: "internet", kunci: "isuInternet" },
  { id: "alam", kunci: "isuAlam" },
  { id: "pengangkutan", kunci: "isuPengangkutan" },
  { id: "mental", kunci: "isuMental" },
] as const;

const MAX_ISU = 3;
const MAX_VARIASI = 2;
const TEMPOH_DISALIN_MS = 2000;

export default function SoalanCalon() {
  const k = useKamus("soalanCalon");
  const { lang } = useBahasa();

  const [dipilih, setDipilih] = useState<string[]>([]);
  const [hadMaksimum, setHadMaksimum] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ralat, setRalat] = useState("");
  const [keputusan, setKeputusan] = useState<SoalanIsu[] | null>(null);
  // Set soalan semasa (0, 1 atau 2); "Soalan Lain" memutarnya. Memilih isu
  // semula reset kepada 0.
  const [variasi, setVariasi] = useState(0);
  // Keputusan lama kekal dipaparkan walaupun bahasa bertukar; klik baharu
  // akan menjana dalam bahasa semasa.
  const [ganti, setGanti] = useState(false);
  const [disalin, setDisalin] = useState(false);

  const keputusanRef = useRef<HTMLDivElement>(null);
  const masaDisalin = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    return () => {
      if (masaDisalin.current) clearTimeout(masaDisalin.current);
    };
  }, []);

  function tukarIsu(id: string) {
    setRalat("");
    setGanti(false);
    setVariasi(0);
    if (dipilih.includes(id)) {
      setHadMaksimum(false);
      setDipilih(dipilih.filter((s) => s !== id));
      return;
    }
    if (dipilih.length >= MAX_ISU) {
      // Ketukan keempat: tiada perubahan, tunjuk nota kecil sahaja.
      setHadMaksimum(true);
      return;
    }
    setHadMaksimum(false);
    setDipilih([...dipilih, id]);
  }

  async function jana(variasiMinta = 0) {
    if (loading) return;
    setRalat("");
    setGanti(false);
    if (dipilih.length < 1) {
      setRalat(k.ralatPilih);
      return;
    }

    const bahasa: Bahasa = lang;
    setLoading(true);
    try {
      const res = await fetch("/api/soalan-calon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isu: dipilih, bahasa, variasi: variasiMinta }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data) {
        setKeputusan(null);
        // Pelayar memulangkan mesej BM; guna status untuk mesej bahasa semasa.
        if (res.status === 400) setRalat(k.ralatPilih);
        else if (res.status === 429) setRalat(k.ralatHad);
        else {
          // 503 atau ralat hulu yang lain: kad ganti tenang, bukan baris ralat.
          setGanti(true);
        }
        return;
      }
      setKeputusan((data as { soalan: SoalanIsu[] }).soalan);
      setVariasi(variasiMinta);
    } catch {
      setKeputusan(null);
      setGanti(true);
    } finally {
      setLoading(false);
    }
  }

  // Mutarkan variasi 0 -> 1 -> 2 -> 0 bagi isu yang sama dan ganti keputusan.
  async function soalanLain() {
    if (loading || !keputusan) return;
    await jana((variasi + 1) % (MAX_VARIASI + 1));
  }

  async function salin() {
    if (!keputusan) return;
    let berjaya = false;
    try {
      await navigator.clipboard.writeText(teksSoalan());
      berjaya = true;
    } catch {
      berjaya = false;
    }
    if (!berjaya) {
      // Sandaran: pilih teks keputusan supaya pengguna boleh salin sendiri.
      const julat = document.createRange();
      if (keputusanRef.current) {
        julat.selectNodeContents(keputusanRef.current);
        const pilihanTetingkap = window.getSelection();
        pilihanTetingkap?.removeAllRanges();
        pilihanTetingkap?.addRange(julat);
      }
    }
    setDisalin(true);
    if (masaDisalin.current) clearTimeout(masaDisalin.current);
    masaDisalin.current = setTimeout(() => setDisalin(false), TEMPOH_DISALIN_MS);
  }

  function teksSoalan(): string {
    if (!keputusan) return "";
    return keputusan
      .map((isu) => {
        const label =
          k[ISU.find((i) => i.id === isu.isu)?.kunci ?? ""] ?? isu.isu;
        return `${label}\n1. ${isu.senarai[0]}\n2. ${isu.senarai[1]}`;
      })
      .join("\n\n");
  }

  const keputusanDipapar = keputusan;

  return (
    <div className="mt-6 border border-kelabu-200 bg-putih p-6 sm:p-8">
      <h3 className="text-2xl font-bold text-jalur-biru">
        {k.tajuk1}
        <span className="text-jalur-merah">{k.tajuk2}</span>
      </h3>
      <p className="mt-3 text-base leading-relaxed text-kelabu-600 sm:text-lg">
        {k.perenggan}
      </p>

      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label={k.perenggan}
      >
        {ISU.map((isu) => {
          const aktif = dipilih.includes(isu.id);
          return (
            <button
              key={isu.id}
              type="button"
              aria-pressed={aktif}
              onClick={() => tukarIsu(isu.id)}
              className={`border px-4 py-2.5 text-sm font-bold transition-colors ${
                aktif
                  ? "border-jalur-biru bg-jalur-biru text-putih"
                  : "border-kelabu-200 bg-putih text-jalur-biru hover:border-jalur-biru hover:bg-kelabu-50"
              }`}
            >
              {k[isu.kunci]}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {hadMaksimum && (
          <p className="mt-3 text-sm text-kelabu-600">{k.notaMaksimum}</p>
        )}
        {ralat && (
          <p className="mt-3 text-sm font-bold text-jalur-merah" role="alert">
            {ralat}
          </p>
        )}
      </div>

      <div className="mt-6">
        <button
          type="button"
          onClick={() => jana()}
          disabled={loading}
          className="w-full bg-jalur-biru px-7 py-4 text-sm font-bold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {loading ? k.butangMenjana : k.butangJana}
        </button>
        <p className="mt-2 text-sm text-kelabu-600">{k.dikuasakan}</p>
      </div>

      {loading && (
        <div className="mt-6 border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8">
          <p className="text-sm font-bold uppercase tracking-widest text-jalur-biru">
            {k.muatTajuk}
          </p>
          <div className="mt-4 h-4 animate-pulse bg-kelabu-200" />
          <div className="mt-3 h-4 w-2/3 animate-pulse bg-kelabu-200" />
        </div>
      )}

      {ganti && !keputusanDipapar && !loading && (
        <div
          ref={keputusanRef}
          aria-live="polite"
          className="mt-6 border border-kelabu-200 border-t-4 border-t-jalur-kuning bg-putih p-6 sm:p-8"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-jalur-biru">
            {k.gantiTajuk}
          </p>
          <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
            {k.gantiTeks}
          </p>
          <button
            type="button"
            onClick={() => jana()}
            disabled={loading}
            className="mt-5 border-2 border-jalur-biru bg-putih px-5 py-3 text-sm font-bold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-kelabu-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {k.gantiButang}
          </button>
        </div>
      )}

      {keputusanDipapar && !loading && (
        <div ref={keputusanRef} aria-live="polite" className="mt-6">
          {keputusanDipapar.map((isu) => {
            const label =
              k[ISU.find((i) => i.id === isu.isu)?.kunci ?? ""] ?? isu.isu;
            return (
              <div
                key={isu.isu}
                className="mb-4 border border-kelabu-200 border-t-4 border-t-jalur-biru bg-putih p-6 sm:p-8"
              >
                <h4 className="text-lg font-bold text-jalur-biru">{label}</h4>
                <ol className="mt-4 space-y-3">
                  {isu.senarai.map((soalan, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-base font-bold text-jalur-merah">
                        {i + 1}.
                      </span>
                      <span className="text-base leading-relaxed text-kelabu-600 sm:text-lg">
                        {soalan}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}

          <div className="border-l-4 border-l-jalur-kuning bg-kelabu-50 p-5">
            <p className="text-sm font-bold uppercase tracking-widest text-jalur-merah">
              {k.tipTajuk}
            </p>
            <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
              {k.tipTeks}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={salin}
              className="border-2 border-jalur-biru bg-putih px-5 py-3 text-sm font-bold uppercase tracking-wide text-jalur-biru transition-colors hover:bg-kelabu-50"
            >
              {disalin ? k.butangDisalin : k.butangSalin}
            </button>
            <button
              type="button"
              onClick={soalanLain}
              disabled={loading}
              className="border-2 border-jalur-merah bg-putih px-5 py-3 text-sm font-bold uppercase tracking-wide text-jalur-merah transition-colors hover:bg-kelabu-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {k.butangLain}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
