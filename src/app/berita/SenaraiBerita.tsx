"use client";

import { useKamus } from "@/i18n/T";
import { useBahasa } from "@/i18n/useBahasa";
import type { NewsItem } from "@/lib/news";

// Nama hari dan bulan untuk label tarikh di pelayar; waktu sentiasa
// Malaysia (UTC+8) kerana publishedAt diproses dengan anjak 8 jam.
const HARI = {
  bm: ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};
const BULAN = {
  bm: [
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
  ],
  en: [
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
  ],
};

function pad2(nilai: number): string {
  return nilai.toString().padStart(2, "0");
}

// Label tarikh, masa dan kumpulan hari dikira di pelayar mengikut bahasa
// semasa; BM kekal sama dengan format sebelum ini ("Sabtu, 5 Disember 2026",
// "3:20 ptg") dan EN ("Saturday, 5 December 2026", "3:20 pm").
function label(item: NewsItem, lang: "bm" | "en") {
  const myTime = new Date(item.publishedAt + 8 * 60 * 60 * 1000);
  const tahun = myTime.getUTCFullYear();
  const bulan = myTime.getUTCMonth();
  const hari = myTime.getUTCDate();
  const hariMinggu = myTime.getUTCDay();
  const jam = myTime.getUTCHours();
  const minit = myTime.getUTCMinutes();

  const dateKey = `${tahun}-${pad2(bulan + 1)}-${pad2(hari)}`;
  const dateLabel = `${HARI[lang][hariMinggu]}, ${hari} ${BULAN[lang][bulan]} ${tahun}`;
  const jam12 = jam % 12 === 0 ? 12 : jam % 12;
  const timeLabel = `${jam12}:${pad2(minit)} ${jam < 12 ? (lang === "en" ? "am" : "pg") : lang === "en" ? "pm" : "ptg"}`;
  return { dateKey, dateLabel, timeLabel };
}

type Kumpulan = {
  dateKey: string;
  dateLabel: string;
  items: NewsItem[];
};

function kumpulanMengikutTarikh(items: NewsItem[], lang: "bm" | "en"): Kumpulan[] {
  const groups: Kumpulan[] = [];
  for (const item of items) {
    const { dateKey, dateLabel } = label(item, lang);
    const last = groups[groups.length - 1];
    if (last && last.dateKey === dateKey) {
      last.items.push(item);
    } else {
      groups.push({ dateKey, dateLabel, items: [item] });
    }
  }
  return groups;
}

export default function SenaraiBerita({ news }: { news: NewsItem[] }) {
  const k = useKamus("berita");
  const { lang } = useBahasa();
  const groups = kumpulanMengikutTarikh(news, lang);

  if (groups.length === 0) {
    return (
      <div className="mt-10 border border-kelabu-200 bg-putih p-6">
        <p className="text-base leading-relaxed text-kelabu-600">{k.kosong}</p>
        <a
          href="https://news.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-base font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
        >
          {k.pautanGoogleNews}
        </a>
      </div>
    );
  }

  return (
    <>
      {groups.map((group) => (
        <section key={group.dateKey} aria-label={group.dateLabel}>
          <h2 className="mt-10 border-b border-kelabu-200 pb-2 text-xl font-bold text-jalur-biru">
            {group.dateLabel}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <a
                key={item.link}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col border border-kelabu-200 bg-putih p-6 transition-all duration-200 hover:-translate-y-1 hover:border-jalur-biru"
              >
                <span className="text-sm font-semibold uppercase tracking-widest text-jalur-merah">
                  {item.source}
                </span>
                <h3 className="mt-3 line-clamp-3 text-lg font-semibold leading-snug text-jalur-biru">
                  {item.title}
                </h3>
                <span className="mt-auto pt-4 text-sm text-kelabu-600">
                  {label(item, lang).timeLabel}
                </span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
