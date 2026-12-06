import type { Metadata } from "next";
import PageTitleBand from "@/components/PageTitleBand";
import KerusiSayaContent from "@/components/KerusiSayaContent";
import { T } from "@/i18n/T";

export const metadata: Metadata = {
  title: "Kerusi Saya",
};

export default function KerusiSaya() {
  return (
    <main>
      <PageTitleBand
        title={
          <>
            <T ns="kerusiSaya" k="tajukBand1" />{" "}
            <span className="bg-jalur-kuning px-2 py-0.5">
              <T ns="kerusiSaya" k="tajukBand2" />
            </span>
          </>
        }
        subtitle={<T ns="kerusiSaya" k="subtajuk" />}
      />
      <KerusiSayaContent />
    </main>
  );
}
