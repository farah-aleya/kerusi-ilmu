"use client";

import Image from "next/image";
import { useKamus } from "@/i18n/T";

export default function IlustrasiPelajar() {
  const kamus = useKamus("utama");

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[360px] lg:max-w-[520px]">
      <div
        aria-hidden
        className="absolute inset-0 rounded-full bg-kelabu-50"
      />
      <div
        aria-hidden
        className="absolute inset-[12%] rounded-full border-2 border-dashed border-kelabu-200"
      />
      <div
        aria-hidden
        className="absolute top-[6%] right-[6%] h-10 w-10 rotate-12 bg-jalur-kuning"
      />
      <div
        aria-hidden
        className="absolute bottom-[6%] left-[6%] h-4 w-4 rounded-full bg-jalur-merah"
      />
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        <Image
          src="/pelajar.svg"
          alt={kamus.ilustrasiAlt}
          width={520}
          height={433}
          priority
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
