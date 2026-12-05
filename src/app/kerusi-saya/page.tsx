import type { Metadata } from "next";
import PageTitleBand from "@/components/PageTitleBand";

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
        subtitle="Kenali kerusi Parlimen P102 Bangi dan wakil anda."
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <p className="border border-kelabu-200 bg-putih p-6 text-sm text-kelabu-600">
          Akan datang
        </p>
      </div>
    </main>
  );
}
