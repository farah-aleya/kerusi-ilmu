import Image from "next/image";

type LogoProps = {
  /** Warna perkataan "ILMU". */
  ilmuClassName?: string;
  size?: number;
};

export default function Logo({ ilmuClassName = "text-jalur-merah", size = 44 }: LogoProps) {
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src="/logo-kerusi.svg"
        alt="Logo kerusi Kerusi ILMU"
        width={size}
        height={size}
        priority
        className="shrink-0"
      />
      <span className="text-xl font-bold uppercase tracking-wide">
        <span className="text-jalur-biru">Kerusi</span>{" "}
        <span className={ilmuClassName}>Ilmu</span>
      </span>
    </span>
  );
}
