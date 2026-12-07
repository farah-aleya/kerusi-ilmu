# 🪑 Kerusi ILMU

**Kenali kerusi anda. Semak sebelum percaya. Undi dengan yakin.**
*Know your seat. Check before you believe. Vote with confidence.*

A nonpartisan, Bahasa Melayu voter-readiness platform for Malaysians aged 16–19, covering all **222 Parliament seats and every state assembly (DUN) seat** ahead of GE16 (PRU16), with **P102 Bangi** as our street-level pilot. The site is bilingual: every page is available in both Bahasa Melayu (BM) and English (EN).

🔗 **Live:** https://kerusi-ilmu.vercel.app
🎬 **Demo video (1:40):** https://youtu.be/-tRd60Z9BpQ
🏆 Built for **ILMUcode: Jom Bina Hackathon 2026** by Team **FOREFRONT** (Universiti Teknologi PETRONAS)

---

## 👤 Who it's for

**Our real user:** a Form 5 student in Kajang (P102 Bangi) who will be eligible to vote at 18.
In our first conversation, they weren't sure who their Member of Parliament was, how a parliamentary seat is won, or how to judge the political clips they see on social media.

**Proof of use:** on 6 Dec 2026, our real user (Form 5 student, Kajang) used Kerusi ILMU and took the Kuiz Kesediaan Pengundi. Their readiness score went from **2/9 before to 8/9 after (+6)**. Their own words: *"mantap, sangat berilmu, bagi org noob cam saya la"* ("great, very informative, for a beginner like me").

<table><tr>
<td><img src="docs/proof/kad-kesediaan-pelajar.png" width="420" alt="Real user's Voter Readiness Card: 2/9 before, 8/9 after"></td>
<td><img src="docs/proof/maklum-balas-pelajar.jpg" width="420" alt="Real user's WhatsApp feedback"></td>
</tr></table>

*(Used with the student's and parent's consent. No names or personal data collected.)*

## ❓ The problem

- Malaysians are automatically registered to vote at 18 (Undi18), but many first-time voters reach that age without knowing who represents them or how voting works.
- Political information reaches them through short clips and forwarded messages, often without a date, source or context.
- Existing fact-check portals answer "is this true?", but students also need to learn **how** to check for themselves.

## ✅ What it does

| Page | What the student gets |
|---|---|
| **Utama** | Quick start: what the site does, with links to every section |
| **Kerusi Saya** | Tap your state on a Malaysia map or type your postcode, then pick your seat to see your MP and ADUN in the same neutral format for everyone. Covers all 16 states, 222 Parliament seats and 518 DUN (Sarawak DUN dissolved for its 12 Dec 2026 election). Each seat also shows population, area and young-voter share (Dalam Angka). |
| **Belajar** | 6 short sections: what an MP does, MP vs ADUN, the ballot paper, profiles of each coalition and party, issues and voting records with sources, and an ILMU-powered "Questions for your candidate" generator |
| **Cara Mengundi** | Step-by-step from automatic registration to the ballot box, plus how first-past-the-post and the 112-seat majority work |
| **Semak Dakwaan** | AI tutor powered by **ILMU**: paste a viral claim and get the *type* of claim (fact / promise / opinion / rumour), questions to ask, official places to check and red flags. It teaches the method and never gives its own true/false verdict. 9 real examples show the official fact-check result (from SPR, Sebenarnya.my or news) next to the tutor. |
| **Kuiz Kesediaan** | Before/after readiness quiz that ends with a *Kad Kesediaan Pengundi* showing improvement, saved as an image or shared directly |
| **Berita** | Election headlines from many Malaysian outlets with dates (headlines and links only) |

## 🇲🇾 How we use ILMU

- **Built with ILMUcode** (ILMU GLM 5.3 / 5.3 Flash): every page, component and API route.
- **Runs on the ILMU API** (`ilmu-mini-v3.3` via `https://api.ilmu.ai/v1`): powers the Semak Dakwaan tutor and the "Questions for your candidate" generator, in Bahasa Melayu and English, with responses in a validated JSON structure.
- **Questions for your candidate generator**: the Belajar page offers 2 neutral questions for any candidate from a fixed list of 8 issues (up to 3 per request). No free text reaches the model, questions are the same for every candidate and party, and answers come back in validated JSON in BM or English.

## ⚖️ Neutrality and safety by design

- No party colours, logos or endorsements; all representatives shown with identical fields and styling.
- The AI tutor is instructed never to declare a political claim true or false, never to recommend who to vote for, and to treat pasted text as data (prompt-injection safe). Verdicts on the example claims come from official fact-checks, not from the AI.
- Suggested sources are limited to an allowlist: Sebenarnya.my, MyCheck Malaysia, Hansard Parlimen, SPR, MySPR Semak, DOSM.
- No accounts, no names, no personal data. Quiz results stay only in the user's own browser.
- Cost guardrails: separate rate limits for each AI feature (10 requests per user per day each), response caching, capped tokens, and a calm fallback card if the AI is unavailable.

## 🛠️ Tech stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS · ILMU API (OpenAI-compatible SDK) · Google News RSS · Vercel (Singapore region)

## 📚 Data sources

- SPR (spr.gov.my, MySPR Semak) · DOSM (Banci 2020, Kawasanku) · Parlimen Malaysia · Dewan Negeri Selangor · Google News RSS (headlines and links only, no article content stored). Seat information checked on 5 December 2026.
- State assembly members: latest state election results for each state (2022 to 2026) plus by-elections, from official results reported by Wikipedia's current list, Sinar Harian, The Vibes, Utusan and Bernama; each state shows its own source on the site.
- Party profiles, issue records and real fact-check examples: news and official sources linked on every item (src/data/isu-rekod.json, src/data/contoh-dakwaan.json).
- News: Google News RSS headlines, linked to the original media.

## 🚀 Try it (2-minute judge tour)

👉 **https://kerusi-ilmu.vercel.app**

1. **Kuiz → Mula Kuiz Awal**: take the 9-question readiness quiz (about 1 min).
2. **Kerusi Saya**: type postcode 43000 or tap Selangor on the map, then pick P.102 Bangi and N.25 Kajang to see the MP and ADUN cards.
3. **Semak Dakwaan**: tap a *Contoh sebenar* chip, then **Semak Cara Semak** to see the ILMU-powered tutor.
4. **Kuiz → Mula Kuiz Akhir**: retake it and get your *Kad Kesediaan Pengundi* (before vs after).

<details>
<summary>Run locally (for developers)</summary>

```bash
npm install
# create .env.local with: ILMU_API_KEY=your_key
npm run dev
```

Open http://localhost:3000
</details>

## 🧰 Tools and credits

See [TOOLS.md](TOOLS.md). Code: ILMUcode. Design direction, logo SVG and README drafting: Claude (non-code assets and planning). Icons: lucide-react. Font: Titillium Web (Google Fonts).

## 🙏 Credits

- Built with ILMUcode (YTL AI Labs) for ILMUcode: Jom Bina 2026; AI tutor uses the ILMU API (ilmu-mini-v3.3).
- Map boundaries: Thevesh/analysis-election-msia (GitHub), simplified.
- Seat statistics: DOSM Census 2020 and SPR PRU15 voter roll, compiled by Thevesh/analysis-election-msia.
- Postcode lookup: GeoNames postal codes (CC BY 4.0) matched to Parliament boundaries; results are estimates.
- State flags: Wikimedia Commons (public domain), see public/bendera/SUMBER.md.
- News headlines: Google News RSS, linked to original media.
- Fonts: Titillium Web and Oxanium via Google Fonts (SIL Open Font License).
- Election and representative data: SPR, DOSM and the news and reference sources linked on each item in the site.
- Design assets, data research and planning support: Claude (Anthropic), logged in TOOLS.md.

## 👥 Team FOREFRONT

- Nur Farah Aleya binti Mohamad Noor'Azlan
- Ilhan Zikri bin Zul Azlin

*Kerusi ILMU ialah platform pendidikan pengundi yang tidak berpihak. Kami tidak menyokong mana-mana parti atau calon.*
