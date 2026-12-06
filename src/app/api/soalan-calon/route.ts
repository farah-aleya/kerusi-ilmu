import OpenAI from "openai";

const SISTEM_PROMPT = `Anda menulis soalan neutral untuk pembantu pilihan raya Kerusi ILMU, platform pendidikan pengundi yang tidak berpihak untuk belia Malaysia berumur 16 hingga 19 tahun. Pengguna ialah pengundi baharu yang akan bertanya soalan ini kepada mana-mana calon pilihan raya.
Peraturan:
1. Soalan yang sama mesti adil kepada setiap calon dan parti. Jangan namakan atau menyebut mana-mana parti, gabungan, ahli politik atau ideologi, dan jangan pun mengesyaki mereka.
2. Tiada perkataan yang berat sebelah atau beremosi.
3. Jangan andaikan sesiapa telah gagal atau berjaya dalam apa-apa perkara.
4. Setiap isu: tulis tepat 2 soalan pendek dan terbuka (bukan soalan ya/tidak).
5. Soalan mesti bertanya tentang rancangan, bagaimana kemajuan akan diukur, dan bagaimana pengundi boleh menyemaknya.
6. Guna bahasa Mudah yang ringkas. Jawab dalam format JSON sahaja.
Sentiasa bercakap terus kepada pengguna menggunakan 'anda', bukan 'pengguna'.
Konteks semasa (Disember 2026): PRU16 belum diumumkan. Calon PRU16 hanya sah selepas SPR mengesahkan mereka pada hari penamaan calon.`;

const FORMAT_JSON = `Jawab HANYA dengan JSON yang sah (tanpa teks lain, tanpa blok kod) dalam bentuk ini:
{
  "soalan": [ { "isu": string, "senarai": [ string, string ] } ]
}
Syarat: satu item bagi setiap isu yang diminta; nilai "isu" ialah id isu yang diberikan, disalin tepat; "senarai" mengandungi tepat 2 soalan, setiap satu kurang daripada 200 aksara.`;

// Ditambah pada SISTEM_PROMPT apabila pelayar minta jawapan Bahasa Inggeris.
const PROMPT_EN = `Respond in clear, simple English for a 16 to 19 year old. The questions in "senarai" must be in English. Keep the JSON keys and the "isu" id values exactly as specified.`;

type Bahasa = "bm" | "en";

// Id isu yang dibenarkan; tiada teks bebas daripada pengguna dihantar kepada model.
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

type SoalanIsu = { isu: string; senarai: string[] };

const HAD_LATIHAN = 10;
const TINGKAP_MS = 24 * 60 * 60 * 1000;
const HAD_TOKEN = 600;
const SUHU = 0.2;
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
): Promise<SoalanIsu[] | null> {
  const selesai = controllerPegangan();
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
          content: `${FORMAT_JSON}\n\nIsu (id):\n${isu.join("\n")}`,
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

  if (!hadCapai(ipPermintasan(req))) {
    return Response.json(
      { ralat: "Had harian dicapai, cuba esok." },
      { status: 429 },
    );
  }

  // Kunci cache merangkumi bahasa dan id isu yang telah disusun.
  const kunci = `${bahasa}:${[...isuTulen].sort().join(",")}`;
  const dalamCache = cache.get(kunci);
  if (dalamCache) {
    return Response.json({ soalan: dalamCache });
  }

  const client = new OpenAI({
    baseURL: "https://api.ilmu.ai/v1",
    apiKey: process.env.ILMU_API_KEY,
  });

  try {
    let keputusan = await panggilanModel(client, isuTulen, bahasa);
    if (!keputusan) {
      keputusan = await panggilanModel(client, isuTulen, bahasa);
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
