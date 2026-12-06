export type Bahasa = "bm" | "en";

// Setiap rencana dilebarkan kepada Record<string, string | string[]> supaya
// boleh diindeks dengan kunci dinamik, tetapi parameter fungsi masih
// menguatkuasakan "en" mesti ada semua kunci yang "bm" ada (dan tiada kunci
// lebihan). string[] untuk senarai pilihan jawapan kuiz.
export type RencanaKamus = Record<string, string | string[]>;

function kamusNamespace<K extends string>(
  bm: Record<K, string | string[]>,
  en: Record<K, string | string[]>,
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
      keAtas: "Kembali ke atas",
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
      keAtas: "Back to top",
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
  belajar: kamusNamespace(
    {
      tajukBand: "Belajar",
      subtajuk: "Faham peranan wakil rakyat dan cara menilai calon.",
      kerjaTajuk1: "Apa kerja ",
      kerjaTajuk2: "Ahli Parlimen?",
      tugas1Tajuk: "Membuat undang-undang",
      tugas1Teks: "Membahas dan mengundi rang undang-undang di Dewan Rakyat.",
      tugas2Tajuk: "Meluluskan belanjawan",
      tugas2Teks: "Membahas dan mengundi Belanjawan negara.",
      tugas3Tajuk: "Menyoal kerajaan",
      tugas3Teks: "Bertanya soalan kepada menteri dalam sidang Parlimen.",
      tugas4Tajuk: "Mewakili rakyat kawasan",
      tugas4Teks: "Mendengar masalah penduduk melalui pusat khidmat.",
      vsTajuk1: "Ahli Parlimen ",
      vsTajuk2: "vs ADUN",
      vsKolumPerkara: "Perkara",
      vsKolumAp: "Ahli Parlimen",
      vsKolumAdun: "ADUN",
      vsBarisDewan: "Dewan",
      vsDewanAp: "Dewan Rakyat",
      vsDewanAdun: "Dewan Undangan Negeri (DUN) negeri anda",
      vsNotaWp:
        "WP Kuala Lumpur, Putrajaya dan Labuan tiada DUN, jadi penduduknya hanya memilih Ahli Parlimen.",
      vsBarisPeringkat: "Peringkat",
      vsPeringkatAp: "Persekutuan",
      vsPeringkatAdun: "Negeri",
      vsBarisDipilih: "Dipilih dalam",
      vsDipilihAp: "Pilihan Raya Umum",
      vsDipilihAdun: "Pilihan Raya Negeri",
      vsBarisContoh: "Contoh isu",
      vsContohAp: "Pertahanan, pendidikan, cukai persekutuan",
      vsContohAdun: "Tanah, kerajaan tempatan, hal ehwal agama Islam negeri",
      pilihTajuk1: "Apa yang anda pilih dalam ",
      pilihTajuk2: "PRU16?",
      kenaliTajuk1: "Kenali ",
      kenaliTajuk2: "pihak",
      pilihTeks:
        "Dalam PRU16, kertas undi Parlimen memilih Ahli Parlimen kawasan anda. Pilihan raya DUN pula ikut negeri: ada negeri yang mengadakannya serentak dengan PRU, ada yang berasingan (contohnya Selangor, kali terakhir Ogos 2023). Jika serentak, anda akan menerima dua kertas undi: satu untuk Parlimen, satu untuk DUN. Semak negeri anda di Kerusi Saya.",
      calonTajuk1: "Bandingkan ",
      calonTajuk2: "Calon",
      calonNotaKunci:
        "Dibuka selepas SPR mengesahkan calon pada hari penamaan calon PRU16.",
      calonSoalanTajuk: "Soalan untuk menilai mana-mana calon",
      calonSoalan1: "Apa rekod kerja sebenar beliau (bukan janji)?",
      calonSoalan2: "Apakah cadangan beliau untuk isu yang penting kepada anda?",
      calonSoalan3:
        "Adakah dakwaan tentang beliau mempunyai sumber asal dan tarikh?",
      calonSoalan4:
        "Adakah beliau calon yang disahkan SPR, atau hanya disebut-sebut?",
      calonSoalan5:
        "Isu mana paling penting bagi anda: kos sara hidup, pendidikan, pekerjaan, alam sekitar, pengangkutan?",
      butangSeterusnya: "Seterusnya: Cara Mengundi →",
      labelApaBerlaku: "Apa yang berlaku",
      labelRekod: "Rekod setiap pihak",
      labelSumber: "Sumber: ",
      labelSumberRingkas: "Sumber",
      labelBelumWujud: "Belum wujud semasa peristiwa ini",
      labelTiadaRekod: "Tiada rekod bersumber ditemui",
      pillBelumWujud: "Belum wujud",
      pillTiadaSumber: "Tiada sumber",
      labelDikemaskini: "Dikemaskini:",
      labelPartiAnggota: "Parti anggota",
      labelKerusiPru15: "Kerusi Parlimen PRU15",
    },
    {
      tajukBand: "Learn",
      subtajuk: "Understand what representatives do and how to judge candidates.",
      kerjaTajuk1: "What does an ",
      kerjaTajuk2: "MP do?",
      tugas1Tajuk: "Making laws",
      tugas1Teks: "Debating and voting on bills in the Dewan Rakyat.",
      tugas2Tajuk: "Approving the budget",
      tugas2Teks: "Debating and voting on the national Budget.",
      tugas3Tajuk: "Questioning the government",
      tugas3Teks: "Asking ministers questions during Parliament sittings.",
      tugas4Tajuk: "Representing constituents",
      tugas4Teks: "Hearing residents' problems through service centres.",
      vsTajuk1: "MP ",
      vsTajuk2: "vs ADUN",
      vsKolumPerkara: "Item",
      vsKolumAp: "MP",
      vsKolumAdun: "ADUN",
      vsBarisDewan: "Chamber",
      vsDewanAp: "Dewan Rakyat",
      vsDewanAdun: "Your state's State Assembly (DUN)",
      vsNotaWp:
        "WP Kuala Lumpur, Putrajaya and Labuan have no State Assembly, so residents only elect an MP.",
      vsBarisPeringkat: "Level",
      vsPeringkatAp: "Federal",
      vsPeringkatAdun: "State",
      vsBarisDipilih: "Elected in",
      vsDipilihAp: "General Election",
      vsDipilihAdun: "State Election",
      vsBarisContoh: "Example issues",
      vsContohAp: "Defence, education, federal tax",
      vsContohAdun: "Land, local government, state Islamic affairs",
      pilihTajuk1: "What do you choose in ",
      pilihTajuk2: "GE16?",
      kenaliTajuk1: "Get to know the ",
      kenaliTajuk2: "parties",
      pilihTeks:
        "In GE16, the Parliament ballot elects the MP for your area. State Assembly elections depend on the state: some hold them at the same time as the GE, others separately (for example Selangor, last held in August 2023). If they are held together, you get two ballot papers: one for Parliament, one for the DUN. Check your state on My Seat.",
      calonTajuk1: "Compare ",
      calonTajuk2: "Candidates",
      calonNotaKunci:
        "Opens after SPR confirms the candidates on nomination day for GE16.",
      calonSoalanTajuk: "Questions for judging any candidate",
      calonSoalan1: "What is their actual track record (not promises)?",
      calonSoalan2:
        "What are their proposals on the issues that matter to you?",
      calonSoalan3:
        "Do claims about them have an original source and a date?",
      calonSoalan4:
        "Are they an SPR-confirmed candidate, or only mentioned in talk?",
      calonSoalan5:
        "Which issue matters most to you: cost of living, education, jobs, the environment, transport?",
      butangSeterusnya: "Next: How to Vote →",
      labelApaBerlaku: "What happened",
      labelRekod: "Each side's record",
      labelSumber: "Source: ",
      labelSumberRingkas: "Source",
      labelBelumWujud: "Did not exist yet at the time",
      labelTiadaRekod: "No sourced record found",
      pillBelumWujud: "Not yet formed",
      pillTiadaSumber: "No source",
      labelDikemaskini: "Updated:",
      labelPartiAnggota: "Member parties",
      labelKerusiPru15: "GE15 Parliament seats",
    },
  ),
  caraMengundi: kamusNamespace(
    {
      tajukBand1: "Cara ",
      tajukBand2: "Mengundi",
      subtajuk: "Dari pendaftaran hingga ke peti undi, langkah demi langkah.",
      langkahTajuk1: "Enam langkah ",
      langkahTajuk2: "menjadi pengundi",
      langkah1Tajuk: "Umur 18: anda didaftar secara automatik",
      langkah1Teks:
        "Warganegara berumur 18 tahun ke atas dengan rekod lengkap di JPN didaftarkan sebagai pemilih oleh SPR tanpa perlu memohon.",
      langkah2Tajuk: "Semak status anda",
      langkah2Teks:
        "Rekod pemilih baharu diproses melalui daftar pemilih bulanan SPR sebelum muncul di MySPR Semak. Semak melalui aplikasi atau laman MySPR Semak atau talian SPR 03-8892 7218.",
      langkah3Tajuk: "Pastikan alamat MyKad anda betul",
      langkah3Teks:
        "Tempat mengundi ditentukan oleh alamat dalam rekod JPN. Jika berpindah, kemas kini alamat MyKad anda di JPN.",
      langkah4Tajuk: "Sebelum hari mengundi",
      langkah4Teks:
        "Semak pusat mengundi, saluran dan nombor siri anda di MySPR Semak. Kenali calon yang disahkan SPR di kawasan anda.",
      langkah5Tajuk: "Pada hari mengundi",
      langkah5Teks:
        "Bawa MyKad asal. Beratur di saluran anda. Pegawai SPR akan menyemak identiti anda dan mencalit dakwat kekal pada jari.",
      langkah6Tajuk: "Mengundi",
      langkah6Teks:
        "Terima kertas undi, pangkah (X) untuk SATU calon sahaja di dalam petak, lipat kertas undi dan masukkan ke dalam peti undi. Jangan ambil gambar kertas undi anda.",
      semakStatus1: "Semak status anda di ",
      semakStatus2: " atau talian SPR 03-8892 7218.",
      kerusiTajuk1: "Bagaimana kerusi ",
      kerusiTajuk2: "dimenangi?",
      fptpTajuk: "Undi terbanyak menang",
      fptpTeks:
        "Malaysia menggunakan sistem first-past-the-post. Calon dengan undi paling banyak di sesuatu kawasan menang kerusi itu, walaupun kurang daripada separuh jumlah undi.",
      contohRekaan: "Contoh rekaan",
      calonContohA: "Calon A",
      calonContohB: "Calon B",
      calonContohC: "Calon C",
      calonMenang: "Calon A menang dengan 42% undi.",
      kerajaanTajuk: "Membentuk kerajaan",
      kerajaanTeks:
        "Dewan Rakyat ada 222 kerusi. Parti atau gabungan yang mendapat sokongan sekurang-kurangnya 112 Ahli Parlimen boleh membentuk kerajaan.",
      kerusi112: "112 kerusi",
      barKeterangan:
        "Bar biru menunjukkan kesemua 222 kerusi Dewan Rakyat. Garis kuning menandakan majoriti mudah: 112 kerusi.",
      butangKuiz: "Uji diri anda di kuiz",
      pautanSpr: "Panduan rasmi SPR",
      notaTarikh:
        "Maklumat disemak pada 5 Disember 2026. Sentiasa rujuk sumber rasmi SPR.",
    },
    {
      tajukBand1: "How ",
      tajukBand2: "to Vote",
      subtajuk: "From registration to the ballot box, step by step.",
      langkahTajuk1: "Six steps ",
      langkahTajuk2: "to becoming a voter",
      langkah1Tajuk: "Age 18: you are registered automatically",
      langkah1Teks:
        "Citizens aged 18 and above with a complete JPN record are registered as voters by SPR without needing to apply.",
      langkah2Tajuk: "Check your status",
      langkah2Teks:
        "New voter records are processed through SPR's monthly voter roll before appearing on MySPR Semak. Check via the app or the MySPR Semak website or the SPR line 03-8892 7218.",
      langkah3Tajuk: "Make sure your MyKad address is correct",
      langkah3Teks:
        "Your polling place is determined by the address in your JPN record. If you move, update your MyKad address with JPN.",
      langkah4Tajuk: "Before voting day",
      langkah4Teks:
        "Check your polling centre, stream and serial number on MySPR Semak. Get to know the SPR-confirmed candidates in your area.",
      langkah5Tajuk: "On voting day",
      langkah5Teks:
        "Bring your original MyKad. Queue at your stream. SPR officers will verify your identity and mark your finger with indelible ink.",
      langkah6Tajuk: "Voting",
      langkah6Teks:
        "Receive your ballot, mark an (X) for only ONE candidate in the box, fold the ballot and put it in the ballot box. Do not take photos of your ballot.",
      semakStatus1: "Check your status on ",
      semakStatus2: " or the SPR line 03-8892 7218.",
      kerusiTajuk1: "How is a seat ",
      kerusiTajuk2: "won?",
      fptpTajuk: "Most votes wins",
      fptpTeks:
        "Malaysia uses the first-past-the-post system. The candidate with the most votes in a constituency wins the seat, even with less than half of the total votes.",
      contohRekaan: "Fictional example",
      calonContohA: "Calon A",
      calonContohB: "Calon B",
      calonContohC: "Calon C",
      calonMenang: "Calon A wins with 42% of the votes.",
      kerajaanTajuk: "Forming the government",
      kerajaanTeks:
        "The Dewan Rakyat has 222 seats. The party or coalition with the support of at least 112 Members of Parliament can form the government.",
      kerusi112: "112 seats",
      barKeterangan:
        "The blue bar shows all 222 Dewan Rakyat seats. The yellow line marks a simple majority: 112 seats.",
      butangKuiz: "Test yourself in the quiz",
      pautanSpr: "Official SPR guide",
      notaTarikh:
        "Information checked on 5 December 2026. Always refer to official SPR sources.",
    },
  ),
  kuiz: kamusNamespace(
    {
      tajukBand1: "Kuiz ",
      tajukBand2: "Kesediaan",
      subtajuk: "Uji kesediaan anda sebagai pengundi baharu.",
      muatkan: "Memuatkan kuiz…",
      introTajuk1: "Sebelum dan selepas: ukur ",
      introTajuk2: "kesediaan anda",
      introLangkah1Label: "Kuiz Awal:",
      introLangkah1Teks:
        " sembilan soalan pantas untuk tahu di mana anda berdiri sekarang.",
      introLangkah2Label: "Terokai Kerusi ILMU:",
      introLangkah2Teks:
        " baca halaman Kerusi Saya, Belajar, Cara Mengundi dan Semak Dakwaan.",
      introLangkah3Label: "Kuiz Akhir:",
      introLangkah3Teks:
        " jawab semula soalan yang sama dan lihat kad kesediaan anda.",
      skorAwal: "Skor Kuiz Awal anda: ",
      mulaAkhir: "Mula Kuiz Akhir",
      ulangAwal: "Ulang Kuiz Awal",
      mulaAwal: "Mula Kuiz Awal",
      notaPrivasi:
        "Kemajuan anda disimpan hanya dalam pelayar ini (localStorage). Tiada nama atau data peribadi disimpan atau dihantar ke mana-mana.",
      labelKuizAwal: "Kuiz Awal",
      labelKuizAkhir: "Kuiz Akhir",
      labelKemajuan: "Kemajuan kuiz",
      labelPilihan: "Pilihan jawapan",
      betul: "BETUL",
      salah: "SALAH. Jawapan betul: ",
      butangSeterusnya: "Seterusnya",
      butangRefleksi: "Soalan Refleksi",
      refleksiTajuk: "Soalan refleksi",
      refleksiTeks:
        "Tidak dinilai. Jawapan anda akan dipaparkan pada Kad Kesediaan Pengundi di akhir.",
      refleksiLabel:
        "Isu apa paling penting bagi anda, dan bukti apa yang akan anda guna untuk membandingkan calon?",
      refleksiPlaceholder:
        "Contoh: pendidikan. Saya akan bandingkan rekod kerja dan janji kempen setiap calon…",
      butangKeputusan: "Lihat Keputusan",
      awalSelesai: "Kuiz Awal selesai!",
      awalTerokaiTajuk: "Terokai dulu, kemudian kuiz semula",
      awalPautanKerusi: "Kerusi Saya: kenali kerusi P102 Bangi dan wakil anda",
      awalPautanBelajar: "Belajar: faham peranan wakil rakyat dan cara menilai calon",
      awalPautanMengundi: "Cara Mengundi: dari pendaftaran hingga ke peti undi",
      awalPautanSemak: "Semak Dakwaan: fakta, janji atau khabar angin?",
      awalCta1: "Sudah selesai menerokai? Ambil ",
      awalCta2: " dengan soalan yang sama untuk lihat kemajuan anda.",
      kadTajuk: "Kad Kesediaan Pengundi",
      kadSubtajuk: "Kerusi ILMU · Kuiz Kesediaan",
      labelSebelum: "Sebelum",
      labelSelepas: "Selepas",
      chipPeningkatan: "Peningkatan ",
      refleksiSaya: "Refleksi saya",
      kadKongsi: "Simpan atau kongsi kad ini untuk tunjuk kemajuan anda.",
      butangSimpanGambar: "Simpan Gambar",
      butangKongsi: "Kongsi",
      ralatGambar: "Gambar tidak dapat dijana. Cuba lagi.",
      teksKongsi:
        "Saya dah cuba Kuiz Kesediaan Pengundi di Kerusi ILMU. Cuba juga: https://kerusi-ilmu.vercel.app/kuiz",
      butangUlang: "Ulang Dari Awal",
      notaPadam:
        "Ini memadam skor Kuiz Awal dan Kuiz Akhir anda dari pelayar ini.",
      soalan1:
        "Apakah yang menentukan kawasan mengundi anda?",
      soalan1Pilihan: [
        "Alamat sekolah atau asrama",
        "Alamat dalam rekod JPN (MyKad)",
        "Pilihan anda sendiri",
        "Parti yang anda sokong",
      ],
      soalan1Penjelasan: "Tempat mengundi ditentukan oleh alamat dalam rekod JPN.",
      soalan2:
        "Pada umur berapa warganegara Malaysia layak didaftar sebagai pemilih?",
      soalan2Pilihan: ["16 tahun", "18 tahun", "21 tahun", "25 tahun"],
      soalan2Penjelasan: "Sejak Undi18, umur layak ialah 18 tahun.",
      soalan3:
        "Adakah anda perlu memohon sendiri untuk didaftar sebagai pemilih?",
      soalan3Pilihan: [
        "Ya, di pejabat pos",
        "Ya, melalui parti politik",
        "Tidak, SPR mendaftar secara automatik jika rekod JPN lengkap",
        "Tidak perlu mendaftar langsung untuk mengundi",
      ],
      soalan3Penjelasan: "Pendaftaran pemilih kini automatik berdasarkan rekod JPN.",
      soalan4:
        "Di mana anda boleh menyemak status pemilih dan pusat mengundi anda?",
      soalan4Pilihan: [
        "MySPR Semak",
        "Media sosial calon",
        "Kumpulan WhatsApp",
        "Laman web parti",
      ],
      soalan4Penjelasan: "MySPR Semak ialah saluran rasmi SPR.",
      soalan5:
        "Dalam PRU16, kertas undi Parlimen anda memilih siapa?",
      soalan5Pilihan: [
        "Perdana Menteri secara terus",
        "Menteri Besar atau Ketua Menteri negeri anda",
        "Ahli Parlimen kawasan anda",
        "Semua ADUN negeri anda",
      ],
      soalan5Penjelasan:
        "PRU memilih Ahli Parlimen; Perdana Menteri dilantik berdasarkan sokongan majoriti Ahli Parlimen.",
      soalan6:
        "Bagaimanakah seorang calon memenangi kerusi Parlimen?",
      soalan6Pilihan: [
        "Mesti dapat lebih 50% undi",
        "Mendapat undi paling banyak di kawasan itu",
        "Dipilih oleh partinya selepas mengundi",
        "Mendapat undi paling banyak di seluruh negeri",
      ],
      soalan6Penjelasan:
        "Malaysia guna sistem undi terbanyak (first-past-the-post).",
      soalan7:
        "Berapa kerusi Dewan Rakyat diperlukan untuk membentuk kerajaan?",
      soalan7Pilihan: ["100", "112", "148", "222"],
      soalan7Penjelasan:
        "Dewan Rakyat ada 222 kerusi; majoriti mudah ialah 112.",
      soalan8:
        'Anda terima klip tular tanpa tarikh yang mendakwa seorang calon "menipu rakyat". Apakah langkah pertama terbaik?',
      soalan8Pilihan: [
        "Kongsi segera supaya orang lain tahu",
        "Percaya kerana ramai sudah kongsi",
        "Cari sumber asal, tarikh dan konteks sebelum percaya",
        "Abaikan semua berita politik",
      ],
      soalan8Penjelasan:
        "Semak sumber asal, tarikh dan konteks; boleh rujuk Sebenarnya.my atau MyCheck Malaysia.",
      soalan9:
        '"Saya akan bina tiga sekolah baharu jika menang." Kenyataan ini ialah:',
      soalan9Pilihan: [
        "Fakta yang telah berlaku",
        "Rekod kerja yang terdokumen",
        "Janji kempen yang belum tentu berlaku",
        "Keputusan rasmi SPR",
      ],
      soalan9Penjelasan:
        "Bezakan janji (belum berlaku) daripada rekod kerja yang boleh disemak.",
      mesejSkor1:
        "Asas yang baik untuk mula. Terokai Kerusi ILMU dan cuba lagi kemudian.",
      mesejSkor2:
        "Anda sudah memahami asasnya. Terokai halaman lain untuk mengukuhkan lagi.",
      mesejSkor3:
        "Hebat! Anda sudah hampir bersedia untuk menjadi pengundi baharu.",
    },
    {
      tajukBand1: "Quiz",
      tajukBand2: "Readiness",
      subtajuk: "Test how ready you are as a new voter.",
      muatkan: "Loading quiz…",
      introTajuk1: "Before and after: measure ",
      introTajuk2: "your readiness",
      introLangkah1Label: "Pre-Quiz:",
      introLangkah1Teks:
        " nine quick questions to see where you stand right now.",
      introLangkah2Label: "Explore Kerusi ILMU:",
      introLangkah2Teks:
        " read the My Seat, Learn, How to Vote and Check a Claim pages.",
      introLangkah3Label: "Post-Quiz:",
      introLangkah3Teks:
        " answer the same questions again and see your readiness card.",
      skorAwal: "Your Pre-Quiz score: ",
      mulaAkhir: "Start Post-Quiz",
      ulangAwal: "Retake Pre-Quiz",
      mulaAwal: "Start Pre-Quiz",
      notaPrivasi:
        "Your progress is stored only in this browser (localStorage). No names or personal data are stored or sent anywhere.",
      labelKuizAwal: "Pre-Quiz",
      labelKuizAkhir: "Post-Quiz",
      labelKemajuan: "Quiz progress",
      labelPilihan: "Answer options",
      betul: "CORRECT",
      salah: "WRONG. Correct answer: ",
      butangSeterusnya: "Next",
      butangRefleksi: "Reflection Question",
      refleksiTajuk: "Reflection question",
      refleksiTeks:
        "Not graded. Your answer will be shown on the Voter Readiness Card at the end.",
      refleksiLabel:
        "Which issue matters most to you, and what evidence will you use to compare candidates?",
      refleksiPlaceholder:
        "Example: education. I will compare each candidate's track record and campaign promises…",
      butangKeputusan: "See Results",
      awalSelesai: "Pre-Quiz complete!",
      awalTerokaiTajuk: "Explore first, then re-quiz",
      awalPautanKerusi: "My Seat: get to know P102 Bangi and your representatives",
      awalPautanBelajar: "Learn: what representatives do and how to judge candidates",
      awalPautanMengundi: "How to Vote: from registration to the ballot box",
      awalPautanSemak: "Check a Claim: fact, promise, or rumour?",
      awalCta1: "Done exploring? Take the ",
      awalCta2: " with the same questions to see your progress.",
      kadTajuk: "Voter Readiness Card",
      kadSubtajuk: "Kerusi ILMU · Readiness Quiz",
      labelSebelum: "Before",
      labelSelepas: "After",
      chipPeningkatan: "Improvement ",
      refleksiSaya: "My reflection",
      kadKongsi: "Save or share this card to show your progress.",
      butangSimpanGambar: "Save Image",
      butangKongsi: "Share",
      ralatGambar: "Couldn't create the image. Try again.",
      teksKongsi:
        "I took the Voter Readiness Quiz on Kerusi ILMU. Try it too: https://kerusi-ilmu.vercel.app/kuiz",
      butangUlang: "Start Over",
      notaPadam:
        "This deletes your Pre-Quiz and Post-Quiz scores from this browser.",
      soalan1: "What determines your voting constituency?",
      soalan1Pilihan: [
        "Your school or hostel address",
        "The address in your JPN record (MyKad)",
        "Your own choice",
        "The party you support",
      ],
      soalan1Penjelasan:
        "Your polling place is determined by the address in your JPN record.",
      soalan2: "At what age can Malaysian citizens be registered as voters?",
      soalan2Pilihan: ["16 years old", "18 years old", "21 years old", "25 years old"],
      soalan2Penjelasan: "Since Undi18, the eligible age is 18.",
      soalan3: "Do you need to apply yourself to be registered as a voter?",
      soalan3Pilihan: [
        "Yes, at the post office",
        "Yes, through a political party",
        "No, SPR registers you automatically if your JPN record is complete",
        "No registration is needed at all to vote",
      ],
      soalan3Penjelasan: "Voter registration is now automatic based on JPN records.",
      soalan4: "Where can you check your voter status and polling centre?",
      soalan4Pilihan: [
        "MySPR Semak",
        "A candidate's social media",
        "A WhatsApp group",
        "A party's website",
      ],
      soalan4Penjelasan: "MySPR Semak is SPR's official channel.",
      soalan5: "In GE16, who does your Parliament ballot elect?",
      soalan5Pilihan: [
        "The Prime Minister directly",
        "Your state's Menteri Besar or Chief Minister",
        "The MP for your area",
        "All the ADUNs in your state",
      ],
      soalan5Penjelasan:
        "GEs elect Members of Parliament; the Prime Minister is appointed based on the support of a majority of MPs.",
      soalan6: "How does a candidate win a Parliament seat?",
      soalan6Pilihan: [
        "Must get more than 50% of the votes",
        "Gets the most votes in the constituency",
        "Chosen by their party after the vote",
        "Gets the most votes in the whole state",
      ],
      soalan6Penjelasan:
        "Malaysia uses the first-past-the-post system.",
      soalan7: "How many Dewan Rakyat seats are needed to form the government?",
      soalan7Pilihan: ["100", "112", "148", "222"],
      soalan7Penjelasan:
        "The Dewan Rakyat has 222 seats; a simple majority is 112.",
      soalan8:
        'You receive a viral clip with no date claiming a candidate "cheated the people". What is the best first step?',
      soalan8Pilihan: [
        "Share it immediately so others know",
        "Believe it because many people shared it",
        "Look for the original source, date and context before believing",
        "Ignore all political news",
      ],
      soalan8Penjelasan:
        "Check the original source, date and context; you can refer to Sebenarnya.my or MyCheck Malaysia.",
      soalan9:
        '"I will build three new schools if I win." This statement is:',
      soalan9Pilihan: [
        "A fact that has already happened",
        "A documented track record",
        "A campaign promise that may not happen",
        "An official SPR decision",
      ],
      soalan9Penjelasan:
        "Tell promises (not yet happened) apart from track records that can be checked.",
      mesejSkor1:
        "A good starting base. Explore Kerusi ILMU and try again later.",
      mesejSkor2:
        "You already understand the basics. Explore other pages to strengthen it further.",
      mesejSkor3:
        "Excellent! You are almost ready to become a new voter.",
    },
  ),
  berita: kamusNamespace(
    {
      tajukBand1: "Berita ",
      tajukBand2: "Pilihan Raya",
      subtajuk: "Tajuk berita terkini daripada pelbagai media. Dikemas kini setiap 30 minit.",
      notaBahasa: "",
      disclaimer:
        "Tajuk berita dikumpul secara automatik daripada pelbagai media. Kerusi ILMU tidak menyunting atau menyokong mana-mana kandungan. Sentiasa baca sumber asal.",
      pautanSemak: "Ragu-ragu dengan sesuatu dakwaan? Semak di sini →",
      pautanGoogleNews: "Layari Google News →",
      kosong: "Berita tidak dapat dimuatkan sekarang. Cuba lagi sebentar.",
    },
    {
      tajukBand1: "Election ",
      tajukBand2: "News",
      subtajuk: "Latest headlines from various media. Updated every 30 minutes.",
      notaBahasa: "Headlines are shown in their original language.",
      disclaimer:
        "Headlines are collected automatically from various media. Kerusi ILMU does not edit or endorse any content. Always read the original source.",
      pautanSemak: "Doubtful about a claim? Check it here →",
      pautanGoogleNews: "Visit Google News →",
      kosong: "News could not be loaded right now. Try again shortly.",
    },
  ),
  semakDakwaan: kamusNamespace(
    {
      tajukBand1: "Semak ",
      tajukBand2: "Dakwaan",
      subtajuk: "Fakta, janji atau khabar angin? Semak sebelum percaya.",
      alatTajuk: "Pembantu Semak Dakwaan",
      alatPerenggan1: "Terima mesej tular? Tampal di sini. Pembantu AI akan tunjuk ",
      alatCaranya: "CARA",
      alatPerenggan2: " menyemaknya, bukan memberi jawapan benar atau palsu.",
      labelTampal: "Tampal dakwaan di sini",
      placeholder: "Tampal mesej tular di sini…",
      butangSemak: "Semak Cara Semak",
      butangMenganalisis: "Menganalisis…",
      dikuasakan: "Dikuasakan oleh ILMU",
      ralatPanjang: "Sila tampal dakwaan antara 10 hingga 500 aksara.",
      ralatRangkaian: "Pembantu AI tidak dapat dihubungi buat masa ini.",
      ralatHad: "Had harian dicapai, cuba esok.",
      ralatKonfigurasi: "Pembantu AI belum dikonfigurasi. Sila hubungi pentadbir.",
      ralatPermintaan: "Permintaan tidak sah.",
      muatTajuk: "Pembantu sedang menganalisis…",
      keputusanDakwaan: "Dakwaan",
      soalanSemak: "Soalan untuk anda semak",
      tempatSemak: "Di mana nak semak",
      tandaAmaran: "Tanda amaran",
      langkahSeterusnya: "Langkah seterusnya",
      sumber: "Sumber: ",
      penafian:
        "Panduan dijana oleh ILMU, AI Malaysia oleh YTL AI Labs. AI boleh tersilap. Kerusi ILMU tidak memberi keputusan benar atau palsu dan tidak menyokong mana-mana pihak. Sentiasa rujuk sumber asal.",
      soalanUndiTeks: "Keputusan undi ialah hak anda. Gunakan senarai semak calon di halaman ",
      soalanUndiPautan: "Belajar",
      soalanUndiAnak: " →",
      limaLangkahTajuk: "5 Langkah Semak Sebelum Percaya",
      limaLangkahTeks:
        "Boleh dipraktikkan setiap kali, dengan atau tanpa pembantu AI.",
      langkah1Tajuk: "Siapa yang berkata?",
      langkah1Teks:
        "Adakah sumber asal dinyatakan: individu rasmi, agensi, atau sekadar 'kata-kata orang'?",
      langkah2Tajuk: "Bila ia berlaku?",
      langkah2Teks:
        "Ada tarikh? Berita lama yang dikongsi semula boleh kelihatan seperti berita baharu.",
      langkah3Tajuk: "Di mana sumber asal?",
      langkah3Teks: "Ada pautan kepada laporan, kenyataan atau dokumen rasmi yang sebenar?",
      langkah4Tajuk: "Fakta atau janji?",
      langkah4Teks:
        "Perkara yang sudah berlaku boleh disemak. Janji kempen hanya boleh dinilai kemudian.",
      langkah5Tajuk: "Sudah disemak oleh Sebenarnya.my atau MyCheck Malaysia?",
      langkah5Teks: "Cari kata kunci dakwaan itu di portal semakan fakta sebelum kongsikan.",
      jenisFaktaBolehDisemak: "Fakta boleh disemak",
      jenisJanji: "Janji",
      jenisPendapat: "Pendapat",
      jenisKhabarAngin: "Khabar angin",
      jenisSoalanUndi: "Soalan pilihan undi",
      jenisTidakJelas: "Tidak jelas",
      gantiTajuk: "Pembantu AI sedang berehat",
      gantiTeks:
        "Pembantu AI tidak dapat dihubungi buat masa ini. Anda masih boleh menyemak sendiri dengan 5 langkah di bawah, atau cuba lagi sebentar.",
      gantiButang: "Cuba lagi",
      lagiContoh: "+ Lagi contoh (",
      tunjukKurang: "Tunjuk kurang",
    },
    {
      tajukBand1: "Check a ",
      tajukBand2: "Claim",
      subtajuk: "Fact, promise or rumour? Check before you believe.",
      alatTajuk: "Claim Checking Assistant",
      alatPerenggan1:
        "Got a viral message? Paste it here. The AI assistant will show you ",
      alatCaranya: "HOW",
      alatPerenggan2:
        " to check it, not give you a true or false answer.",
      labelTampal: "Paste the claim here",
      placeholder: "Paste the viral message here…",
      butangSemak: "Check How to Check",
      butangMenganalisis: "Analysing…",
      dikuasakan: "Powered by ILMU",
      ralatPanjang: "Please paste a claim between 10 and 500 characters.",
      ralatRangkaian: "The AI assistant cannot be reached right now.",
      ralatHad: "Daily limit reached, try again tomorrow.",
      ralatKonfigurasi: "The AI assistant is not configured yet. Please contact the administrator.",
      ralatPermintaan: "Invalid request.",
      muatTajuk: "The assistant is analysing…",
      keputusanDakwaan: "Claim",
      soalanSemak: "Questions for you to check",
      tempatSemak: "Where to check",
      tandaAmaran: "Warning signs",
      langkahSeterusnya: "Next step",
      sumber: "Sources: ",
      penafian:
        "Guidance is generated by ILMU, a Malaysian AI by YTL AI Labs. AI can make mistakes. Kerusi ILMU does not give true or false verdicts and does not support any side. Always refer to the original source.",
      soalanUndiTeks:
        "Your vote is your choice. Use the candidate checklist on the ",
      soalanUndiPautan: "Learn",
      soalanUndiAnak: " page →",
      limaLangkahTajuk: "5 Steps to Check Before You Believe",
      limaLangkahTeks: "You can practise these every time, with or without the AI assistant.",
      langkah1Tajuk: "Who is saying it?",
      langkah1Teks:
        "Is the original source named: an official individual, an agency, or just 'people say'?",
      langkah2Tajuk: "When did it happen?",
      langkah2Teks:
        "Is there a date? Old news shared again can look like new news.",
      langkah3Tajuk: "Where is the original source?",
      langkah3Teks: "Is there a link to a real report, statement or official document?",
      langkah4Tajuk: "Fact or promise?",
      langkah4Teks:
        "Things that already happened can be checked. Campaign promises can only be judged later.",
      langkah5Tajuk: "Already checked by Sebenarnya.my or MyCheck Malaysia?",
      langkah5Teks: "Search the claim's keywords on fact-check portals before sharing.",
      jenisFaktaBolehDisemak: "Checkable fact",
      jenisJanji: "Promise",
      jenisPendapat: "Opinion",
      jenisKhabarAngin: "Rumour",
      jenisSoalanUndi: "Voting choice question",
      jenisTidakJelas: "Unclear",
      gantiTajuk: "The AI helper is taking a break",
      gantiTeks:
        "The AI helper can't be reached right now. You can still check it yourself with the 5 steps below, or try again in a moment.",
      gantiButang: "Try again",
      lagiContoh: "+ More examples (",
      tunjukKurang: "Show less",
    },
  ),
  soalanCalon: kamusNamespace(
    {
      tajuk1: "Soalan untuk calon ",
      tajuk2: "anda",
      perenggan:
        "Pilih sehingga 3 isu yang penting untuk anda. ILMU akan cadangkan soalan neutral yang boleh anda tanya kepada mana-mana calon.",
      isuPendidikan: "Pendidikan dan PTPTN",
      isuKerja: "Kerja dan gaji",
      isuRumah: "Rumah pertama",
      isuKos: "Kos sara hidup",
      isuInternet: "Media sosial dan internet",
      isuAlam: "Alam sekitar dan banjir",
      isuPengangkutan: "Pengangkutan awam",
      isuMental: "Kesihatan mental",
      notaMaksimum: "Maksimum 3 isu",
      butangJana: "Jana Soalan",
      butangMenjana: "Menjana…",
      dikuasakan: "Dikuasakan oleh ILMU",
      ralatPilih: "Pilih sekurang-kurangnya 1 isu.",
      muatTajuk: "ILMU sedang menyediakan soalan…",
      tipTajuk: "Di mana nak tanya?",
      tipTeks:
        "Ceramah calon, media sosial rasmi calon, atau pusat khidmat wakil rakyat. Tanya soalan yang sama kepada semua calon, kemudian bandingkan jawapan mereka.",
      butangSalin: "Salin Soalan",
      butangDisalin: "Disalin",
      butangLain: "Soalan Lain",
      gantiTajuk: "Pembantu AI sedang berehat",
      gantiTeks:
        "Pembantu AI tidak dapat dihubungi buat masa ini. Anda masih boleh guna senarai semak calon di bawah, atau cuba lagi sebentar.",
      gantiButang: "Cuba lagi",
      ralatHad: "Had harian dicapai. Cuba lagi esok.",
    },
    {
      tajuk1: "Questions for your ",
      tajuk2: "candidate",
      perenggan:
        "Pick up to 3 issues that matter to you. ILMU will suggest neutral questions you can ask any candidate.",
      isuPendidikan: "Education and PTPTN",
      isuKerja: "Jobs and pay",
      isuRumah: "First home",
      isuKos: "Cost of living",
      isuInternet: "Social media and internet",
      isuAlam: "Environment and floods",
      isuPengangkutan: "Public transport",
      isuMental: "Mental health",
      notaMaksimum: "Maximum 3 issues",
      butangJana: "Generate Questions",
      butangMenjana: "Generating…",
      dikuasakan: "Powered by ILMU",
      ralatPilih: "Pick at least 1 issue.",
      muatTajuk: "ILMU is preparing questions…",
      tipTajuk: "Where to ask?",
      tipTeks:
        "Candidate talks, the candidate's official social media, or your representative's service centre. Ask every candidate the same questions, then compare their answers.",
      butangSalin: "Copy Questions",
      butangDisalin: "Copied",
      butangLain: "Other Questions",
      gantiTajuk: "The AI helper is taking a break",
      gantiTeks:
        "The AI helper can't be reached right now. You can still use the candidate checklist below, or try again in a moment.",
      gantiButang: "Try again",
      ralatHad: "Daily limit reached. Try again tomorrow.",
    },
  ),
  notFound: kamusNamespace(
    {
      tajuk: "Halaman tidak dijumpai",
      teks: "Halaman yang anda cari tidak wujud atau telah dialihkan.",
      pautan: "Kembali ke laman utama →",
    },
    {
      tajuk: "Page not found",
      teks: "The page you are looking for does not exist or has been moved.",
      pautan: "Back to the home page →",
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
  // "Bahagian {n} daripada {jumlah}"
  bahagian: templatKamus(
    (n: number, jumlah: number) => `Bahagian ${n} daripada ${jumlah}`,
    (n: number, jumlah: number) => `Part ${n} of ${jumlah}`,
  ),
  // "{hari} {bulan} {tahun}" untuk tarikh ISO
  tarikh: templatKamus(
    (hari: number, bulan: string, tahun: number) =>
      `${hari} ${bulan} ${tahun}`,
    (hari: number, bulan: string, tahun: number) =>
      `${hari} ${bulan} ${tahun}`,
  ),
  // "{n} undi"
  undiCalon: templatKamus(
    (n: number) => `${n.toLocaleString("ms-MY")} undi`,
    (n: number) =>
      `${n.toLocaleString("en-MY")} ${n === 1 ? "vote" : "votes"}`,
  ),
  // "Soalan {n} / {jumlah}"
  soalanKemajuan: templatKamus(
    (n: number, jumlah: number) => `Soalan ${n} / ${jumlah}`,
    (n: number, jumlah: number) => `Question ${n} / ${jumlah}`,
  ),
  // "{label}: {n} daripada {jumlah}" untuk aria-label bar skor
  barSkorAria: templatKamus(
    (label: string, n: number, jumlah: number) =>
      `${label}: ${n} daripada ${jumlah}`,
    (label: string, n: number, jumlah: number) => `${label}: ${n} of ${jumlah}`,
  ),
  // "{hari}, {n} {bulan} {tahun}" untuk label kumpulan berita
  tarikhBerita: templatKamus(
    (hari: string, n: number, bulan: string, tahun: number) =>
      `${hari}, ${n} ${bulan} ${tahun}`,
    (hari: string, n: number, bulan: string, tahun: number) =>
      `${hari}, ${n} ${bulan} ${tahun}`,
  ),
  // "{j}:{m} pg/ptg" untuk masa berita
  masaBerita: templatKamus(
    (j: number, m: string, pagi: boolean) => `${j}:${m} ${pagi ? "pg" : "ptg"}`,
    (j: number, m: string, pagi: boolean) => `${j}:${m} ${pagi ? "am" : "pm"}`,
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
