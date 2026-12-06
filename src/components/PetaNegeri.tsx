"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import petaNegeri from "@/data/peta-negeri.json";
import { paparNegeri } from "@/i18n/kamus";
import { useKamus } from "@/i18n/T";
import { useBahasa } from "@/i18n/useBahasa";

type Penanda = { cx: number; cy: number };
type NegeriPeta = { d: string; penanda?: Penanda };
type PetaData = {
  viewBox: string;
  negeri: { [nama: string]: NegeriPeta };
};

const peta = petaNegeri as PetaData;
const [VX, VY, VW, VH] = peta.viewBox.split(" ").map(Number);
const NISBAH = VW / VH; // 1000:383

const LIPUTAN_PENUH = [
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
];

const PILLS: {
  nama: string;
  teks: string;
  x: number;
  y: number;
  lebar: number;
}[] = [
  { nama: "WP Kuala Lumpur", teks: "KL", x: 60, y: 228, lebar: 38 },
  { nama: "WP Putrajaya", teks: "Putrajaya", x: 60, y: 278, lebar: 96 },
];

const TINGGI_PILL = 22;
const FAKTOR_ZUM = 1.5;
const LEBAR_MIN = 120;
const TEMPOH_ANIMASI = 400;
const SERET_MIN = 5;

type Pandangan = { x: number; y: number; w: number; h: number };

function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), max);
}

function pandanganPenuh(): Pandangan {
  return { x: VX, y: VY, w: VW, h: VH };
}

function sekitarTengah(
  tengah: { x: number; y: number },
  lebar: number,
): Pandangan {
  const w = clamp(lebar, LEBAR_MIN, VW);
  const h = w / NISBAH;
  const x = clamp(tengah.x - w / 2, VX, VX + VW - w);
  const y = clamp(tengah.y - h / 2, VY, VY + VH - h);
  return { x, y, w, h };
}

function warna(nama: string, terpilih: boolean): string {
  if (terpilih) return "#010066";
  if (LIPUTAN_PENUH.includes(nama)) return "#B8BCD9";
  return "#E5E7EB";
}

export default function PetaNegeri({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (negeri: string) => void;
}) {
  const k = useKamus("peta");
  const { lang } = useBahasa();
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const animRef = useRef<number | null>(null);
  // Jarak seret sejak tekan terakhir; klik negeri dibatalkan jika melebihi SERET_MIN.
  const bawahRef = useRef<{ x: number; y: number; bergerak: number } | null>(
    null,
  );
  const seretRef = useRef<{
    mulaX: number;
    mulaY: number;
    x: number;
    y: number;
  } | null>(null);

  const [pandangan, setPandangan] = useState<Pandangan>(pandanganPenuh());
  const pandanganRef = useRef<Pandangan>(pandanganPenuh());
  const [menyeret, setMenyeret] = useState(false);

  const gerakMinRef = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    gerakMinRef.current = mq.matches;
    const listener = (e: MediaQueryListEvent) => {
      gerakMinRef.current = e.matches;
    };
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  const animasiPandangan = useCallback((sasaran: Pandangan) => {
    if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    if (gerakMinRef.current) {
      pandanganRef.current = sasaran;
      setPandangan(sasaran);
      return;
    }
    const mula = { ...pandanganRef.current };
    const tMula = performance.now();
    const langkah = (kini: number) => {
      const t = clamp((kini - tMula) / TEMPOH_ANIMASI, 0, 1);
      const e = 1 - Math.pow(1 - t, 3); // ease-out kubik
      const next: Pandangan = {
        x: mula.x + (sasaran.x - mula.x) * e,
        y: mula.y + (sasaran.y - mula.y) * e,
        w: mula.w + (sasaran.w - mula.w) * e,
        h: mula.h + (sasaran.h - mula.h) * e,
      };
      pandanganRef.current = next;
      setPandangan(next);
      if (t < 1) {
        animRef.current = requestAnimationFrame(langkah);
      } else {
        animRef.current = null;
      }
    };
    animRef.current = requestAnimationFrame(langkah);
  }, []);

  // Auto-zoom ke negeri terpilih.
  useEffect(() => {
    if (!selected) return;
    const laluan = pathRefs.current[selected];
    if (!laluan) return;
    const kotak = laluan.getBBox();
    const lebar = Math.max(kotak.width * 1.5, kotak.height * 1.5 * NISBAH);
    animasiPandangan(
      sekitarTengah(
        {
          x: kotak.x + kotak.width / 2,
          y: kotak.y + kotak.height / 2,
        },
        lebar,
      ),
    );
  }, [selected, animasiPandangan]);

  useEffect(() => {
    return () => {
      if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const tengahKini = () => {
    const p = pandanganRef.current;
    return { x: p.x + p.w / 2, y: p.y + p.h / 2 };
  };

  const zumMasuk = () => {
    animasiPandangan(sekitarTengah(tengahKini(), pandanganRef.current.w / FAKTOR_ZUM));
  };

  const zumKeluar = () => {
    animasiPandangan(sekitarTengah(tengahKini(), pandanganRef.current.w * FAKTOR_ZUM));
  };

  const zumPenuh = () => animasiPandangan(pandanganPenuh());

  const namaSasaran = (e: React.PointerEvent<SVGSVGElement>) => {
    const el = (e.target as Element).closest?.("[data-negeri]");
    return el?.getAttribute("data-negeri") ?? "";
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    bawahRef.current = { x: e.clientX, y: e.clientY, bergerak: 0 };
    const p = pandanganRef.current;
    if (p.w >= VW) return; // zum penuh keluar: jangan tangkap pointer
    if (namaSasaran(e)) return; // biar klik/kekunci pada negeri berjalan
    svgRef.current?.setPointerCapture(e.pointerId);
    seretRef.current = {
      mulaX: e.clientX,
      mulaY: e.clientY,
      x: p.x,
      y: p.y,
    };
    setMenyeret(true);
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const b = bawahRef.current;
    if (b && e.buttons !== 0) {
      b.bergerak = Math.max(
        b.bergerak,
        Math.hypot(e.clientX - b.x, e.clientY - b.y),
      );
    }
    const s = seretRef.current;
    if (!s) return;
    const lebarPiksel = svgRef.current?.clientWidth ?? 1;
    const skala = pandanganRef.current.w / lebarPiksel;
    const p = pandanganRef.current;
    const x = clamp(s.x - (e.clientX - s.mulaX) * skala, VX, VX + VW - p.w);
    const y = clamp(s.y - (e.clientY - s.mulaY) * skala, VY, VY + VH - p.h);
    pandanganRef.current = { ...p, x, y };
    setPandangan(pandanganRef.current);
  };

  const onPointerUp = () => {
    seretRef.current = null;
    setMenyeret(false);
  };

  const klikNegeri = (nama: string) => {
    if ((bawahRef.current?.bergerak ?? 0) > SERET_MIN) return;
    onSelect(nama);
  };

  const tekanKekunci = (e: React.KeyboardEvent, nama: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(nama);
    }
  };

  const viewBoxKini = `${pandangan.x} ${pandangan.y} ${pandangan.w} ${pandangan.h}`;
  const zumPadat = pandangan.w < VW - 0.5;
  const paparPill = pandangan.w >= 300;

  return (
    <div className="relative mx-auto w-full max-w-4xl">
      <svg
        ref={svgRef}
        viewBox={viewBoxKini}
        className="h-auto w-full"
        style={{
          touchAction: zumPadat ? "none" : undefined,
          cursor: menyeret ? "grabbing" : undefined,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {Object.entries(peta.negeri).map(([nama, n]) => (
          <path
            key={nama}
            ref={(el) => {
              pathRefs.current[nama] = el;
            }}
            d={n.d}
            data-negeri={nama}
            tabIndex={0}
            role="button"
            aria-label={paparNegeri(nama, lang)}
            aria-pressed={selected === nama}
            fill={warna(nama, selected === nama)}
            stroke="#ffffff"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
            className="cursor-pointer outline-none transition-colors duration-200 hover:fill-[#FFCC00] focus-visible:fill-[#FFCC00]"
            onClick={() => klikNegeri(nama)}
            onKeyDown={(e) => tekanKekunci(e, nama)}
          >
            <title>{paparNegeri(nama, lang)}</title>
          </path>
        ))}

        {paparPill &&
          PILLS.map((p) => {
            const penanda = peta.negeri[p.nama]?.penanda;
            if (!penanda) return null;
            const terpilih = selected === p.nama;
            return (
              <g
                key={p.nama}
                data-negeri={p.nama}
                role="button"
                tabIndex={0}
                aria-label={paparNegeri(p.nama, lang)}
                aria-pressed={terpilih}
                className="cursor-pointer"
                onClick={() => klikNegeri(p.nama)}
                onKeyDown={(e) => tekanKekunci(e, p.nama)}
              >
                <line
                  x1={p.x + p.lebar}
                  y1={p.y + TINGGI_PILL / 2}
                  x2={penanda.cx}
                  y2={penanda.cy}
                  stroke="#4B5563"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
                <rect
                  x={p.x}
                  y={p.y}
                  width={p.lebar}
                  height={TINGGI_PILL}
                  rx={4}
                  fill={terpilih ? "#010066" : "#ffffff"}
                  stroke="#010066"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
                <text
                  x={p.x + p.lebar / 2}
                  y={p.y + TINGGI_PILL / 2 + 5}
                  textAnchor="middle"
                  fontSize={14}
                  fill={terpilih ? "#ffffff" : "#010066"}
                  style={{ pointerEvents: "none", userSelect: "none" }}
                >
                  {p.teks}
                </text>
                <title>{paparNegeri(p.nama, lang)}</title>
              </g>
            );
          })}

        {peta.negeri["WP Labuan"]?.penanda && (
          <g
            data-negeri="WP Labuan"
            role="button"
            tabIndex={0}
            aria-label={paparNegeri("WP Labuan", lang)}
            aria-pressed={selected === "WP Labuan"}
            className="cursor-pointer"
            onClick={() => klikNegeri("WP Labuan")}
            onKeyDown={(e) => tekanKekunci(e, "WP Labuan")}
          >
            <circle
              cx={peta.negeri["WP Labuan"].penanda!.cx}
              cy={peta.negeri["WP Labuan"].penanda!.cy}
              r={7}
              fill={selected === "WP Labuan" ? "#010066" : "#ffffff"}
              stroke="#010066"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <title>{paparNegeri("WP Labuan", lang)}</title>
          </g>
        )}
      </svg>

      <div className="absolute right-2 top-2 flex gap-1">
        <button
          type="button"
          onClick={zumMasuk}
          aria-label={k.zumMasuk}
          className="h-8 w-8 border border-kelabu-200 bg-putih text-lg font-semibold text-jalur-biru transition-colors hover:bg-kelabu-50"
        >
          +
        </button>
        <button
          type="button"
          onClick={zumKeluar}
          aria-label={k.zumKeluar}
          className="h-8 w-8 border border-kelabu-200 bg-putih text-lg font-semibold text-jalur-biru transition-colors hover:bg-kelabu-50"
        >
          −
        </button>
        <button
          type="button"
          onClick={zumPenuh}
          aria-label={k.seluruh}
          className="h-8 border border-kelabu-200 bg-putih px-2 text-xs font-semibold text-jalur-biru transition-colors hover:bg-kelabu-50"
        >
          {k.seluruh}
        </button>
      </div>

      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-kelabu-600">
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 border border-kelabu-200"
            style={{ backgroundColor: "#B8BCD9" }}
          />
          {k.legenda1}
        </span>
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 border border-kelabu-200"
            style={{ backgroundColor: "#E5E7EB" }}
          />
          {k.legenda2}
        </span>
      </p>
    </div>
  );
}
