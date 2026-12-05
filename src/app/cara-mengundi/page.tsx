import type { Metadata } from "next";
import Link from "next/link";
import PageTitleBand from "@/components/PageTitleBand";

export const metadata: Metadata = {
  title: "Cara Mengundi",
};

const langkah = [
  {
    title: "Umur 18: anda didaftar secara automatik",
    description:
      "Warganegara berumur 18 tahun ke atas dengan rekod lengkap di JPN didaftarkan sebagai pemilih oleh SPR tanpa perlu memohon.",
  },
  {
    title: "Semak status anda",
    description:
      "Rekod pemilih baharu diproses melalui daftar pemilih bulanan SPR sebelum muncul di MySPR Semak. Semak melalui aplikasi atau laman MySPR Semak atau talian SPR 03-8892 7218.",
  },
  {
    title: "Pastikan alamat MyKad anda betul",
    description:
      "Tempat mengundi ditentukan oleh alamat dalam rekod JPN. Jika berpindah, kemas kini alamat MyKad anda di JPN.",
  },
  {
    title: "Sebelum hari mengundi",
    description:
      "Semak pusat mengundi, saluran dan nombor siri anda di MySPR Semak. Kenali calon yang disahkan SPR di kawasan anda.",
  },
  {
    title: "Pada hari mengundi",
    description:
      "Bawa MyKad asal. Beratur di saluran anda. Pegawai SPR akan menyemak identiti anda dan mencalit dakwat kekal pada jari.",
  },
  {
    title: "Mengundi",
    description:
      "Terima kertas undi, pangkah (X) untuk SATU calon sahaja di dalam petak, lipat kertas undi dan masukkan ke dalam peti undi. Jangan ambil gambar kertas undi anda.",
  },
];

const calonContoh = [
  { nama: "Calon A", undi: 4200, peratus: 42, barClass: "bg-jalur-biru" },
  { nama: "Calon B", undi: 3900, peratus: 39, barClass: "bg-jalur-kuning" },
  { nama: "Calon C", undi: 1900, peratus: 19, barClass: "bg-jalur-merah" },
];

export default function CaraMengundi() {
  return (
    <main>
      <PageTitleBand
        title={
          <>
            Cara <span className="bg-jalur-kuning px-2 py-0.5">Mengundi</span>
          </>
        }
        subtitle="Dari pendaftaran hingga ke peti undi, langkah demi langkah."
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Langkah mengundi */}
        <section aria-labelledby="langkah-mengundi">
          <h2
            id="langkah-mengundi"
            className="text-2xl font-bold text-jalur-biru sm:text-3xl"
          >
            Enam langkah <span className="text-jalur-merah">menjadi pengundi</span>
          </h2>
          <ol className="mt-8 space-y-0">
            {langkah.map((step, i) => (
              <li key={step.title} className="relative flex gap-6 pb-8">
                {i < langkah.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-12 left-6 h-[calc(100%-3rem)] w-0.5 bg-kelabu-200"
                  />
                )}
                <span className="w-12 shrink-0 text-left text-4xl font-bold text-jalur-merah sm:text-5xl">
                  {i + 1}
                </span>
                <div className="border border-kelabu-200 bg-putih p-5 shadow-[6px_6px_0_0_#E5E7EB] sm:p-6">
                  <h3 className="text-xl font-bold text-jalur-biru sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-base leading-relaxed text-kelabu-600 sm:text-lg">
            Semak status anda di{" "}
            <a
              href="https://mysprsemak.spr.gov.my"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
            >
              MySPR Semak
            </a>{" "}
            atau talian SPR 03-8892 7218.
          </p>
        </section>

        {/* Bagaimana kerusi dimenangi? */}
        <section aria-labelledby="kerusi-dimenangi" className="mt-12">
          <h2
            id="kerusi-dimenangi"
            className="text-2xl font-bold text-jalur-biru sm:text-3xl"
          >
            Bagaimana kerusi <span className="text-jalur-merah">dimenangi?</span>
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Card 1: Undi terbanyak menang */}
            <div className="border border-kelabu-200 bg-putih p-6 shadow-[6px_6px_0_0_#E5E7EB] sm:p-8">
              <h3 className="text-lg font-bold text-jalur-biru sm:text-xl">
                Undi terbanyak menang
              </h3>
              <p className="mt-3 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                Malaysia menggunakan sistem first-past-the-post. Calon dengan
                undi paling banyak di sesuatu kawasan menang kerusi itu,
                walaupun kurang daripada separuh jumlah undi.
              </p>

              <div className="mt-6 border border-kelabu-200 bg-kelabu-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-jalur-merah">
                  Contoh rekaan
                </p>
                <div className="mt-4 space-y-4">
                  {calonContoh.map((calon) => (
                    <div key={calon.nama}>
                      <div className="flex items-baseline justify-between text-base">
                        <span className="font-semibold text-jalur-biru">
                          {calon.nama}
                        </span>
                        <span className="text-kelabu-600">
                          {calon.undi.toLocaleString("ms-MY")} undi
                        </span>
                      </div>
                      <div className="mt-1.5 h-6 w-full bg-kelabu-200">
                        <div
                          className={`h-full ${calon.barClass}`}
                          style={{ width: `${calon.peratus}%` }}
                          role="img"
                          aria-label={`${calon.nama}: ${calon.undi} undi (${calon.peratus}%)`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-base font-semibold text-jalur-biru">
                  Calon A menang dengan 42% undi.
                </p>
              </div>
            </div>

            {/* Card 2: Membentuk kerajaan */}
            <div className="border border-kelabu-200 bg-putih p-6 shadow-[6px_6px_0_0_#E5E7EB] sm:p-8">
              <h3 className="text-lg font-bold text-jalur-biru sm:text-xl">
                Membentuk kerajaan
              </h3>
              <p className="mt-3 text-base leading-relaxed text-kelabu-600 sm:text-lg">
                Dewan Rakyat ada 222 kerusi. Parti atau gabungan yang mendapat
                sokongan sekurang-kurangnya 112 Ahli Parlimen boleh membentuk
                kerajaan.
              </p>

              <div className="mt-6">
                <div className="relative h-8 w-full bg-jalur-biru">
                  <div
                    className="absolute top-0 left-[50.45%] h-full w-0.5 bg-jalur-kuning"
                    aria-hidden
                  />
                </div>
                <div className="relative mt-1 h-4 text-xs text-kelabu-600">
                  <span className="absolute left-0">0</span>
                  <span className="absolute left-1/2 -translate-x-1/2 font-semibold text-jalur-biru">
                    112 kerusi
                  </span>
                  <span className="absolute right-0">222</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-kelabu-600">
                  Bar biru menunjukkan kesemua 222 kerusi Dewan Rakyat. Garis
                  kuning menandakan majoriti mudah: 112 kerusi.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/kuiz"
              className="inline-block bg-jalur-biru px-7 py-3.5 text-center text-sm font-semibold uppercase tracking-wide text-putih transition-colors hover:bg-[#000080]"
            >
              Uji diri anda di kuiz
            </Link>
            <a
              href="https://www.spr.gov.my"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-jalur-biru underline decoration-jalur-merah decoration-2 underline-offset-4 transition-colors hover:text-jalur-merah"
            >
              Panduan rasmi SPR
            </a>
          </div>
        </section>

        <p className="mt-12 border-t border-kelabu-200 pt-6 text-sm text-kelabu-600">
          Maklumat disemak pada 5 Disember 2026. Sentiasa rujuk sumber rasmi
          SPR.
        </p>
      </div>
    </main>
  );
}
