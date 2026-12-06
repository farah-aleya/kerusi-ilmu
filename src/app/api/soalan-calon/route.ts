import OpenAI from "openai";

const SISTEM_PROMPT = `Anda menulis soalan untuk Kerusi ILMU, platform pendidikan pengundi yang tidak berpihak. Soalan ini untuk pengundi muda pertama kali bertanya kepada mana-mana calon pilihan raya, sama ada di ceramah, di media sosial atau di pusat khidmat calon. Bercakap kepada calon sebagai 'anda'.
Peraturan:
1. Bagi setiap isu, tulis tepat 2 soalan, setiap satu meliputi bahagian berbeza daripada fokus isu itu (contoh isu kerja: satu soalan tentang peluang kerja, satu soalan tentang gaji).
2. Setiap soalan mesti berdiri sendiri. Jangan tulis "rancangan ini", "perkara tersebut" atau apa-apa yang bergantung kepada soalan lain.
3. Setiap soalan meminta sesuatu yang konkrit: rancangan, sasaran, garis masa, atau cara pengundi menyemak kemajuan. Pelbagaikan; jangan jadikan semua soalan tentang penyemakan kemajuan.
4. Jangan sebut umur pengguna atau mana-mana julat umur. Guna "anak muda", "pelajar", "lepasan sekolah" atau "graduan baharu" bila perlu.
5. Soalan mesti adil kepada setiap calon dan parti. Jangan namakan atau bayangkan mana-mana parti, gabungan, ahli politik atau ideologi.
6. Tiada perkataan yang berat sebelah atau beremosi. Jangan andaikan sesiapa telah gagal atau berjaya.
7. Setiap soalan terbuka (bukan ya/tidak), pendek (kurang daripada 25 patah perkataan), dalam Bahasa Melayu ringkas dan semula jadi.
Jawab dalam format JSON sahaja.`;

const FORMAT_JSON = `Jawab HANYA dengan JSON yang sah (tanpa teks lain, tanpa blok kod) dalam bentuk ini:
{
  "soalan": [ { "isu": string, "senarai": [ string, string ] } ]
}
Syarat: satu item bagi setiap isu yang diminta; nilai "isu" ialah id isu yang diberikan, disalin tepat; "senarai" mengandungi tepat 2 soalan, setiap satu kurang daripada 200 aksara.`;

// Ditambah pada SISTEM_PROMPT apabila pelayar minta jawapan Bahasa Inggeris.
const PROMPT_EN = `Respond in clear, simple English for a young first-time voter. Address the candidate as "you". The questions in "senarai" must be in English, each under 25 words. Keep the JSON keys and the "isu" id values exactly as specified.`;

type Bahasa = "bm" | "en";

// Label BM dan fokus ringkas bagi setiap isu; dihantar kepada model sebagai
// "id: label (fokus)" supaya soalan lebih khusus. Id kekal disalin tepat
// dalam JSON balasan. Tiada teks bebas daripada pengguna dihantar kepada model.
const MAKLUMAT_ISU: Record<string, { label: string; fokus: string }> = {
  pendidikan: {
    label: "Pendidikan dan PTPTN",
    fokus: "kos belajar, pinjaman PTPTN, peluang masuk universiti, TVET",
  },
  kerja: {
    label: "Kerja dan gaji",
    fokus:
      "peluang kerja untuk lepasan sekolah dan graduan baharu, gaji permulaan, gaji minimum",
  },
  rumah: {
    label: "Rumah pertama",
    fokus: "harga rumah, sewa, skim rumah mampu milik untuk anak muda",
  },
  kos: {
    label: "Kos sara hidup",
    fokus: "harga barang, makanan, bil, tambang",
  },
  internet: {
    label: "Media sosial dan internet",
    fokus:
      "liputan internet, harga data, keselamatan dalam talian, berita palsu",
  },
  alam: {
    label: "Alam sekitar dan banjir",
    fokus: "persediaan banjir, pencemaran, kawasan hijau",
  },
  pengangkutan: {
    label: "Pengangkutan awam",
    fokus: "bas, tren, tambang, ke sekolah dan tempat kerja",
  },
  mental: {
    label: "Kesihatan mental",
    fokus: "kaunseling di sekolah dan universiti, akses rawatan, kos",
  },
};

// Id isu yang dibenarkan; kekalkan urutan ini.
const ISU_SAH = new Set<string>([
  "pendidikan",
  "kerja",
  "rumah",
  "kos",
  "internet",
  "alam",
  "pengangkutan",
  "mental",
]);

// Bilangan set soalan berbeza (variasi 0 hingga 2).
const HAD_VARIASI = 2;

type SoalanIsu = { isu: string; senarai: string[] };

const HAD_LATIHAN = 10;
const TINGKAP_MS = 24 * 60 * 60 * 1000;
const HAD_TOKEN = 600;
const SUHU = 0.7;
const PEGANG_MASA_MS = 20_000;
const SAIZ_CACHE = 200;

// Cache dan had pengguna berasingan daripada Semak Dakwaan.
const cache = new Map<string, SoalanIsu[]>();
const pengguna = new Map<string, number[]>();

function ipPermintasan(req: Request): string {
  const hadapan = req.headers.get("x-forwarded-for");
  if (hadapan) {
    const pertama = hadapan.split(",")[0]?.trim();
    if (pertama) return pertama;
  }
  return req.headers.get("x-real-ip") ?? "setempat";
}

function hadCapai(ip: string): boolean {
  const sekarang = Date.now();
  const sejarah = (pengguna.get(ip) ?? []).filter(
    (t) => sekarang - t < TINGKAP_MS,
  );
  if (sejarah.length >= HAD_LATIHAN) {
    pengguna.set(ip, sejarah);
    return false;
  }
  sejarah.push(sekarang);
  pengguna.set(ip, sejarah);
  return true;
}

function asingkan(fail: unknown): string | null {
  const teks = typeof fail === "string" ? fail : "";
  const pemula = teks.indexOf("{");
  const pengakhir = teks.lastIndexOf("}");
  if (pemula === -1 || pengakhir === -1) return null;
  return teks.slice(pemula, pengakhir + 1);
}

function nilaiSoalan(data: unknown, diminta: Set<string>): SoalanIsu[] | null {
  if (typeof data !== "object" || data === null) return null;
  const d = data as Record<string, unknown>;
  if (!Array.isArray(d.soalan)) return null;
  const keluaran: SoalanIsu[] = [];
  const dilihat = new Set<string>();
  for (const item of d.soalan) {
    if (typeof item !== "object" || item === null) return null;
    const j = item as Record<string, unknown>;
    if (typeof j.isu !== "string" || !diminta.has(j.isu)) return null;
    if (dilihat.has(j.isu)) return null;
    dilihat.add(j.isu);
    if (!Array.isArray(j.senarai) || j.senarai.length !== 2) return null;
    const soalan = j.senarai.map((s) => (typeof s === "string" ? s.trim() : ""));
    if (soalan.some((s) => !s || s.length > 200)) return null;
    keluaran.push({ isu: j.isu, senarai: soalan });
  }
  if (keluaran.length !== diminta.size) return null;
  return keluaran;
}

async function panggilanModel(
  client: OpenAI,
  isu: string[],
  bahasa: Bahasa,
  variasi: number,
): Promise<SoalanIsu[] | null> {
  const selesai = controllerPegangan();
  // Baris "id: label (fokus)" membantu model memahami skop setiap isu.
  const barisIsu = isu
    .map((id) => {
      const info = MAKLUMAT_ISU[id];
      return `${id}: ${info.label} (${info.fokus})`;
    })
    .join("\n");
  const arahanVariasi =
    variasi > 0
      ? `\n\nSet soalan nombor ${variasi + 1}. Tulis soalan yang berbeza daripada set lain.`
      : "";
  const jawapan = await client.chat.completions.create(
    {
      model: process.env.ILMU_MODEL || "ilmu-mini-v3.3",
      temperature: SUHU,
      max_tokens: HAD_TOKEN,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            bahasa === "en" ? `${SISTEM_PROMPT}\n${PROMPT_EN}` : SISTEM_PROMPT,
        },
        {
          role: "user",
          content: `${FORMAT_JSON}\n\nIsu:\n${barisIsu}${arahanVariasi}`,
        },
      ],
    },
    { timeout: PEGANG_MASA_MS, signal: selesai.signal },
  );
  const fail = jawapan.choices[0]?.message?.content ?? "";
  const json = asingkan(fail);
  if (!json) return null;
  try {
    return nilaiSoalan(JSON.parse(json), new Set(isu));
  } catch {
    return null;
  }
}

function controllerPegangan(): AbortController {
  const c = new AbortController();
  setTimeout(() => c.abort(), PEGANG_MASA_MS).unref?.();
  return c;
}

// Pembantu AI tidak dapat dilayani: kunci hilang, ralat rangkaian, had masa,
// status bukan 2XX daripada ILMU, atau JSON tidak sah daripada model.
// Jangan bocorkan butiran ralat hulu atau kunci API kepada pelayar.
function jawapanAiTidakTersedia(): Response {
  return Response.json({ kod: "ai_tidak_tersedia" }, { status: 503 });
}

export async function POST(req: Request) {
  if (!process.env.ILMU_API_KEY) {
    return jawapanAiTidakTersedia();
  }

  let badan: unknown;
  try {
    badan = await req.json();
  } catch {
    return Response.json(
      { ralat: "Permintaan tidak sah." },
      { status: 400 },
    );
  }

  const isuMentah = (badan as { isu?: unknown })?.isu;
  const isu = Array.isArray(isuMentah)
    ? isuMentah.filter((s): s is string => typeof s === "string")
    : [];
  // Buang pendua; tolak permintaan yang bukan 1 hingga 3 id daripada
  // senarai tetap 8 isu.
  const isuTulen = [...new Set(isu)];
  if (
    isuTulen.length < 1 ||
    isuTulen.length > 3 ||
    isuTulen.some((s) => !ISU_SAH.has(s))
  ) {
    return Response.json(
      { ralat: "Pilih antara 1 hingga 3 isu yang dibenarkan." },
      { status: 400 },
    );
  }

  // Bahasa pilihan pelayar; lalai BM jika tiada atau tidak sah.
  const bahasaMentah = (badan as { bahasa?: unknown })?.bahasa;
  const bahasa: Bahasa = bahasaMentah === "en" ? "en" : "bm";

  // Variasi set soalan (0, 1 atau 2); lalai 0. Tolak nilai lain.
  const variasiMentah = (badan as { variasi?: unknown })?.variasi;
  const variasi =
    typeof variasiMentah === "number" &&
    Number.isInteger(variasiMentah) &&
    variasiMentah >= 0 &&
    variasiMentah <= HAD_VARIASI
      ? variasiMentah
      : null;
  if (variasi === null) {
    return Response.json(
      { ralat: "Variasi tidak sah." },
      { status: 400 },
    );
  }

  if (!hadCapai(ipPermintasan(req))) {
    return Response.json(
      { ralat: "Had harian dicapai, cuba esok." },
      { status: 429 },
    );
  }

  // Kunci cache merangkumi bahasa, id isu yang telah disusun dan variasi.
  const kunci = `${bahasa}:${[...isuTulen].sort().join(",")}:${variasi}`;
  const dalamCache = cache.get(kunci);
  if (dalamCache) {
    return Response.json({ soalan: dalamCache });
  }

  const client = new OpenAI({
    baseURL: "https://api.ilmu.ai/v1",
    apiKey: process.env.ILMU_API_KEY,
  });

  try {
    let keputusan = await panggilanModel(client, isuTulen, bahasa, variasi);
    if (!keputusan) {
      keputusan = await panggilanModel(client, isuTulen, bahasa, variasi);
    }
    if (!keputusan) {
      return jawapanAiTidakTersedia();
    }

    if (cache.size >= SAIZ_CACHE) {
      const tertua = cache.keys().next().value;
      if (tertua !== undefined) cache.delete(tertua);
    }
    cache.set(kunci, keputusan);

    return Response.json({ soalan: keputusan });
  } catch (e) {
    // Ralat ILMU (rangkaian, had masa, kuota, 5XX) kekal dalam log pelayan
    // sahaja; pelayar hanya nampak kod generik.
    console.error("Soalan Calon: panggilan ILMU gagal:", (e as Error).message);
    return jawapanAiTidakTersedia();
  }
}
