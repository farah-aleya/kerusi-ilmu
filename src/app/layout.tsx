import type { Metadata } from "next";
import { Titillium_Web, Oxanium } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { LanguageProvider } from "@/i18n/LanguageProvider";

const titillium = Titillium_Web({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-titillium",
});

const oxanium = Oxanium({
  subsets: ["latin"],
  weight: ["300", "800"],
  variable: "--font-oxanium",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kerusi-ilmu.vercel.app"),
  title: {
    default: "Kerusi ILMU",
    template: "%s · Kerusi ILMU",
  },
  description:
    "Platform pendidikan pengundi yang tidak berpihak untuk rakyat Malaysia berumur 16-19 tahun. Liputan semua 222 kerusi Parlimen dan ADUN setiap negeri.",
  openGraph: {
    title: "Kerusi ILMU",
    description:
      "Pendidikan pengundi yang tidak berpihak untuk rakyat Malaysia berumur 16 hingga 19 tahun.",
    url: "/",
    siteName: "Kerusi ILMU",
    locale: "ms_MY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ms" className={`${titillium.variable} ${oxanium.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-putih font-sans text-jalur-biru">
        <LanguageProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <BackToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
