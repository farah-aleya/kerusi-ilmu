"use client";

import data from "@/data/isu-rekod.json";
import { useKamus } from "@/i18n/T";
import { useBahasa } from "@/i18n/useBahasa";
import type { Bahasa, RencanaKamus } from "@/i18n/kamus";

type Sumber = {
  nama: string;
  url: string;
};

type Pihak = {
  kod: string;
  nama: string;
};

type ProfilPihakItem = {
  pihak: string;
  jenis: string;
  jenis_en?: string;
  kawasan: string | null;
  anggota: string[];
  ketua: string;
  jawatan_ketua: string;
  jawatan_ketua_en?: string;
  kerusi_pru15: number;
  sumber: Sumber[];
};

type Profil = {
  tajuk: string;
  tajuk_en?: string;
  setakat: string;
  setakat_en?: string;
  nota_kerusi: string;
  nota_kerusi_en?: string;
  nota_parti_baharu: string;
  nota_parti_baharu_en?: string;
  sumber_kerusi: Sumber[];
  senarai: ProfilPihakItem[];
};

type IsuRekodData = {
  pihak: Pihak[];
  label_pihak: string;
  label_pihak_en?: string;
  profil: Profil;
};

const { pihak, label_pihak, label_pihak_en, profil } = data as IsuRekodData;

// Guna medan _en apabila bahasa Inggeris dan medan itu ada; jika tidak,
// jatuh balas kepada medan Bahasa Melayu.
function enJikaAda<T>(lang: Bahasa, en: T | undefined, bm: T): T {
  return lang === "en" && en !== undefined ? en : bm;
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

function BarisDefinition({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-2">
      <dt className="text-sm text-kelabu-600">{label}</dt>
      <dd className="text-base">{children}</dd>
    </div>
  );
}

function KadProfil({
  item,
  namaPihak,
  label,
}: {
  item: ProfilPihakItem;
  namaPihak: string;
  label: RencanaKamus;
}) {
  const { lang } = useBahasa();
  const jenis = enJikaAda(lang, item.jenis_en, item.jenis);
  return (
    <div className="flex flex-col rounded-2xl border border-kelabu-200 bg-white p-5">
      <p className="text-xl font-bold text-jalur-biru">{item.pihak}</p>
      <p className="mt-1 text-sm text-kelabu-600">{namaPihak}</p>
      <p className="mt-2">
        <span className="inline-block rounded-full border border-kelabu-200 bg-kelabu-50 px-2 py-0.5 text-xs text-kelabu-600">
          {item.kawasan ? `${jenis} · ${item.kawasan}` : jenis}
        </span>
      </p>
      <dl className="mt-2">
        {item.anggota.length > 0 && (
          <BarisDefinition label={label.partiAnggota}>
            {item.anggota.join(", ")}
          </BarisDefinition>
        )}
        <BarisDefinition
          label={enJikaAda(lang, item.jawatan_ketua_en, item.jawatan_ketua)}
        >
          {item.ketua}
        </BarisDefinition>
        <BarisDefinition label={label.kerusiPru15}>
          {item.kerusi_pru15}
        </BarisDefinition>
      </dl>
      {item.sumber.length > 0 && (
        <p className="mt-auto pt-3 text-sm text-kelabu-600">
          {label.sumber}{" "}
          {item.sumber.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ", "}
              <LinkSumber {...s} />
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

export default function ProfilPihak() {
  const k = useKamus("belajar");
  const { lang } = useBahasa();
  return (
    <div className="mb-8">
      <p className="mt-6 text-sm uppercase tracking-wide text-kelabu-600">
        {enJikaAda(lang, label_pihak_en, label_pihak)}
      </p>
      <p className="mt-1 text-sm text-kelabu-600">
        {enJikaAda(lang, profil.setakat_en, profil.setakat)}
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pihak.map((p) => {
          const item = profil.senarai.find((s) => s.pihak === p.kod);
          if (!item) return null;
          return <KadProfil key={p.kod} item={item} namaPihak={p.nama} label={k} />;
        })}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-kelabu-600">
        {enJikaAda(lang, profil.nota_kerusi_en, profil.nota_kerusi)}{" "}
        {profil.sumber_kerusi.length > 0 && (
          <>
            {k.labelSumber}{" "}
            {profil.sumber_kerusi.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ", "}
                <LinkSumber {...s} />
              </span>
            ))}
          </>
        )}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-kelabu-600">
        {enJikaAda(lang, profil.nota_parti_baharu_en, profil.nota_parti_baharu)}
      </p>
    </div>
  );
}
