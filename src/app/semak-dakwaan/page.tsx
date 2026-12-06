import type { Metadata } from "next";
import PageTitleBand from "@/components/PageTitleBand";
import SemakDakwaanTutor from "@/components/SemakDakwaanTutor";
import { T } from "@/i18n/T";

export const metadata: Metadata = {
  title: "Semak Dakwaan",
  description:
    "Pembantu AI mengajar anda CARA menyemak dakwaan tular, bukan memberi jawapan benar atau palsu.",
};

export default function SemakDakwaan() {
  return (
    <main>
      <PageTitleBand
        title={
          <>
            <T ns="semakDakwaan" k="tajukBand1" />
            <span className="bg-jalur-kuning px-2 py-0.5">
              <T ns="semakDakwaan" k="tajukBand2" />
            </span>
          </>
        }
        subtitle={<T ns="semakDakwaan" k="subtajuk" />}
      />
      <SemakDakwaanTutor />
    </main>
  );
}
