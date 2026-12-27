import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { STUDY_MODULES } from "../src/data/studyModules.js";
import { CHEAT_SHEETS } from "../src/data/cheatSheets.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const pdfFilename = "Modul_Belajar_Lengkap_CPNS_2026_Prakom_Kemenkum.pdf";
const docsPdfPath = path.join(rootDir, "docs", pdfFilename);
const publicDir = path.join(rootDir, "public");
const publicPdfPath = path.join(publicDir, pdfFilename);

const LETTERS = ["A", "B", "C", "D"];

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderModule(m) {
  const sectionsHtml = m.sections.map(sec => {
    const tableHtml = sec.table ? `
      <table>
        <thead><tr>${sec.table.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
        <tbody>
          ${sec.table.rows.map(r => `<tr>${r.map((c, ci) => `<td class="${ci === 0 ? "td-key" : ""}">${esc(c)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    ` : "";

    const bulletsHtml = sec.bullets ? `
      <ul>${sec.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>
    ` : "";

    const trapHtml = sec.trap ? `
      <div class="callout callout-warn"><span class="dot dot-danger"></span><div>${esc(sec.trap)}</div></div>
    ` : "";

    return `
      <div class="section">
        <h3>${esc(sec.heading)}</h3>
        ${sec.intro ? `<p class="intro">${esc(sec.intro)}</p>` : ""}
        ${tableHtml}
        ${bulletsHtml}
        ${trapHtml}
      </div>
    `;
  }).join("");

  const caseHtml = m.workedExample ? `
    <div class="case-box">
      <div class="eyebrow">STUDI KASUS &amp; PEMBAHASAN</div>
      <p class="case-prompt">${esc(m.workedExample.prompt).replace(/\n/g, "<br/>")}</p>
      <div class="callout"><span class="dot dot-success"></span><div>
        <div><b>Jawaban Tepat:</b> ${esc(m.workedExample.answer)}</div>
        <div style="margin-top:3px"><b>Analisis:</b> ${esc(m.workedExample.analysis)}</div>
      </div></div>
    </div>
  ` : "";

  const quizHtml = `
    <div class="quiz-block">
      <div class="eyebrow">CEK PEMAHAMAN (${m.miniQuiz.length} SOAL CEPAT + KUNCI)</div>
      ${m.miniQuiz.map((q, qi) => `
        <div class="quiz-item">
          <div class="quiz-q">${qi + 1}. ${esc(q.q)}</div>
          <div class="quiz-opts">${q.opts.map((o, oi) => `<div><b>${LETTERS[oi]}.</b> ${esc(o)}</div>`).join("")}</div>
          <div class="quiz-ans"><b>Kunci ${LETTERS[q.ans]}:</b> ${esc(q.exp)}</div>
        </div>
      `).join("")}
    </div>
  `;

  return `
    <section class="chapter">
      <div class="ch-meta">
        <span class="badge badge-ink">${esc(m.code)}</span>
        <span class="badge">${esc(m.category)}</span>
        <span class="mono">Estimasi ${m.estMinutes} menit</span>
      </div>
      <h2>${esc(m.title)}</h2>
      <div class="reg-basis">Dasar Resmi: ${esc(m.regBasis)}</div>
      <p class="summary">${esc(m.summary)}</p>
      ${sectionsHtml}
      ${caseHtml}
      ${quizHtml}
    </section>
  `;
}

const cheatHtml = `
  <section class="chapter">
    <div class="ch-meta">
      <span class="badge badge-ink">LAMPIRAN</span>
      <span class="badge">Ringkasan Kilat H-7 Ujian</span>
    </div>
    <h2>6 Cheat Sheet Cepat CPNS 2026 (SKD &amp; SKB Prakom)</h2>
    <p class="summary">Lembar hafalan cepat untuk penyegaran terakhir sebelum hari-H ujian CAT BKN.</p>
    ${CHEAT_SHEETS.map(cs => `
      <div class="section">
        <h3>[${esc(cs.subtest)}] ${esc(cs.title)}</h3>
        <p class="intro">${esc(cs.summary)}</p>
        <table>
          <thead><tr><th>Kata Kunci / Pilar</th><th>Ringkasan Aturan &amp; Rumus Cepat</th></tr></thead>
          <tbody>
            ${cs.rows.map(r => `<tr><td class="td-key">${esc(r.k)}</td><td>${esc(r.v)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    `).join("")}
  </section>
`;

const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Modul Pembelajaran Lengkap CPNS 2026 — Pranata Komputer Ahli Pertama Kemenkum</title>
  <style>
    @page {
      size: A4;
      margin: 18mm 16mm 18mm 16mm;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: #161614;
      background: #FFFFFF;
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      font-size: 10pt;
      line-height: 1.5;
    }
    h1, h2, h3 {
      font-family: "Iowan Old Style", Georgia, "Times New Roman", serif;
      color: #161614;
      margin: 0;
    }
    .cover {
      height: 258mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border: 1px solid #DCD8CE;
      padding: 13mm 15mm;
      background: #FAF9F5;
      page-break-after: always;
    }
    .cover-kicker {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 8.5pt;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #B43E28;
      margin-bottom: 8px;
    }
    .cover h1 {
      font-size: 24pt;
      line-height: 1.16;
      margin-bottom: 10px;
    }
    .cover-sub {
      font-size: 10.2pt;
      color: #52504A;
      max-width: 96%;
      margin: 0;
    }
    .cover-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px 14px;
      margin-top: 14px;
      border-top: 1px solid #DCD8CE;
      padding-top: 10px;
    }
    .cover-stat-lbl {
      font-size: 7.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #7A766C;
    }
    .cover-stat-val {
      font-size: 9.8pt;
      font-weight: 600;
      margin-top: 2px;
    }
    .toc-box {
      margin-top: 14px;
      border-top: 1px solid #DCD8CE;
      padding-top: 10px;
    }
    .toc-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      font-size: 8.6pt;
      padding: 3px 0;
      border-bottom: 1px dotted #DDD8CE;
    }
    .toc-row .mono {
      white-space: nowrap;
      flex-shrink: 0;
    }
    .chapter {
      page-break-before: always;
    }
    .ch-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
    }
    .badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 8pt;
      font-weight: 700;
      background: #ECEAE3;
      color: #52504A;
    }
    .badge-ink {
      background: #1C1B18;
      color: #FAF9F5;
    }
    .mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 8.5pt;
      color: #7A766C;
    }
    h2 {
      font-size: 17pt;
      line-height: 1.25;
      margin-bottom: 4px;
    }
    .reg-basis {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 8.2pt;
      color: #7A766C;
      margin-bottom: 8px;
    }
    .summary {
      margin: 0 0 12px 0;
      padding-bottom: 10px;
      border-bottom: 1px solid #DCD8CE;
      color: #4A4842;
      font-size: 9.8pt;
    }
    .section {
      margin-bottom: 14px;
      break-inside: avoid;
    }
    h3 {
      font-size: 12pt;
      margin-bottom: 5px;
    }
    .intro {
      margin: 0 0 7px 0;
      color: #4A4842;
      font-size: 9.5pt;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.8pt;
      margin-bottom: 8px;
    }
    th, td {
      border: 1px solid #DCD8CE;
      padding: 6px 8px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #F2F0EA;
      font-size: 8pt;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #52504A;
    }
    .td-key {
      font-weight: 700;
      width: 24%;
      color: #161614;
    }
    ul {
      margin: 4px 0 8px 16px;
      padding: 0;
      font-size: 9.3pt;
      color: #363530;
    }
    li { margin-bottom: 4px; }
    .eyebrow {
      font-size: 8pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #7A766C;
      margin-bottom: 5px;
    }
    .callout {
      display: flex;
      align-items: flex-start;
      gap: 7px;
      padding: 7px 10px;
      background: #F7F6F2;
      border-radius: 5px;
      font-size: 9pt;
      margin-top: 6px;
    }
    .dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      margin-top: 5px;
      flex-shrink: 0;
      background: #1C1B18;
    }
    .dot-danger { background: #B42318; }
    .dot-success { background: #1F6F50; }
    .case-box {
      padding: 10px 12px;
      border: 1px solid #DCD8CE;
      border-radius: 6px;
      background: #FAF9F5;
      margin-bottom: 12px;
      break-inside: avoid;
    }
    .case-prompt {
      margin: 0 0 6px 0;
      font-size: 9.3pt;
    }
    .quiz-block {
      margin-top: 10px;
      border-top: 1px solid #DCD8CE;
      padding-top: 10px;
    }
    .quiz-item {
      padding: 8px 10px;
      border: 1px solid #E2DFD5;
      border-radius: 5px;
      margin-bottom: 7px;
      break-inside: avoid;
    }
    .quiz-q { font-weight: 600; font-size: 9.2pt; margin-bottom: 4px; }
    .quiz-opts {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3px 10px;
      font-size: 8.6pt;
      color: #4A4842;
      margin-bottom: 5px;
    }
    .quiz-ans {
      font-size: 8.5pt;
      color: #1F6F50;
      background: #EDF7F2;
      padding: 4px 7px;
      border-radius: 4px;
    }
  </style>
</head>
<body>
  <div class="cover">
    <div>
      <div class="cover-kicker">E-BOOK MODUL PEMBELAJARAN RESMI · CPNS 2026–2027</div>
      <h1>Modul Lengkap SKD &amp; SKB Pranata Komputer Ahli Pertama</h1>
      <p class="cover-sub">
        Kompendium belajar terstruktur khusus formasi <b>Kementerian Hukum — Kantor Wilayah (Jalur Umum · 100% CAT BKN)</b>, disusun berdasarkan <b>KepmenPAN-RB No. 674/2026</b>, <b>EYD Edisi V</b>, <b>UU ASN No. 20/2023</b>, <b>PermenPAN-RB No. 32/2020</b>, <b>Perpres 95/2018 (SPBE)</b>, <b>Perpres 39/2019 (SDI)</b>, dan <b>UU No. 27/2022 (UU PDP)</b>.
      </p>

      <div class="cover-grid">
        <div>
          <div class="cover-stat-lbl">Peserta &amp; Formasi</div>
          <div class="cover-stat-val">Muhammad Arifin · S-1 Teknologi Informasi</div>
        </div>
        <div>
          <div class="cover-stat-lbl">Target Skor Kompetitif</div>
          <div class="cover-stat-val">SKD ≥ 445/550 (40%) · SKB ≥ 400/500 (60%)</div>
        </div>
        <div>
          <div class="cover-stat-lbl">Jadwal Utama BKN</div>
          <div class="cover-stat-val">SKD: 2–21 Feb 2027 · SKB: 30 Mar–6 Apr 2027</div>
        </div>
        <div>
          <div class="cover-stat-lbl">Cakupan E-Book</div>
          <div class="cover-stat-val">10 Modul · 10 Studi Kasus · 30 Kuis + Kunci · 6 Cheat Sheet</div>
        </div>
      </div>

      <div class="toc-box">
        <div class="eyebrow">DAFTAR ISI MODUL</div>
        ${STUDY_MODULES.map(m => `
          <div class="toc-row">
            <span><b>${esc(m.code)}</b> (${esc(m.subtest)}) — ${esc(m.title)}</span>
            <span class="mono">${m.estMinutes} mnt</span>
          </div>
        `).join("")}
        <div class="toc-row">
          <span><b>LAMPIRAN</b> — 6 Cheat Sheet Ringkasan Kilat H-7 Ujian (TWK · TIU · TKP · SKB)</span>
          <span class="mono">Ringkasan</span>
        </div>
      </div>
    </div>

    <div class="mono" style="border-top: 1px solid #DCD8CE; padding-top: 10px; display: flex; justify-content: space-between;">
      <span>CPNS 2026 Study Desk · Editorial Print Edition</span>
      <span>Disusun 27 Desember 2026</span>
    </div>
  </div>

  ${STUDY_MODULES.map(renderModule).join("")}
  ${cheatHtml}
</body>
</html>`;

const browserPaths = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
  "/Applications/Chromium.app/Contents/MacOS/Chromium"
];
const browser = browserPaths.find(p => fs.existsSync(p));
if (!browser) {
  console.error("No headless Chromium/Chrome/Brave binary found for PDF compilation.");
  process.exit(1);
}

const tmpHtml = path.join(os.tmpdir(), `cpns2026_ebook_${Date.now()}.html`);
fs.writeFileSync(tmpHtml, html, "utf8");
fs.mkdirSync(publicDir, { recursive: true });
fs.mkdirSync(path.dirname(docsPdfPath), { recursive: true });

try {
  execFileSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--no-pdf-header-footer",
    `--print-to-pdf=${docsPdfPath}`,
    `file://${tmpHtml}`
  ], { stdio: "pipe" });

  fs.copyFileSync(docsPdfPath, publicPdfPath);
  const sizeKb = (fs.statSync(docsPdfPath).size / 1024).toFixed(1);
  console.log(JSON.stringify({
    ok: true,
    browser: path.basename(browser),
    docsPdfPath,
    publicPdfPath,
    sizeKb: Number(sizeKb)
  }));
} finally {
  if (fs.existsSync(tmpHtml)) fs.unlinkSync(tmpHtml);
}
