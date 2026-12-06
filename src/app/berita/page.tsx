import type { Metadata } from "next";
import Link from "next/link";
import PageTitleBand from "@/components/PageTitleBand";
import { getNewsItems } from "@/lib/news";
import { T } from "@/i18n/T";
import SenaraiBerita from "./SenaraiBerita";
import NotaBahasa from "./NotaBahasa";

export const metadata: Metadata = {
  title: "Berita",
  description: "Berita pilihan raya terkini daripada pelbagai media Malaysia.",
};

export default async function Berita() {
  const news = await getNewsItems(40, 4);

  return (
    <main>
      <PageTitleBand
        title={
          <>
            <T ns="berita" k="tajukBand1" />
            <span className="bg-jalur-kuning px-2 py-0.5">
              <T ns="berita" k="tajukBand2" />
            </span>
          </>
        }
        subtitle={<T ns="berita" k="subtajuk" />}
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
        <p className="max-w-3xl text-base leading-relaxed text-kelabu-600 sm:text-lg">
          <T ns="berita" k="disclaimer" />
        </p>
        {/* Nota bahasa tajuk, EN sahaja */}
        <NotaBahasa />
        <Link
          href="/semak-dakwaan"
          className="mt-3 inline-block text-base font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
        >
          <T ns="berita" k="pautanSemak" />
        </Link>

        <SenaraiBerita news={news} />
      </div>
    </main>
  );
}
