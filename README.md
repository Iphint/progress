# CPNS 2026 Study Desk (React + Vite · Anti-Slop Design)

Aplikasi **React + Vite** untuk *study tracker, CAT tryout simulator, riset soal & pembahasan detail, error log, dan review* persiapan **CPNS 2026–2027** (Muhammad Arifin — **Pranata Komputer Ahli Pertama, Kementerian Hukum · Kantor Wilayah**).

---

## Cara Menjalankan

```bash
cd "/Users/iphint/Freelance/Plan/cpns-tracker"
npm install        # hanya sekali pertama kali
npm run dev        # jalankan dev server (http://localhost:5173)
```

Untuk membangun bundle produksi ke folder `dist/`:

```bash
npm run build
npm run preview
```

---

## Fitur Utama (10 Menu Sidebar)

1. **Dashboard & Review (`1`)** — Countdown real-time menuju Administrasi, SKD (Feb 2027), dan SKB (Mar 2027), KPI Ledger 4 metrik, grafik tren skor SKD SVG, jadwal fleksibel selaras jam mengajar SPINS, auto-review dinamis, dan Pomodoro timer.
2. **Roadmap Belajar (`2`)** — Alur belajar berurutan **Chapter 1 → Finish (10 Chapter)** dengan visual jalur vertikal, tombol **Eksekusi Langsung** (otomatis meluncurkan Modul Belajar, Drill/Full CAT, Riset Soal, atau Cheat Sheet), sinkronisasi penguasaan Kisi-Kisi, checklist langkah per chapter, tombol Review, self-review kesiapan, dan tombol **Tandai Selesai & Lanjut**.
3. **Modul & PDF (`3`)** — 10 modul pembelajaran terstruktur berbasis regulasi resmi CPNS 2026 (**KepmenPAN-RB 674/2026**, **EYD V**, **Amandemen UUD 1945**, **UU ASN 20/2023 BerAKHLAK**, **PermenPAN-RB 32/2020**, **Perpres 95/2018 SPBE**, **Perpres 39/2019 SDI**, **UU 27/2022 PDP**, COBIT/ITIL/TOGAF, SQL/RPL, CIDR/Cloud/OWASP) lengkap dengan **Mode Uji Hafalan (Active Recall)**, 10 studi kasus live, 30 kuis cek pemahaman live, cetak PDF per modul, serta tombol unduh **E-Book PDF Lengkap** (`docs/Modul_Belajar_Lengkap_CPNS_2026_Prakom_Kemenkum.pdf`).
4. **Checklist Harian (`4`)** — Checklist persiapan bertahap per fase + tambah target kustom.
5. **Kisi-Kisi SKD & SKB (`5`)** — Matriks penguasaan materi SKD 2026 & SKB Pranata Komputer.
6. **Tryout Tracker (`6`)** — Pencatatan skor tryout SKD & SKB + kalkulator simulasi integrasi nilai akhir (40% SKD + 60% SKB).
7. **Simulasi CAT (`7`)** — 6 paket ujian CAT BKN (Full SKD 110 soal/100 mnt, Mini SKD 35 soal/32 mnt, Full SKB Prakom 50 soal/45 mnt, Drill TWK/TIU/TKP) dengan timer, auto-save sesi, navigasi nomor, integrasi ke Tryout Tracker & Error Log, tombol langsung **Bedah di Riset**, serta import bank soal `.json`.
8. **Riset Soal & Bedah (`8`)** — Eksplorasi 160+ soal CPNS 2026 dengan pencarian penuh, filter subtes/topik/bookmark, bedah opsi per opsi, trik cepat taktis, catatan pribadi, generator **Prompt Bedah AI**, 4 tautan riset eksternal terkurasi, dan tab **Cheat Sheet & Pola 2026**.
9. **Error Log & Flashcard (`9`)** — Buku kesalahan soal, grafik distribusi penyebab salah, dan mode Flashcard review aktif.
10. **Referensi & Jadwal (`0`)** — Alokasi waktu 100 menit CAT, daftar platform tryout, kanal YouTube, dan regulasi rujukan.

---

## Struktur Folder

```text
cpns-tracker/
├── index.html                    # Entry HTML Vite + font Fraunces, Plus Jakarta Sans & JetBrains Mono
├── package.json                  # React 19 + Vite 6
├── vite.config.js                # Konfigurasi Vite (base: "./", port 5173)
├── README.md                     # Panduan ini
├── docs/                         # Dokumentasi desain, aturan anti-slop & masterplan (.md)
│   ├── anti-ai-slop.md
│   ├── design.md
│   ├── 01_Profil_dan_Analisis_CPNS_2026.md
│   ├── 02_Checklist_Berkas_dan_Timeline_SSCASN_2026.md
│   ├── 03_Strategi_Lolos_CPNS_2026.md
│   ├── 04_Masterplan_Belajar_dan_Tryout_CPNS_2026.md
│   └── 05_Checklist_Harian_dan_Tracker_Tryout.md
└── src/
    ├── main.jsx                  # React root + TrackerProvider
    ├── App.jsx                   # Shell navigasi, pintasan keyboard (1–8, T) & bridge Simulator → Riset
    ├── context/
    │   └── TrackerContext.jsx    # Persistensi localStorage (kompatibel v1), bookmark/catatan riset, backup JSON & export MD
    ├── data/
    │   ├── defaults.js           # Milestone, jadwal SPINS, kisi-kisi SKD/SKB & referensi
    │   ├── bankTwk.js            # 30 soal TWK HOTS & EYD V
    │   ├── bankTiu.js            # 35 soal TIU 2026 (Silogisme, Induktif, Kecukupan Data, 6 Matriks SVG)
    │   ├── bankTkp.js            # 45 soal TKP skala 1–5 (6 aspek)
    │   ├── bankSkb.js            # 50 soal SKB Pranata Komputer Kemenkum
    │   ├── cheatSheets.js        # 6 modul Cheat Sheet & pola cepat CPNS 2026
    │   └── roadmap.js            # 10 Chapter Roadmap berurutan (Chapter 1 → Finish)
    ├── styles/
    │   ├── tokens.css            # Design tokens Editorial Study Desk (Warm Paper / Obsidian + Deep Vermilion)
    │   ├── layout.css            # Sidebar tetap, KPI ledger, milestone ribbon, mobile drawer
    │   └── components.css        # Komponen UI, CAT simulator & master-detail Research explorer
    ├── components/
    │   ├── Icons.jsx             # Ikon SVG monoline 1.7px (zero emoji)
    │   ├── Sidebar.jsx           # Sidebar 8 menu, countdown SKD, tema & backup/restore
    │   ├── ScoreChart.jsx        # Grafik SVG tren skor SKD
    │   ├── FiguralVisual.jsx     # 6 renderer SVG figural & matriks 3×3
    │   └── Toast.jsx             # Notifikasi toast singkat
    └── pages/
        ├── DashboardPage.jsx
        ├── RoadmapPage.jsx
        ├── ChecklistPage.jsx
        ├── SyllabusPage.jsx
        ├── TryoutPage.jsx
        ├── SimulatorPage.jsx
        ├── ResearchPage.jsx
        ├── ErrorLogPage.jsx
        └── ReferencesPage.jsx
```

---

## Pintasan Keyboard

- **`1` – `9`, `0`:** Pindah langsung antar 10 menu sidebar (`2` = Roadmap Belajar, `3` = Modul & PDF, `7` = Simulasi CAT, `8` = Riset Soal & Bedah, `0` = Referensi).
- **`T`:** Ganti tema Terang / Gelap.
- **Saat Ujian CAT Berlangsung:** `A`–`E` pilih opsi, `←` / `→` pindah soal, `R` tandai ragu-ragu.
