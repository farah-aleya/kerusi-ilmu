type LogoProps = {
  /** Warna garisan ikon dan perkataan "kerusi". */
  strokeColor?: string;
  /** Warna tanda undi dan perkataan "ILMU". */
  tickColor?: string;
  /** Saiz ikon dalam piksel; teks mengekori secara berkadar (0.7x). */
  size?: number;
};

export default function Logo({
  strokeColor = "#010066",
  tickColor = "#cc0001",
  size,
}: LogoProps) {
  return (
    <span className="flex items-center gap-[10px]">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8 shrink-0 sm:h-10 sm:w-10"
        style={{ color: strokeColor, ...(size ? { width: size, height: size } : {}) }}
        aria-hidden="true"
      >
        <rect x="17" y="6" width="30" height="26" rx="5" />
        <path d="M25 19 l5 5 l9 -10" stroke={tickColor} />
        <path d="M17 32 H47 L53 38 H11 Z" />
        <path d="M14 38 V58" />
        <path d="M50 38 V58" />
        <path d="M22 38 V51" />
        <path d="M42 38 V51" />
      </svg>
      <span
        className="font-oxanium text-[22px] leading-none sm:text-[28px]"
        style={{ fontSize: size ? `calc(${size} * 0.7)` : undefined }}
      >
        <span style={{ color: strokeColor, fontWeight: 300 }}>kerusi</span>
        <span
          className="uppercase"
          style={{ color: tickColor, fontWeight: 800, letterSpacing: "0.02em" }}
        >
          ILMU
        </span>
      </span>
    </span>
  );
}
