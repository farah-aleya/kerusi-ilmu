import type { Metadata } from "next";
import PageTitleBand from "@/components/PageTitleBand";
import SemakDakwaanTutor from "@/components/SemakDakwaanTutor";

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
            Semak <span className="bg-jalur-kuning px-2 py-0.5">Dakwaan</span>
          </>
        }
        subtitle="Fakta, janji atau khabar angin? Semak sebelum percaya."
      />
      <SemakDakwaanTutor />
    </main>
  );
}
