import Link from "next/link";
import { T } from "@/i18n/T";

export default function NotFound() {
  return (
    <main>
      <section className="bg-kelabu-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <h1 className="text-4xl font-bold leading-tight text-jalur-biru sm:text-5xl lg:text-6xl">
            <T ns="notFound" k="tajuk" />
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-kelabu-600 sm:text-lg">
            <T ns="notFound" k="teks" />
          </p>
          <Link
            href="/"
            className="mt-6 inline-block text-base font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
          >
            <T ns="notFound" k="pautan" />
          </Link>
        </div>
      </section>
    </main>
  );
}
