export type Bahasa = "bm" | "en";

// Setiap rencana dilebarkan kepada Record<string, string> supaya boleh diindeks
// dengan kunci dinamik, tetapi parameter fungsi masih menguatkuasakan "en"
// mesti ada semua kunci yang "bm" ada (dan tiada kunci lebihan).
export type RencanaKamus = Record<string, string>;

function kamusNamespace<K extends string>(
  bm: Record<K, string>,
  en: Record<K, string>,
): { bm: RencanaKamus; en: RencanaKamus } {
  return { bm, en };
}

export const kamus = {
  nav: kamusNamespace(
    {
      utama: "Utama",
      kerusiSaya: "Kerusi Saya",
      belajar: "Belajar",
      caraMengundi: "Cara Mengundi",
      semakDakwaan: "Semak Dakwaan",
      kuiz: "Kuiz",
      berita: "Berita",
      navigasiUtama: "Navigasi utama",
      navigasiMudahAlih: "Navigasi mudah alih",
      bukaMenu: "Buka menu",
      tutupMenu: "Tutup menu",
      lamanUtama: "Kerusi ILMU: Laman utama",
    },
    {
      utama: "Home",
      kerusiSaya: "My Seat",
      belajar: "Learn",
      caraMengundi: "How to Vote",
      semakDakwaan: "Check a Claim",
      kuiz: "Quiz",
      berita: "News",
      navigasiUtama: "Main navigation",
      navigasiMudahAlih: "Mobile navigation",
      bukaMenu: "Open menu",
      tutupMenu: "Close menu",
      lamanUtama: "Kerusi ILMU: Home page",
    },
  ),
  footer: kamusNamespace(
    {
      pengenalan:
        "Kerusi ILMU ialah platform pendidikan pengundi yang tidak berpihak. Kami tidak menyokong mana-mana parti atau calon.",
      belajar: "Belajar",
      semak: "Semak",
      sumberRasmi: "Sumber rasmi",
      lamanUtama: "Kerusi ILMU: Laman utama",
      hakCipta: "© 2026 Pasukan FOREFRONT · Dibina untuk ILMUcode: Jom Bina",
    },
    {
      pengenalan:
        "Kerusi ILMU is a non-partisan voter education platform. We do not support any party or candidate.",
      belajar: "Learn",
      semak: "Check",
      sumberRasmi: "Official sources",
      lamanUtama: "Kerusi ILMU: Home page",
      hakCipta: "© 2026 Team FOREFRONT · Built for ILMUcode: Jom Bina",
    },
  ),
  utama: kamusNamespace(
    {
      prLabel: "PRU16 · Semua 16 negeri",
      heroBaris1: "Undi Pertama,",
      heroDengan: "Dengan",
      heroYakin: "Yakin.",
      heroPerenggan:
        "Kenali wakil anda, faham cara mengundi, dan semak dakwaan politik sebelum percaya. Untuk belia Malaysia 16 hingga 19 tahun.",
      butangCari: "Cari Kerusi Saya",
      butangKuiz: "Ambil Kuiz",
      contohTajuk: "Contoh kerusi: P102 Bangi",
      labelKerusiParlimen: "Kerusi Parlimen",
      nilaiKerusiParlimen: "P102 Bangi, Selangor",
      labelKerusiDun: "Kerusi DUN di bawahnya",
      nilaiKerusiDun: "N25 Kajang, N26 Sungai Ramal, N27 Balakong",
      labelStatusPru: "Status PRU16",
      nilaiStatusPru: "Belum diumumkan",
      labelBubar: "Parlimen bubar automatik",
      nilaiBubar: "selewat-lewatnya 19 Disember 2027",
      nilaiBunarNota:
        "5 tahun dari sidang pertama 19 Dis 2022, Perlembagaan Persekutuan Perkara 55",
      labelUmurLayak: "Umur layak mengundi",
      nilaiUmurLayak: "18 tahun · Pendaftaran automatik",
      pautanProfil: "Lihat profil kerusi →",
      pautanCari: "Bukan di Bangi? Cari kerusi anda →",
      notaLiputan:
        "Kerusi Saya kini meliputi semua 222 kerusi Parlimen dan ADUN di setiap negeri.",
      ilustrasiAlt:
        "Ilustrasi tiga pelajar sekolah menengah Malaysia (Melayu, Cina, India) belajar tentang mengundi",
      untukSiapa1: "Untuk siapa ",
      untukSiapa2: "Kerusi ILMU?",
      umur1Tajuk: "16–17 tahun · Bersedia awal",
      umur1Teks:
        "Kenali kerusi anda dan cara pilihan raya berfungsi sebelum anda layak mengundi.",
      umur2Tajuk: "18 tahun · Pengundi baharu",
      umur2Teks:
        "Anda didaftar secara automatik. Semak status anda di MySPR Semak.",
      umur3Tajuk: "19 tahun · Undi pertama",
      umur3Teks:
        "Bandingkan calon dan semak dakwaan tular sebelum membuat keputusan.",
      langkahTajuk1: "Empat Langkah ",
      langkahTajuk2: "ke Peti Undi",
      langkah1Tajuk: "Kerusi Saya",
      langkah1Teks: "Siapa wakil anda dan apa tugasnya.",
      langkah2Tajuk: "Cara Mengundi",
      langkah2Teks: "Dari pendaftaran hingga peti undi.",
      langkah3Tajuk: "Semak Dakwaan",
      langkah3Teks: "Fakta, janji atau khabar angin?",
      langkah4Tajuk: "Kuiz Kesediaan",
      langkah4Teks: "Uji kesediaan anda sebagai pengundi.",
      ctaTajuk1: "Semak sebelum ",
      ctaTajuk2: "percaya.",
      ctaButang: "Cuba Semak Dakwaan",
    },
    {
      prLabel: "GE16 · All 16 states",
      heroBaris1: "Your First Vote,",
      heroDengan: "With",
      heroYakin: "Confidence.",
      heroPerenggan:
        "Know your representatives, understand how to vote, and check political claims before you believe them. For Malaysians aged 16 to 19.",
      butangCari: "Find My Seat",
      butangKuiz: "Take the Quiz",
      contohTajuk: "Example seat: P102 Bangi",
      labelKerusiParlimen: "Parliamentary seat",
      nilaiKerusiParlimen: "P102 Bangi, Selangor",
      labelKerusiDun: "DUN seats under it",
      nilaiKerusiDun: "N25 Kajang, N26 Sungai Ramal, N27 Balakong",
      labelStatusPru: "GE16 status",
      nilaiStatusPru: "Not announced yet",
      labelBubar: "Parliament dissolves automatically",
      nilaiBubar: "at the latest on 19 December 2027",
      nilaiBunarNota:
        "5 years from the first sitting on 19 Dec 2022, Federal Constitution Article 55",
      labelUmurLayak: "Minimum voting age",
      nilaiUmurLayak: "18 years old · Automatic registration",
      pautanProfil: "See the seat profile →",
      pautanCari: "Not in Bangi? Find your seat →",
      notaLiputan:
        "My Seat now covers all 222 Parliamentary seats and State Assembly members in every state.",
      ilustrasiAlt:
        "Illustration of three Malaysian secondary school students (Malay, Chinese, Indian) learning about voting",
      untukSiapa1: "Who is ",
      untukSiapa2: "Kerusi ILMU for?",
      umur1Tajuk: "Age 16–17 · Get ready early",
      umur1Teks:
        "Get to know your seat and how elections work before you are old enough to vote.",
      umur2Tajuk: "Age 18 · New voter",
      umur2Teks:
        "You are registered automatically. Check your status on MySPR Semak.",
      umur3Tajuk: "Age 19 · First vote",
      umur3Teks:
        "Compare candidates and check viral claims before making your choice.",
      langkahTajuk1: "Four Steps ",
      langkahTajuk2: "to the Ballot Box",
      langkah1Tajuk: "My Seat",
      langkah1Teks: "Who your representative is and what they do.",
      langkah2Tajuk: "How to Vote",
      langkah2Teks: "From registration to the ballot box.",
      langkah3Tajuk: "Check a Claim",
      langkah3Teks: "Fact, promise, or rumour?",
      langkah4Tajuk: "Readiness Quiz",
      langkah4Teks: "Test how ready you are as a voter.",
      ctaTajuk1: "Check before you ",
      ctaTajuk2: "believe.",
      ctaButang: "Try Check a Claim",
    },
  ),
};

export type KamusNamespace = keyof typeof kamus;
