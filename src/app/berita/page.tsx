import type { Metadata } from "next";
import Link from "next/link";
import PageTitleBand from "@/components/PageTitleBand";
import { getNewsItems, type NewsItem } from "@/lib/news";

export const metadata: Metadata = {
  title: "Berita",
  description: "Berita pilihan raya terkini daripada pelbagai media Malaysia.",
};

function kumpulanMengikutTarikh(items: NewsItem[]) {
  const groups: { dateKey: string; dateLabel: string; items: NewsItem[] }[] = [];
  for (const item of items) {
    const last = groups[groups.length - 1];
    if (last && last.dateKey === item.dateKey) {
      last.items.push(item);
    } else {
      groups.push({ dateKey: item.dateKey, dateLabel: item.dateLabel, items: [item] });
    }
  }
  return groups;
}

export default async function Berita() {
  const news = await getNewsItems(40, 4);
  const groups = kumpulanMengikutTarikh(news);

  return (
    <main>
      <PageTitleBand
        title={
          <>
            Berita <span className="bg-jalur-kuning px-2 py-0.5">Pilihan Raya</span>
          </>
        }
        subtitle="Tajuk berita terkini daripada pelbagai media. Dikemas kini setiap 30 minit."
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
        <p className="max-w-3xl text-base leading-relaxed text-kelabu-600 sm:text-lg">
          Tajuk berita dikumpul secara automatik daripada pelbagai media. Kerusi
          ILMU tidak menyunting atau menyokong mana-mana kandungan. Sentiasa
          baca sumber asal.
        </p>
        <Link
          href="/semak-dakwaan"
          className="mt-3 inline-block text-base font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
        >
          Ragu-ragu dengan sesuatu dakwaan? Semak di sini →
        </Link>

        {groups.length === 0 ? (
          <div className="mt-10 border border-kelabu-200 bg-putih p-6">
            <p className="text-base leading-relaxed text-kelabu-600">
              Berita tidak dapat dimuatkan sekarang. Cuba lagi sebentar.
            </p>
            <a
              href="https://news.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-base font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
            >
              Layari Google News →
            </a>
          </div>
        ) : (
          groups.map((group) => (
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
                      {item.timeLabel}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </main>
  );
}
