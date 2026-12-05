import { cacheLife } from "next/cache";
import Parser from "rss-parser";

const NEWS_URL =
  "https://news.google.com/rss/search?q=SPR+OR+%22pengundi+muda%22+OR+Undi18+OR+%22daftar+pemilih%22+OR+%22pendaftaran+pemilih%22+OR+PRU16+OR+%22pilihan+raya%22&hl=ms&gl=MY&ceid=MY:ms";

// Nama hari dan bulan dalam bahasa Melayu (zon waktu Malaysia, UTC+8, tanpa jimat waktu siang).
const HARI = ["Ahad", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu"];
const BULAN = [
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

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

type RssItem = {
  title?: string;
  link?: string;
  pubDate?: string;
  // Google News meletakkan nama media dalam tag <source> pada setiap item.
  source?: string | { title?: string; _: string };
};

export type NewsItem = {
  title: string;
  link: string;
  source: string;
  publishedAt: number;
  dateKey: string;
  dateLabel: string;
  timeLabel: string;
};

function pad2(value: number): string {
  return value.toString().padStart(2, "0");
}

function formatTarikh(publishedAt: number): {
  dateKey: string;
  dateLabel: string;
  timeLabel: string;
} {
  // Anjak 8 jam ke hadapan supaya getUTC* memberi waktu Malaysia.
  const myTime = new Date(publishedAt + 8 * 60 * 60 * 1000);
  const year = myTime.getUTCFullYear();
  const month = myTime.getUTCMonth();
  const day = myTime.getUTCDate();
  const weekday = myTime.getUTCDay();
  const hour = myTime.getUTCHours();
  const minute = myTime.getUTCMinutes();

  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  const suffix = hour < 12 ? "pg" : "ptg";

  return {
    dateKey: `${year}-${pad2(month + 1)}-${pad2(day)}`,
    dateLabel: `${HARI[weekday]}, ${day} ${BULAN[month]} ${year}`,
    timeLabel: `${hour12}:${pad2(minute)} ${suffix}`,
  };
}

export async function getNewsItems(
  limit: number = 9,
  maxPerSource: number = 2,
): Promise<NewsItem[]> {
  "use cache";
  // Berita dikemas kini setiap 30 minit.
  cacheLife({ stale: 300, revalidate: 1800, expire: 3600 });

  try {
    const parser = new Parser<Record<string, unknown>, RssItem>({
      customFields: { item: ["source"] },
    });
    const feed = await parser.parseURL(NEWS_URL);

    const parsed: NewsItem[] = [];
    for (const entry of feed.items ?? []) {
      if (!entry.title || !entry.link) continue;
      const publishedAt = entry.pubDate ? new Date(entry.pubDate).getTime() : NaN;
      if (!Number.isFinite(publishedAt)) continue;
      const rawSource = entry.source;
      const sourceName =
        typeof rawSource === "string"
          ? rawSource
          : (rawSource?.title ?? rawSource?._ ?? "");
      const source = sourceName.trim() || "Sumber tidak diketahui";
      // Tajuk RSS Google News berakhiran " - Sumber"; buang supaya tidak berganda.
      const title = entry.title.replace(new RegExp(` - ${escapeRegExp(source)}$`), "");
      parsed.push({
        title,
        link: entry.link,
        source,
        publishedAt,
        ...formatTarikh(publishedAt),
      });
    }

    parsed.sort((a, b) => b.publishedAt - a.publishedAt);

    const counts = new Map<string, number>();
    const items: NewsItem[] = [];
    for (const item of parsed) {
      const used = counts.get(item.source) ?? 0;
      if (used >= maxPerSource) continue;
      counts.set(item.source, used + 1);
      items.push(item);
      if (items.length >= limit) break;
    }

    return items;
  } catch {
    return [];
  }
}
