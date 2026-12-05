import type { Metadata } from "next";
import { Titillium_Web } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const titillium = Titillium_Web({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-titillium",
});

export const metadata: Metadata = {
  title: {
    default: "Kerusi ILMU",
    template: "%s · Kerusi ILMU",
  },
  description:
    "Platform pendidikan pengundi yang tidak berpihak untuk rakyat Malaysia berumur 16-19 tahun. Kerusi perintis: P102 Bangi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ms" className={`${titillium.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-putih font-sans text-jalur-biru">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
