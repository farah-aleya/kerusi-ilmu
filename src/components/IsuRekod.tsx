"use client";

import { useState } from "react";
import data from "@/data/isu-rekod.json";
import ProfilPihak from "@/components/ProfilPihak";

type Sumber = {
  nama: string;
  url: string;
};

type BerlakuItem = {
  teks: string;
  sumber: Sumber[];
};

type RekodItem = {
  pihak: string;
  status: "rekod" | "belum_wujud" | "tiada_sumber";
  teks: string;
  sumber: Sumber[];
};

type Pihak = {
  kod: string;
  nama: string;
};

type Isu = {
  id: string;
  tajuk: string;
  kenapa_penting: string;
  apa_yang_berlaku: BerlakuItem[];
  rekod: RekodItem[];
};

type IsuRekodData = {
  tajuk: string;
  pengenalan: string;
  label_pihak: string;
  nota: string[];
  dikemaskini: string;
  pihak: Pihak[];
  isu: Isu[];
};

const isuRekod = data as IsuRekodData;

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

function formatTarikh(iso: string) {
  const [tahun, bulan, hari] = iso.split("-").map(Number);
  return `${hari} ${bulanMalay[bulan - 1]} ${tahun}`;
}

function LinkSumber({ nama, url }: Sumber) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-jalur-biru hover:underline"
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

function SenaraiSumber({ sumber }: { sumber: Sumber[] }) {
  if (sumber.length === 0) return null;
  return (
    <p className="mt-2 text-sm text-kelabu-600">
      Sumber:{" "}
      {sumber.map((s, i) => (
        <span key={s.url}>
          {i > 0 && ", "}
          <LinkSumber {...s} />
        </span>
      ))}
    </p>
  );
}

function BarisRekod({ rekod, namaPihak }: { rekod: RekodItem; namaPihak: string }) {
  return (
    <div className="mb-3 rounded-xl border border-kelabu-200 bg-white p-4">
      <p>
        <span className="font-bold">{rekod.pihak}</span>{" "}
        <span className="text-sm text-kelabu-600">{namaPihak}</span>
      </p>
      {rekod.status === "tiada_sumber" ? (
        <p className="mt-2 text-base italic text-kelabu-600">
          Tiada sumber ditemui
        </p>
      ) : (
        <>
          {rekod.status === "belum_wujud" && (
            <span className="mt-2 inline-block rounded-full border border-kelabu-200 bg-kelabu-50 px-2 py-0.5 text-xs text-kelabu-600">
              Belum ditubuhkan
            </span>
          )}
          <p
            className={
              rekod.status === "belum_wujud"
                ? "mt-2 text-base text-kelabu-600"
                : "mt-2 text-base"
            }
          >
            {rekod.teks}
          </p>
          {rekod.sumber.length > 0 && <SenaraiSumber sumber={rekod.sumber} />}
        </>
      )}
    </div>
  );
}

export default function IsuRekod() {
  const [isuTerbuka, setIsuTerbuka] = useState<string | null>(null);

  return (
    <section id="isu-rekod" aria-labelledby="isu-rekod-tajuk" className="scroll-mt-32">
      <h2
        id="isu-rekod-tajuk"
        className="text-2xl font-bold text-jalur-biru sm:text-3xl"
      >
        {isuRekod.tajuk}
      </h2>
      <p className="mt-6 text-base leading-relaxed text-kelabu-600 sm:text-lg">
        {isuRekod.pengenalan}
      </p>
      <p className="mt-4 text-sm uppercase tracking-wide text-kelabu-600">
        {isuRekod.label_pihak}
      </p>

      <ProfilPihak />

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
                    {isu.tajuk}
                  </span>
                  <span className="mt-1 block text-base text-kelabu-600">
                    {isu.kenapa_penting}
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
                  className="px-5 pb-5"
                >
                  <h3 className="font-semibold">Apa yang berlaku</h3>
                  {isu.apa_yang_berlaku.map((item, i) => (
                    <div key={i}>
                      <p className="mt-3 text-base leading-relaxed">
                        {item.teks}
                      </p>
                      {item.sumber.length > 0 && (
                        <SenaraiSumber sumber={item.sumber} />
                      )}
                    </div>
                  ))}

                  <h3 className="mt-6 font-semibold">Rekod setiap pihak</h3>
                  <div className="mt-3">
                    {isuRekod.pihak.map((pihak) => {
                      const rekod = isu.rekod.find(
                        (r) => r.pihak === pihak.kod
                      );
                      return (
                        <BarisRekod
                          key={pihak.kod}
                          rekod={
                            rekod ?? {
                              pihak: pihak.kod,
                              status: "tiada_sumber",
                              teks: "",
                              sumber: [],
                            }
                          }
                          namaPihak={pihak.nama}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl bg-kelabu-50 p-5">
        <ul className="list-disc space-y-2 pl-5">
          {isuRekod.nota.map((nota, i) => (
            <li key={i} className="text-base leading-relaxed text-kelabu-600">
              {nota}
            </li>
          ))}
          <li className="text-base leading-relaxed text-kelabu-600">
            Dikemaskini: {formatTarikh(isuRekod.dikemaskini)}
          </li>
        </ul>
      </div>
    </section>
  );
}
