import { cacheLife } from "next/cache";
import Parser from "rss-parser";

const NEWS_URL =
  "https://news.google.com/rss/search?q=SPR+OR+%22pengundi+muda%22+OR+Undi18+OR+%22daftar+pemilih%22+OR+%22pendaftaran+pemilih%22+OR+PRU16&hl=ms&gl=MY&ceid=MY:ms";

const MAX_ITEMS = 9;
const MAX_PER_SOURCE = 2;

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
  relativeDate: string;
};

export async function getNewsItems(): Promise<NewsItem[]> {
  "use cache";
  // Berita dikemas kini setiap 30 minit.
  cacheLife({ stale: 300, revalidate: 1800, expire: 3600 });

  try {
    const parser = new Parser<Record<string, unknown>, RssItem>({
      customFields: { item: ["source"] },
    });
    const feed = await parser.parseURL(NEWS_URL);

    const counts = new Map<string, number>();
    const items: NewsItem[] = [];

    for (const entry of feed.items ?? []) {
      if (!entry.title || !entry.link) continue;
      const rawSource = entry.source;
      const sourceName =
        typeof rawSource === "string"
          ? rawSource
          : (rawSource?.title ?? rawSource?._ ?? "");
      const source = sourceName.trim() || "Sumber tidak diketahui";
      const used = counts.get(source) ?? 0;
      if (used >= MAX_PER_SOURCE) continue;
      counts.set(source, used + 1);
      // Tajuk RSS Google News berakhiran " - Sumber"; buang supaya tidak berganda.
      const title = entry.title.replace(new RegExp(` - ${escapeRegExp(source)}$`), "");
      const publishedAt = entry.pubDate ? new Date(entry.pubDate).getTime() : 0;
      items.push({
        title,
        link: entry.link,
        source,
        relativeDate: relativeTimeInMs(publishedAt),
      });
      if (items.length >= MAX_ITEMS) break;
    }

    return items;
  } catch {
    return [];
  }
}

// Dipanggil dalam skop "use cache" supaya Date.now() stabil semasa prerender.
function relativeTimeInMs(publishedAt: number): string {
  if (!publishedAt) return "";
  const diffMs = Date.now() - publishedAt;
  if (diffMs < 0) return "";
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "baru sahaja";
  if (minutes < 60) return `${minutes} minit lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} hari lalu`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `${weeks} minggu lalu`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} bulan lalu`;
  const years = Math.floor(days / 365);
  return `${years} tahun lalu`;
}
