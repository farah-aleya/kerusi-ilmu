import type { Metadata } from "next";
import PageTitleBand from "@/components/PageTitleBand";
import KuizKesediaan from "@/components/KuizKesediaan";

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
      <KuizKesediaan />
    </main>
  );
}
