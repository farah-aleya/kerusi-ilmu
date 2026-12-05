// Bina senarai 222 kerusi Dewan Rakyat (Parlimen ke-15) dari Wikipedia.
// Muat turun wikitext, ekstrak ahli parlimen semasa bagi setiap kerusi,
// sahkan hasilnya, dan simpan ke src/data/kerusi-parlimen.json.
// Jalankan: node scripts/bina-kerusi.mjs

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const API_URL =
  "https://en.wikipedia.org/w/api.php?action=parse&page=Members_of_the_Dewan_Rakyat,_15th_Malaysian_Parliament&prop=wikitext&format=json&formatversion=2";

const SUMBER =
  "Wikipedia: Members of the Dewan Rakyat, 15th Malaysian Parliament";
const DISEMAK = "2026-12-05";
const OUTPUT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../src/data/kerusi-parlimen.json",
);

// Nama negeri dalam urutan rasmi dengan kiraan kerusi yang dijangka.
const NEGERI_DIJANGKA = {
  Perlis: 3,
  Kedah: 15,
  Kelantan: 14,
  Terengganu: 8,
  "Pulau Pinang": 13,
  Perak: 24,
  Pahang: 14,
  Selangor: 22,
  "WP Kuala Lumpur": 11,
  "WP Putrajaya": 1,
  "Negeri Sembilan": 8,
  Melaka: 6,
  Johor: 26,
  "WP Labuan": 1,
  Sabah: 25,
  Sarawak: 31,
};

// Negeri dalam wikitext → nama yang kita mahu dalam JSON.
const PETA_NEGERI = {
  Perlis: "Perlis",
  Kedah: "Kedah",
  Kelantan: "Kelantan",
  Terengganu: "Terengganu",
  Penang: "Pulau Pinang",
  Perak: "Perak",
  Pahang: "Pahang",
  Selangor: "Selangor",
  "Federal Territory of Kuala Lumpur": "WP Kuala Lumpur",
  "Federal Territory of Putrajaya": "WP Putrajaya",
  NegeriSembilan: "Negeri Sembilan", // ===Negeri Sembilan=== (tanpa ruang)
  "Negeri Sembilan": "Negeri Sembilan",
  Malacca: "Melaka",
  Johor: "Johor",
  "Federal Territory of Labuan": "WP Labuan",
  Sabah: "Sabah",
  Sarawak: "Sarawak",
};

const KERUSI_RE = /^\|\s*(?:rowspan="?2"?\s*\|)?(P\d{3})\s*$/;

async function muatTurun() {
  const respons = await fetch(API_URL, {
    headers: { "User-Agent": "kerusi-ilmu/0.1 (skrip bina data)" },
  });
  if (!respons.ok) {
    throw new Error(`Gagal muat turun: HTTP ${respons.status}`);
  }
  const json = await respons.json();
  if (json.error || !json.parse?.wikitext) {
    throw new Error(
      `Gagal muat turun: ${json.error?.info ?? "wikitext tiada"}`,
    );
  }
  return json.parse.wikitext;
}

function bersihkanNama(sel) {
  let t = sel;
  // Buang <ref …>…</ref> dan <ref … /> sepenuhnya.
  t = t.replace(/<ref[^>]*\/>/g, "");
  t = t.replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, "");
  // Buang templat {{…}} (bersarang satu tahap, cth. {{small|…}}).
  for (let i = 0; i < 3 && t.includes("{{"); i++) {
    t = t.replace(/\{\{[^{}]*\}\}/g, "");
  }
  // Buang <br> dan tag HTML lain (cth. <small>), kemudian ruang berlebihan.
  t = t.replace(/<br\s*\/?>/gi, " ");
  t = t.replace(/<[^>]+>/g, " ");
  t = t.replace(/\s+/g, " ").trim();
  // Buang nota kurungan di hujung nama (cth. " (Prime Minister)").
  t = t.replace(/(\s*\([^()]*\))+$/g, "").trim();
  if (!t) return null;
  // [[Rencana]] atau [[Rencana|Teks papar]] → Teks papar.
  const pautan = [...t.matchAll(/\[\[(?:[^\]|]*\|)?([^\]|]+)\]\]/g)];
  if (pautan.length === 1 && pautan[0][0] === t) {
    return pautan[0][1].trim();
  }
  // Pautan bercampur teks: ganti setiap pautan dengan teks paparnya.
  return t.replace(/\[\[(?:[^\]|]*\|)?([^\]|]+)\]\]/g, "$1").trim();
}

function ekstrakKerusi(wikitext) {
  const kerusi = [];
  // Bahagian "Elected members by state" hingga "Notes".
  const mula = wikitext.indexOf("== Elected members by state ==");
  const tamat = wikitext.indexOf("==Notes==");
  if (mula === -1 || tamat === -1 || tamat < mula) {
    throw new Error("Bahagian 'Elected members by state' tidak dijumpai");
  }
  const bahagian = wikitext.slice(mula, tamat);
  const baris = bahagian.split("\n");
  let negeri = null;

  for (let i = 0; i < baris.length; i++) {
    const tajuk = baris[i].match(/^===+\s*(.+?)\s*===+$/);
    if (tajuk) {
      negeri = PETA_NEGERI[tajuk[1]] ?? null;
      if (!negeri) {
        throw new Error(`Tajuk negeri tidak dikenali: ${tajuk[1]}`);
      }
      continue;
    }
    const kod = baris[i].match(KERUSI_RE);
    if (!kod || !negeri) continue;

    // Sel seterusnya: nama kerusi, kemudian sel ahli parlimen.
    // Langkau baris kosong dan penanda jadual (|-, |}).
    const selMaklumat = [];
    let j = i + 1;
    while (j < baris.length && selMaklumat.length < 2) {
      const b = baris[j].trim();
      if (b === "" || b === "|-" || b === "|}" || b.startsWith("{|")) {
        j++;
        continue;
      }
      selMaklumat.push(b);
      j++;
    }
    // Buang paip awal sel dan atribut rowspan sebelum memproses kandungan.
    const sel = (t) =>
      (t ?? "").replace(/^\|\s*(?:rowspan="?2"?\s*\|)?/, "");
    const nama = bersihkanNama(sel(selMaklumat[0]));
    const ahli = bersihkanNama(sel(selMaklumat[1]));
    if (!nama) {
      throw new Error(`Nama kerusi kosong untuk ${kod[1]}`);
    }
    // Format kod: P001 → P.001.
    const kodDash = kod[1].replace(/^P(\d{3})$/, "P.$1");
    // Kerusi kosong: sel ahli menyatakan "Vacant".
    const kosong = /^Vacant\b/i.test(ahli ?? "");
    kerusi.push({
      kod: kodDash,
      nama,
      negeri,
      ahliParlimen: kosong ? null : ahli,
    });
    i = j - 1;
  }
  return kerusi;
}

function sahkan(kerusi) {
  const ralat = [];

  if (kerusi.length !== 222) {
    ralat.push(`Jumlah kerusi ialah ${kerusi.length}, bukan 222.`);
  }

  const kodSet = new Set();
  for (const k of kerusi) {
    if (kodSet.has(k.kod)) ralat.push(`Kod berulang: ${k.kod}`);
    kodSet.add(k.kod);
  }
  for (let n = 1; n <= 222; n++) {
    const kod = `P.${String(n).padStart(3, "0")}`;
    if (!kodSet.has(kod)) ralat.push(`Kod tiada: ${kod}`);
  }

  const kiraan = {};
  for (const k of kerusi) {
    kiraan[k.negeri] = (kiraan[k.negeri] ?? 0) + 1;
  }
  for (const [negeri, dijangka] of Object.entries(NEGERI_DIJANGKA)) {
    const sebenar = kiraan[negeri] ?? 0;
    if (sebenar !== dijangka) {
      ralat.push(`${negeri}: ${sebenar} kerusi, dijangka ${dijangka}.`);
    }
  }
  const negeriDikenali = new Set(Object.values(PETA_NEGERI));
  for (const k of kerusi) {
    if (!negeriDikenali.has(k.negeri)) {
      ralat.push(`Negeri tidak dikenali: ${k.negeri} (${k.kod})`);
    }
    if (k.ahliParlimen === "") {
      ralat.push(`Ahli parlimen kosong untuk ${k.kod} (bukan null?)`);
    }
  }

  const bangi = kerusi.find((k) => k.kod === "P.102");
  if (!bangi || bangi.nama !== "Bangi" || bangi.ahliParlimen !== "Syahredzan Johan") {
    ralat.push(
      `P102 Bangi tidak sepadan: ${JSON.stringify(bangi ?? "tiada")}`,
    );
  }

  return ralat;
}

async function main() {
  console.log("Muat turun wikitext Wikipedia…");
  const wikitext = await muatTurun();
  console.log(`Diterima ${wikitext.length} aksara.`);

  const kerusi = ekstrakKerusi(wikitext);
  console.log(`Ekstrak ${kerusi.length} kerusi.`);

  const ralat = sahkan(kerusi);
  if (ralat.length > 0) {
    console.error("VALIDASI GAGAL — data TIDAK disimpan:");
    for (const r of ralat) console.error(`  - ${r}`);
    process.exit(1);
  }

  const json = { sumber: SUMBER, disemak: DISEMAK, kerusi };
  await writeFile(OUTPUT, JSON.stringify(json, null, 2) + "\n", "utf8");
  console.log(`Disimpan ke ${path.relative(process.cwd(), OUTPUT)}`);

  console.log("\n— Ringkasan —");
  console.log(`Jumlah kerusi: ${kerusi.length} (P.001–P.222, tiada duplikasi)`);
  for (const [negeri, dijangka] of Object.entries(NEGERI_DIJANGKA)) {
    console.log(`  ${negeri}: ${dijangka} kerusi — OK`);
  }
  console.log("P.102 Bangi = Syahredzan Johan — OK");

  const kosong = kerusi.filter((k) => k.ahliParlimen === null);
  console.log(`\nKerusi kosong (${kosong.length}):`);
  for (const k of kosong) {
    console.log(`  ${k.kod} ${k.nama} (${k.negeri})`);
  }
  if (kosong.length === 0) console.log("  (tiada)");
}

main().catch((ralat) => {
  console.error(`RALAT: ${ralat.message}`);
  process.exit(1);
});
