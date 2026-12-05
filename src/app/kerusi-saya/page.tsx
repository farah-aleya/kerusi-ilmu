import type { Metadata } from "next";
import PageTitleBand from "@/components/PageTitleBand";
import KerusiSayaContent from "@/components/KerusiSayaContent";

export const metadata: Metadata = {
  title: "Kerusi Saya",
};

export default function KerusiSaya() {
  return (
    <main>
      <PageTitleBand
        title={
          <>
            Kerusi <span className="bg-jalur-kuning px-2 py-0.5">Saya</span>
          </>
        }
        subtitle="Cari kerusi Parlimen dan DUN anda, dan kenali wakil anda."
      />
      <KerusiSayaContent />
    </main>
  );
}
