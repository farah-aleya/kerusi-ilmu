import type { Metadata } from "next";
import PageTitleBand from "@/components/PageTitleBand";
import KuizKesediaan from "@/components/KuizKesediaan";
import { T } from "@/i18n/T";

export const metadata: Metadata = {
  title: "Kuiz Kesediaan",
};

export default function Kuiz() {
  return (
    <main>
      <PageTitleBand
        title={
          <>
            <T ns="kuiz" k="tajukBand1" />
            <span className="bg-jalur-kuning px-2 py-0.5">
              <T ns="kuiz" k="tajukBand2" />
            </span>
          </>
        }
        subtitle={<T ns="kuiz" k="subtajuk" />}
      />
      <KuizKesediaan />
    </main>
  );
}
