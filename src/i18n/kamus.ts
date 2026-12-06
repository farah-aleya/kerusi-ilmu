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
  kerusiSaya: kamusNamespace(
    {
      tajukBand1: "Kerusi",
      tajukBand2: "Saya",
      subtajuk: "Cari kerusi Parlimen dan DUN anda, dan kenali wakil anda.",
      cariTajuk1: "Cari ",
      cariTajuk2: "kerusi anda",
      cariPerenggan:
        "Pilih negeri anda, kemudian kerusi parlimen anda mengikut alamat dalam MyKad. Tiada data disimpan.",
      labelPoskod: "Cari dengan poskod",
      placeholderPoskod: "Contoh: 43000",
      ariaPoskod: "Poskod",
      butangCari: "Cari",
      ralatPoskod: "Masukkan 5 digit poskod.",
      pilihPeta: "Atau pilih negeri pada peta di bawah.",
      ralatMuatPoskod: "Carian poskod tidak dapat dimuatkan. Cuba lagi.",
      kemungkinanKerusi: "Kemungkinan kerusi Parlimen anda:",
      palingMungkin: "Paling mungkin",
      sahkanMyspr: "Sahkan di MySPR Semak",
      semakMyspr: "semak di MySPR Semak",
      poskodTiada1: "Poskod ",
      poskodTiada2: " tiada dalam data kami. Pilih negeri pada peta atau ",
      negeriPlaceholder: "Pilih negeri…",
      labelSenarai: "Atau pilih daripada senarai",
      butangLihatKerusi: "Lihat kerusi",
      notaLiputan:
        "Liputan semua 16 negeri. Carian kawasan rumah tersedia untuk P102 Bangi.",
      tajukKerusi1: "Kerusi Parlimen di ",
      kerusiKosongBuatMasaIni: "Kerusi kosong buat masa ini",
      perintis: "Perintis",
      sumberSenaraiMp:
        "Sumber: senarai Ahli Dewan Rakyat Parlimen ke-15 (Wikipedia), disemak 5 Disember 2026. Mungkin terdapat perubahan; rujuk ",
      tajukDun1: "Pilih DUN anda di ",
      labelKawasan: "Tak pasti DUN anda? Pilih kawasan rumah:",
      kawasanPlaceholder: "Pilih kawasan…",
      kawasanTiada: "Kawasan saya tiada dalam senarai",
      sumberKawasan:
        "Sumber: senarai daerah mengundi P102 Bangi, Warta Persekutuan 18 Julai 2023 (53 daripada 62 daerah mengundi). Senarai tidak lengkap.",
      takPastiMyspr: "Tak pasti? Semak di MySPR Semak.",
      butangSemakMyspr: "Semak di MySPR Semak",
      kawasanLuar:
        "Kawasan anda mungkin di luar P102 Bangi (contohnya Semenyih di bawah P101 Hulu Langat), atau tiada dalam senarai kami. Semak kerusi sebenar anda di MySPR Semak.",
      wakilTajuk1: "Siapa wakil ",
      wakilTajuk2: "anda?",
      mpAnda: "Ahli Parlimen anda · ",
      adunAnda: "ADUN anda · ",
      mesejPilihNegeri: "Pilih negeri anda di atas untuk mula.",
      mesejPilihKerusi:
        "Pilih kerusi parlimen anda di atas untuk melihat wakil anda.",
      mesejPilihDun: "Pilih DUN anda di atas untuk melihat wakil anda.",
      kerusiKosong: "Kerusi kosong",
      sumber: "Sumber: ",
      dalamAngka: "Dalam Angka",
      perkara: "Perkara",
      nilai: "Nilai",
      sumberTajuk: "Sumber",
      angkaPenduduk: "Penduduk",
      angkaKeluasan: "Keluasan",
      angkaPengundi: "Pengundi berdaftar",
      angkaPengundiMuda: "Pengundi muda (18 hingga 29 tahun)",
      angkaKerusiDun: "Kerusi DUN",
      angkaUmur: "Umur layak mengundi",
      angkaUmurNilai: "18 tahun",
      angkaPendaftaran: "Pendaftaran pemilih",
      angkaPendaftaranNilai: "Automatik",
      tiadaData: "Tiada data",
      tiadaDun: "Tiada DUN",
      dunBubar: "DUN dibubarkan, PRN 12 Disember 2026",
      catatanMpSahaja: "Ahli Parlimen sahaja",
      sumberDosm: "DOSM, Banci 2020",
      sumberSpr15: "SPR, PRU15 (2022)",
      sumberWarta: "Warta SPR",
      sumberSpr: "SPR",
      butangSeterusnya: "Seterusnya: Belajar tentang wakil dan calon →",
    },
    {
      tajukBand1: "My",
      tajukBand2: "Seat",
      subtajuk:
        "Find your Parliament and State Assembly seats, and get to know your representatives.",
      cariTajuk1: "Find ",
      cariTajuk2: "your seat",
      cariPerenggan:
        "Choose your state, then your parliamentary seat based on the address in your MyKad. No data is stored.",
      labelPoskod: "Search by postcode",
      placeholderPoskod: "Example: 43000",
      ariaPoskod: "Postcode",
      butangCari: "Search",
      ralatPoskod: "Enter a 5-digit postcode.",
      pilihPeta: "Or pick a state on the map below.",
      ralatMuatPoskod: "Postcode search could not be loaded. Try again.",
      kemungkinanKerusi: "Your likely Parliament seat:",
      palingMungkin: "Most likely",
      sahkanMyspr: "Confirm on MySPR Semak",
      semakMyspr: "check on MySPR Semak",
      poskodTiada1: "Postcode ",
      poskodTiada2: " is not in our data. Pick a state on the map or ",
      negeriPlaceholder: "Choose a state…",
      labelSenarai: "Or choose from the list",
      butangLihatKerusi: "View seats",
      notaLiputan:
        "Coverage of all 16 states. Home-area lookup is available for P102 Bangi.",
      tajukKerusi1: "Parliament seats in ",
      kerusiKosongBuatMasaIni: "Seat currently vacant",
      perintis: "Pioneer",
      sumberSenaraiMp:
        "Source: list of MPs of the 15th Parliament (Wikipedia), checked 5 December 2026. Changes are possible; see ",
      tajukDun1: "Choose your State Assembly seat in ",
      labelKawasan: "Not sure of your DUN? Pick your home area:",
      kawasanPlaceholder: "Pick an area…",
      kawasanTiada: "My area is not in the list",
      sumberKawasan:
        "Source: list of polling districts for P102 Bangi, Federal Gazette 18 July 2023 (53 of 62 polling districts). The list is incomplete.",
      takPastiMyspr: "Not sure? Check on MySPR Semak.",
      butangSemakMyspr: "Check on MySPR Semak",
      kawasanLuar:
        "Your area may be outside P102 Bangi (for example Semenyih under P101 Hulu Langat), or not in our list. Check your actual seat on MySPR Semak.",
      wakilTajuk1: "Who is your ",
      wakilTajuk2: "representative?",
      mpAnda: "Your MP · ",
      adunAnda: "Your ADUN · ",
      mesejPilihNegeri: "Choose your state above to begin.",
      mesejPilihKerusi:
        "Choose your parliamentary seat above to see your representative.",
      mesejPilihDun:
        "Choose your State Assembly seat above to see your representative.",
      kerusiKosong: "Vacant seat",
      sumber: "Source: ",
      dalamAngka: "In Numbers",
      perkara: "Item",
      nilai: "Value",
      sumberTajuk: "Source",
      angkaPenduduk: "Population",
      angkaKeluasan: "Area",
      angkaPengundi: "Registered voters",
      angkaPengundiMuda: "Young voters (18 to 29)",
      angkaKerusiDun: "State Assembly seats",
      angkaUmur: "Voting age",
      angkaUmurNilai: "18 years old",
      angkaPendaftaran: "Voter registration",
      angkaPendaftaranNilai: "Automatic",
      tiadaData: "No data",
      tiadaDun: "No State Assembly",
      dunBubar: "State Assembly dissolved, state election 12 December 2026",
      catatanMpSahaja: "MPs only",
      sumberDosm: "DOSM, Census 2020",
      sumberSpr15: "SPR, GE15 (2022)",
      sumberWarta: "SPR Gazette",
      sumberSpr: "SPR",
      butangSeterusnya: "Next: Learn about representatives and candidates →",
    },
  ),
  peta: kamusNamespace(
    {
      zumMasuk: "Zum masuk",
      zumKeluar: "Zum keluar",
      seluruh: "Seluruh Malaysia",
      legenda1:
        "Ahli Parlimen dan ADUN (atau Ahli Parlimen sahaja di Wilayah Persekutuan)",
      legenda2: "Ahli Parlimen sahaja (DUN Sarawak dibubarkan)",
      bendera: "Bendera ",
    },
    {
      zumMasuk: "Zoom in",
      zumKeluar: "Zoom out",
      seluruh: "All of Malaysia",
      legenda1: "MPs and ADUNs (or MPs only in the Federal Territories)",
      legenda2: "MPs only (Sarawak State Assembly dissolved)",
      bendera: "Flag of ",
    },
  ),
};

export type KamusNamespace = keyof typeof kamus;

// Templat ayat yang bergantung pada nilai (nombor atau teks data). BM dan EN
// menerima hujah sama; EN memilih singular/plural yang betul.
function templatKamus<A extends unknown[]>(
  bm: (...hujah: A) => string,
  en: (...hujah: A) => string,
): { bm: (...hujah: A) => string; en: (...hujah: A) => string } {
  return { bm, en };
}

export const templat = {
  // "{n} kerusi Parlimen{catatan}"
  kerusiParlimenNegeri: templatKamus(
    (n: number, catatan: string) => `${n} kerusi Parlimen${catatan}`,
    (n: number, catatan: string) =>
      `${n} ${n === 1 ? "Parliament seat" : "Parliament seats"}${catatan}`,
  ),
  // " · {d} DUN"
  catatanDun: templatKamus(
    (d: number) => ` · ${d} DUN`,
    (d: number) =>
      ` · ${d} ${d === 1 ? "State Assembly seat" : "State Assembly seats"}`,
  ),
  // "({n} kerusi)"
  kiraKerusi: templatKamus(
    (n: number) => `(${n} kerusi)`,
    (n: number) => `(${n} ${n === 1 ? "seat" : "seats"})`,
  ),
  // "{catatan} atas tiket {tiket}"
  atasTiket: templatKamus(
    (catatan: string, tiket: string) => `${catatan} atas tiket ${tiket}`,
    (catatan: string, tiket: string) =>
      `${catatan} on the ticket of ${tiket}`,
  ),
};

export type TemplatKunci = keyof typeof templat;

// Nama negeri untuk paparan sahaja; nilai asal kekal untuk pemadanan data.
const NAMA_NEGERI_EN: Record<string, string> = {
  "Pulau Pinang": "Penang",
  "WP Kuala Lumpur": "FT Kuala Lumpur",
  "WP Putrajaya": "FT Putrajaya",
  "WP Labuan": "FT Labuan",
};

export function paparNegeri(negeri: string, lang: Bahasa): string {
  if (lang === "en") return NAMA_NEGERI_EN[negeri] ?? negeri;
  return negeri;
}
