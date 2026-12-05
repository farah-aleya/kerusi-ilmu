import type { Metadata } from "next";
import PageTitleBand from "@/components/PageTitleBand";

export const metadata: Metadata = {
  title: "Kuiz Kesediaan",
};

export default function Kuiz() {
  return (
    <main>
      <PageTitleBand
        title={
          <>
            Kuiz <span className="bg-jalur-kuning px-2 py-0.5">Kesediaan</span>
          </>
        }
        subtitle="Uji kesediaan anda sebagai pengundi baharu."
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <p className="border border-kelabu-200 bg-putih p-6 text-sm text-kelabu-600">
          Akan datang
        </p>
      </div>
    </main>
  );
}
