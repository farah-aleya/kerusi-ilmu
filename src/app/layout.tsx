import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kerusi ILMU",
  description:
    "Platform pendidikan pengundi yang tidak berpihak untuk rakyat Malaysia berumur 16-19 tahun. Kerusi perintis: P102 Bangi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ms" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-800">
        <div className="flex-1">{children}</div>
        <footer className="border-t border-slate-200 bg-white">
          <p className="mx-auto max-w-3xl px-4 py-6 text-sm text-slate-500">
            Kerusi ILMU ialah platform pendidikan pengundi yang tidak berpihak.
            Kami tidak menyokong mana-mana parti atau calon.
          </p>
        </footer>
      </body>
    </html>
  );
}
