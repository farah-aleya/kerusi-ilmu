"use client";

import { useState, type ReactNode } from "react";
import data from "@/data/isu-rekod.json";
import { useKamus } from "@/i18n/T";
import { useBahasa } from "@/i18n/useBahasa";
import type { Bahasa } from "@/i18n/kamus";

type Sumber = {
  nama: string;
  url: string;
};

type BerlakuItem = {
  teks: string;
  teks_en?: string;
  tarikh?: string;
  tarikh_en?: string;
  sumber: Sumber[];
};

type RekodItem = {
  pihak: string;
  status: "rekod" | "belum_wujud" | "tiada_sumber";
  teks: string;
  teks_en?: string;
  sumber: Sumber[];
};

type Pihak = {
  kod: string;
  nama: string;
};

type Isu = {
  id: string;
  tajuk: string;
  tajuk_en?: string;
  kenapa_penting: string;
  kenapa_penting_en?: string;
  apa_yang_berlaku: BerlakuItem[];
  rekod: RekodItem[];
};

type IsuRekodData = {
  tajuk: string;
  tajuk_en?: string;
  pengenalan: string;
  pengenalan_en?: string;
  nota: string[];
  nota_en?: string[];
  dikemaskini: string;
  pihak: Pihak[];
  isu: Isu[];
};

const isuRekod = data as IsuRekodData;

// Guna medan _en apabila bahasa Inggeris dan medan itu ada; jika tidak,
// jatuh balas kepada medan Bahasa Melayu.
function enJikaAda<T>(lang: Bahasa, en: T | undefined, bm: T): T {
  return lang === "en" && en !== undefined ? en : bm;
}

const bulanMalay = [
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

const bulanEnglish = [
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

function formatTarikh(iso: string, lang: Bahasa) {
  const [tahun, bulan, hari] = iso.split("-").map(Number);
  const namaBulan =
    lang === "en"
      ? bulanEnglish[bulan - 1]
      : bulanMalay[bulan - 1];
  return `${hari} ${namaBulan} ${tahun}`;
}

function LinkSumber({
  nama,
  url,
  kelabu,
}: Sumber & { kelabu?: boolean }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={kelabu ? "text-kelabu-600 hover:underline" : "text-jalur-biru hover:underline"}
    >
      {nama}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ml-0.5 inline-block h-3 w-3 align-baseline"
        aria-hidden
      >
        <path d="M7 17 17 7" />
        <path d="M9 7h8v8" />
      </svg>
    </a>
  );
}

function SumberSeparuh({ sumber }: { sumber: Sumber[] }) {
  return (
    <span className="text-xs text-kelabu-600">
      {sumber.map((s, i) => (
        <span key={s.url}>
          {i > 0 && ", "}
          <LinkSumber {...s} kelabu />
        </span>
      ))}
    </span>
  );
}

function Kicker({ children }: { children: string }) {
  return (
    <h3 className="text-[11px] font-bold tracking-widest text-jalur-merah">
      {children}
    </h3>
  );
}

function ItemBerlaku({
  item,
  pertamaBertarikh,
}: {
  item: BerlakuItem;
  pertamaBertarikh: boolean;
}) {
  const { lang } = useBahasa();
  const tarikh = enJikaAda(lang, item.tarikh_en, item.tarikh);
  const teks = enJikaAda(lang, item.teks_en, item.teks);
  if (tarikh === undefined) {
    return (
      <p className="mt-2 border-l-2 border-kelabu-200 pl-3 text-sm text-kelabu-600">
        {teks}
      </p>
    );
  }
  return (
    <div className="mt-2 grid grid-cols-[6rem_1fr] gap-x-3">
      <span
        className={`h-fit px-2 py-0.5 text-[11px] font-bold tracking-wide ${
          pertamaBertarikh
            ? "bg-jalur-biru text-putih"
            : "bg-kelabu-200 text-jalur-biru"
        }`}
      >
        {tarikh}
      </span>
      <p className="text-sm">
        {teks}{" "}
        {item.sumber.length > 0 && <SumberSeparuh sumber={item.sumber} />}
      </p>
    </div>
  );
}

function SumberBaris({
  sumber,
  labelSumber,
}: {
  sumber: Sumber[];
  labelSumber: string;
}) {
  if (sumber.length === 0) return null;
  return (
    <p className="text-xs text-kelabu-600">
      {sumber.map((s, i) => (
        <span key={s.url} className="whitespace-nowrap">
          {i > 0 && " "}
          <LinkSumber
            nama={sumber.length > 1 ? `${labelSumber} ${i + 1}` : labelSumber}
            url={s.url}
            kelabu
          />
        </span>
      ))}
    </p>
  );
}

function BarisRekod({
  kod,
  namaPihak,
  teks,
  sumber,
  labelSumber,
}: {
  kod: string;
  namaPihak: string;
  teks: string;
  sumber: Sumber[];
  labelSumber: string;
}) {
  return (
    <div className="border-t border-kelabu-200 py-2.5 sm:grid sm:grid-cols-[6rem_1fr_auto] sm:items-baseline sm:gap-x-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <p className="font-bold text-jalur-biru" title={namaPihak}>
          {kod}
          <span className="sr-only">: {namaPihak}</span>
        </p>
        <div className="sm:hidden">
          <SumberBaris sumber={sumber} labelSumber={labelSumber} />
        </div>
      </div>
      <p className="mt-1 text-sm sm:mt-0">{teks}</p>
      <div className="hidden sm:block sm:text-right">
        <SumberBaris sumber={sumber} labelSumber={labelSumber} />
      </div>
    </div>
  );
}

function BarisKumpulan({
  kod,
  teks,
  pill,
}: {
  kod: string;
  teks: string;
  pill: string;
}) {
  return (
    <div className="border-t border-kelabu-200 py-2.5 text-kelabu-600 sm:grid sm:grid-cols-[6rem_1fr_auto] sm:items-baseline sm:gap-x-3">
      <p className="font-bold">{kod}</p>
      <p className="mt-1 text-sm sm:mt-0">{teks}</p>
      <p className="mt-1 sm:mt-0 sm:text-right">
        <span className="bg-kelabu-50 px-2 py-0.5 text-[11px]">{pill}</span>
      </p>
    </div>
  );
}

function RekodPihak({
  isu,
  k,
}: {
  isu: Isu;
  k: Record<string, string>;
}) {
  const { lang } = useBahasa();
  const namaPihak = (kod: string) =>
    isuRekod.pihak.find((p) => p.kod === kod)?.nama ?? kod;

  const individu: ReactNode[] = [];
  const belumWujud: string[] = [];
  const tiadaSumber: string[] = [];

  isuRekod.pihak.forEach((pihak) => {
    const r = isu.rekod.find((x) => x.pihak === pihak.kod);
    const dikumpulkan =
      r !== undefined &&
      (r.status === "belum_wujud" || r.status === "tiada_sumber") &&
      r.sumber.length === 0;
    if (dikumpulkan && r) {
      if (r.status === "belum_wujud") belumWujud.push(r.pihak);
      else tiadaSumber.push(r.pihak);
      return;
    }
    individu.push(
      r ? (
        <BarisRekod
          key={r.pihak}
          kod={r.pihak}
          namaPihak={namaPihak(r.pihak)}
          teks={enJikaAda(lang, r.teks_en, r.teks) || k.labelTiadaRekod}
          sumber={r.sumber}
          labelSumber={k.labelSumberRingkas}
        />
      ) : (
        <BarisKumpulan
          key={pihak.kod}
          kod={pihak.kod}
          teks={k.labelTiadaRekod}
          pill={k.pillTiadaSumber}
        />
      ),
    );
  });

  const kumpulan = [
    ...(belumWujud.length > 0
      ? [
          {
            kod: belumWujud.join(", "),
            teks: k.labelBelumWujud,
            pill: k.pillBelumWujud,
          },
        ]
      : []),
    ...(tiadaSumber.length > 0
      ? [
          {
            kod: tiadaSumber.join(", "),
            teks: k.labelTiadaRekod,
            pill: k.pillTiadaSumber,
          },
        ]
      : []),
  ];

  return (
    <div>
      {individu}
      {kumpulan.map((kump) => (
        <BarisKumpulan key={kump.kod} {...kump} />
      ))}
    </div>
  );
}

export default function IsuRekod() {
  const [isuTerbuka, setIsuTerbuka] = useState<string | null>(null);
  const k = useKamus("belajar");
  const { lang } = useBahasa();

  return (
    <section id="isu-rekod" aria-labelledby="isu-rekod-tajuk" className="scroll-mt-20">
      <h2
        id="isu-rekod-tajuk"
        className="text-2xl font-bold text-jalur-biru sm:text-3xl"
      >
        {enJikaAda(lang, isuRekod.tajuk_en, isuRekod.tajuk)}
      </h2>
      <p className="mt-6 text-base leading-relaxed text-kelabu-600 sm:text-lg">
        {enJikaAda(lang, isuRekod.pengenalan_en, isuRekod.pengenalan)}
      </p>

      <div className="mt-4">
        {isuRekod.isu.map((isu) => {
          const terbuka = isuTerbuka === isu.id;
          return (
            <div
              key={isu.id}
              className="mb-4 rounded-2xl border border-kelabu-200 bg-white"
            >
              <button
                type="button"
                className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left"
                aria-expanded={terbuka}
                aria-controls={`isu-${isu.id}-kandungan`}
                onClick={() => setIsuTerbuka(terbuka ? null : isu.id)}
              >
                <span>
                  <span className="block text-xl font-bold text-jalur-biru">
                    {enJikaAda(lang, isu.tajuk_en, isu.tajuk)}
                  </span>
                  <span className="mt-1 block text-base text-kelabu-600">
                    {enJikaAda(
                      lang,
                      isu.kenapa_penting_en,
                      isu.kenapa_penting,
                    )}
                  </span>
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`mt-1 h-5 w-5 shrink-0 text-jalur-biru transition-transform duration-200 ${
                    terbuka ? "rotate-180" : ""
                  }`}
                  aria-hidden
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {terbuka && (
                <div
                  id={`isu-${isu.id}-kandungan`}
                  className="max-w-2xl px-5 pb-5"
                >
                  <Kicker>{k.labelApaBerlaku}</Kicker>
                  <div className="mt-2">
                    {isu.apa_yang_berlaku.map((item, i) => (
                      <ItemBerlaku
                        key={i}
                        item={item}
                        pertamaBertarikh={
                          item.tarikh !== undefined &&
                          isu.apa_yang_berlaku.findIndex((x) => x.tarikh !== undefined) === i
                        }
                      />
                    ))}
                  </div>

                  <div className="mt-6">
                    <Kicker>{k.labelRekod}</Kicker>
                    <div className="mt-2">
                      <RekodPihak isu={isu} k={k} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl bg-kelabu-50 p-5">
        <ul className="list-disc space-y-2 pl-5">
          {enJikaAda(lang, isuRekod.nota_en, isuRekod.nota).map((nota, i) => (
            <li key={i} className="text-base leading-relaxed text-kelabu-600">
              {nota}
            </li>
          ))}
          <li className="text-base leading-relaxed text-kelabu-600">
            {k.labelDikemaskini}{" "}
            {formatTarikh(isuRekod.dikemaskini, lang)}
          </li>
        </ul>
      </div>
    </section>
  );
}
