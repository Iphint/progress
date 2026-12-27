/* ==========================================================================
   Sequential Study Roadmap — Chapter 1 to Finish (CPNS 2026–2027)
   Muhammad Arifin · Pranata Komputer Ahli Pertama, Kementerian Hukum (Kanwil)
   ========================================================================== */

export const ROADMAP_CHAPTERS = [
  {
    id: "ch01",
    number: 1,
    code: "CH 01",
    phase: "FASE0",
    phaseLabel: "Fase 0 · Baseline",
    title: "Diagnostik Baseline & Pemanasan CAT BKN",
    duration: "Hari 1 – 2 · ±2,5 jam",
    goal: "Ukur skor awal tanpa belajar dulu agar tahu celah sebenarnya di TWK, TIU, dan TKP serta terbiasa dengan ritme CAT 100 menit.",
    passCriteria: "1× simulasi diagnostik tercatat di Tryout Tracker + daftar soal salah awal masuk Error Log.",
    syllabusIds: [],
    steps: [
      { id: "ch01_s1", label: "Kenali alokasi waktu 100 menit CAT (TKP 38m → TIU 32m → TWK 24m → Review 6m) di Referensi" },
      { id: "ch01_s2", label: "Kerjakan Full CAT SKD 2026 (110 soal) sebagai diagnostik baseline tanpa lihat catatan" },
      { id: "ch01_s3", label: "Simpan hasil skor baseline ke Tryout Tracker untuk acuan grafik Dashboard" },
      { id: "ch01_s4", label: "Kirim minimal 5 soal terlemah dari hasil ujian ke Error Log" }
    ],
    primaryAction: { label: "Eksekusi Full CAT SKD", type: "SIMULATOR", presetId: "full_skd" },
    secondaryActions: [
      { label: "Buka Tryout Tracker", type: "VIEW", viewId: "tryout" },
      { label: "Cek Strategi 100 Menit", type: "VIEW", viewId: "references" }
    ],
    reviewActions: [
      { label: "Review Error Log", type: "ERRORLOG" },
      { label: "Catat +45m Belajar", type: "LOG_STUDY", minutes: 45, topic: "Tryout SKD" }
    ]
  },
  {
    id: "ch02",
    number: 2,
    code: "CH 02",
    phase: "SKD",
    phaseLabel: "SKD · TWK HOTS",
    title: "Pembeda Tajam TWK: Nasionalisme, Integritas & Bela Negara",
    duration: "Hari 3 – 5 · ±3 jam",
    goal: "Kuasai perbedaan penalaran kasus 3 topik TWK yang paling sering tertukar agar tidak terjebak pengecoh.",
    passCriteria: "Drill TWK ≥ 55/75 dan 3 topik kisi-kisi TWK awal minimal status Paham.",
    syllabusIds: ["s_twk1", "s_twk2", "s_twk3"],
    steps: [
      { id: "ch02_s1", label: "Pelajari Cheat Sheet pembeda Integritas vs Bela Negara vs Nasionalisme" },
      { id: "ch02_s2", label: "Bedah minimal 15 soal TWK penalaran kasus & pahami alasan pengecoh di Riset Soal" },
      { id: "ch02_s3", label: "Eksekusi Drill Cepat TWK HOTS (15 soal / 15 menit)" },
      { id: "ch02_s4", label: "Masukkan pola kasus yang tertukar ke Error Log lalu uji ulang lewat Flashcard" }
    ],
    primaryAction: { label: "Eksekusi Drill TWK (15 Soal)", type: "SIMULATOR", presetId: "drill_twk" },
    secondaryActions: [
      { label: "Buka Modul 01 (Live/PDF)", type: "MODULE", moduleId: "mod01" },
      { label: "Bedah Soal TWK", type: "RESEARCH", subtest: "TWK", mode: "EXPLORER" },
      { label: "Cheat Sheet TWK", type: "RESEARCH", subtest: "TWK", mode: "CHEATSHEET" }
    ],
    reviewActions: [
      { label: "Flashcard Error Log", type: "FLASHCARD" },
      { label: "Catat +30m TWK", type: "LOG_STUDY", minutes: 30, topic: "TWK" }
    ]
  },
  {
    id: "ch03",
    number: 3,
    code: "CH 03",
    phase: "SKD",
    phaseLabel: "SKD · TWK Pilar & EYD V",
    title: "Pilar Negara (Pancasila & UUD 1945) + Bahasa Indonesia EYD V",
    duration: "Hari 6 – 8 · ±3 jam",
    goal: "Amankan poin pasti dari aplikasi Sila 1–5, pasal pokok UUD 1945, kalimat efektif, dan pembaruan EYD Edisi V.",
    passCriteria: "Drill TWK ≥ 60/75 (setara TWK 110–120 di Full SKD) & seluruh kisi-kisi TWK terpetakan.",
    syllabusIds: ["s_twk4", "s_twk5", "s_twk6"],
    steps: [
      { id: "ch03_s1", label: "Hafalkan aturan baru EYD V (maha-, monoftong eu, partikel -pun, huruf kapital & kata baku)" },
      { id: "ch03_s2", label: "Bedah soal Pilar Negara & EYD V di Riset Soal lalu tulis catatan pribadi" },
      { id: "ch03_s3", label: "Eksekusi Drill Cepat TWK HOTS dengan target akurasi ≥ 80%" },
      { id: "ch03_s4", label: "Review semua kartu Error Log TWK hingga status Paham" }
    ],
    primaryAction: { label: "Eksekusi Drill TWK (15 Soal)", type: "SIMULATOR", presetId: "drill_twk" },
    secondaryActions: [
      { label: "Buka Modul 02 (UUD & EYD V)", type: "MODULE", moduleId: "mod02" },
      { label: "Bedah Soal EYD & Pilar", type: "RESEARCH", subtest: "TWK", mode: "EXPLORER" },
      { label: "Cheat Sheet EYD V", type: "RESEARCH", subtest: "TWK", mode: "CHEATSHEET" }
    ],
    reviewActions: [
      { label: "Flashcard Error Log", type: "FLASHCARD" },
      { label: "Catat +30m TWK", type: "LOG_STUDY", minutes: 30, topic: "TWK" }
    ]
  },
  {
    id: "ch04",
    number: 4,
    code: "CH 04",
    phase: "SKD",
    phaseLabel: "SKD · TIU Bagian 1",
    title: "Lumbung Skor TIU: Silogisme, Penalaran Induktif & Berhitung Cepat",
    duration: "Hari 9 – 11 · ±3 jam",
    goal: "Optimalkan keunggulan logika IT untuk memanen poin cepat di Silogisme, Induktif 2026, Deret, dan Pecahan Istimewa.",
    passCriteria: "Drill TIU ≥ 60/75 dengan kecepatan rata-rata ≤ 50 detik per soal.",
    syllabusIds: ["s_tiu1", "s_tiu2", "s_tiu3"],
    steps: [
      { id: "ch04_s1", label: "Kuasai Cheat Sheet pecahan istimewa, Modus Tollens, Kontraposisi & De Morgan" },
      { id: "ch04_s2", label: "Bedah soal Silogisme, Penalaran Induktif & Deret di Riset Soal TIU" },
      { id: "ch04_s3", label: "Eksekusi Drill Cepat TIU 2026 (15 soal / 15 menit) fokus kecepatan" },
      { id: "ch04_s4", label: "Catat jebakan negasi atau salah hitung ke Error Log & review Flashcard" }
    ],
    primaryAction: { label: "Eksekusi Drill TIU (15 Soal)", type: "SIMULATOR", presetId: "drill_tiu" },
    secondaryActions: [
      { label: "Buka Modul 03 (TIU Verbal)", type: "MODULE", moduleId: "mod03" },
      { label: "Bedah Soal TIU", type: "RESEARCH", subtest: "TIU", mode: "EXPLORER" },
      { label: "Cheat Sheet TIU 2026", type: "RESEARCH", subtest: "TIU", mode: "CHEATSHEET" }
    ],
    reviewActions: [
      { label: "Flashcard Error Log", type: "FLASHCARD" },
      { label: "Catat +30m TIU", type: "LOG_STUDY", minutes: 30, topic: "TIU" }
    ]
  },
  {
    id: "ch05",
    number: 5,
    code: "CH 05",
    phase: "SKD",
    phaseLabel: "SKD · TIU Update 2026",
    title: "TIU Update 2026: Kecukupan Data, Kuantitatif & Matriks 3×3",
    duration: "Hari 12 – 14 · ±3 jam",
    goal: "Taklukkan tipe soal pembeda CPNS 2026 (Kecukupan Data & Matriks Figural SVG) guna mengejar skor TIU 150–165.",
    passCriteria: "Drill TIU ≥ 65/75 & seluruh 6 soal visual Figural-Matriks dipahami polanya.",
    syllabusIds: ["s_tiu4", "s_tiu5", "s_tiu6"],
    steps: [
      { id: "ch05_s1", label: "Latih disiplin uji terpisah (1) lalu (2) untuk soal Kecukupan Data" },
      { id: "ch05_s2", label: "Bedah seluruh 6 soal Figural & Matriks 3×3 SVG di Riset Soal" },
      { id: "ch05_s3", label: "Eksekusi Drill Cepat TIU 2026 & terapkan aturan skip > 60 detik" },
      { id: "ch05_s4", label: "Review semua Error Log TIU dan naikkan status Kisi-Kisi TIU ke Kuasai" }
    ],
    primaryAction: { label: "Eksekusi Drill TIU (15 Soal)", type: "SIMULATOR", presetId: "drill_tiu" },
    secondaryActions: [
      { label: "Buka Modul 04 (Numerik & Matriks)", type: "MODULE", moduleId: "mod04" },
      { label: "Bedah Matriks & Kecukupan Data", type: "RESEARCH", subtest: "TIU", mode: "EXPLORER" },
      { label: "Cheat Sheet TIU 2026", type: "RESEARCH", subtest: "TIU", mode: "CHEATSHEET" }
    ],
    reviewActions: [
      { label: "Flashcard Error Log", type: "FLASHCARD" },
      { label: "Catat +30m TIU", type: "LOG_STUDY", minutes: 30, topic: "TIU" }
    ]
  },
  {
    id: "ch06",
    number: 6,
    code: "CH 06",
    phase: "SKD",
    phaseLabel: "SKD · TKP Skala 1–5",
    title: "Dominasi 6 Aspek TKP: Mindset Birokrasi ASN Skor 5",
    duration: "Hari 15 – 18 · ±3,5 jam",
    goal: "Selesaikan 45 soal TKP dalam ≤ 38 menit dengan konsistensi skor 195–208 lewat teknik baca kalimat tanya terakhir dulu.",
    passCriteria: "Drill TKP ≥ 65/75 (rata-rata ≥ 4,3/soal) & bedah perbedaan opsi skor 5 vs 4.",
    syllabusIds: ["s_tkp1", "s_tkp2", "s_tkp3", "s_tkp4", "s_tkp5", "s_tkp6"],
    steps: [
      { id: "ch06_s1", label: "Pelajari Cheat Sheet kata kunci skor 5 untuk 6 aspek TKP" },
      { id: "ch06_s2", label: "Bedah minimal 20 soal TKP di Riset Soal — bandingkan opsi skor 5 vs skor 4" },
      { id: "ch06_s3", label: "Eksekusi Drill Cepat TKP (15 soal / 15 menit) tanpa berlama-lama di 1 soal" },
      { id: "ch06_s4", label: "Catat pola jebakan (misal: menolong tapi langgar SOP) ke Error Log" }
    ],
    primaryAction: { label: "Eksekusi Drill TKP (15 Soal)", type: "SIMULATOR", presetId: "drill_tkp" },
    secondaryActions: [
      { label: "Buka Modul 05 (TKP BerAKHLAK)", type: "MODULE", moduleId: "mod05" },
      { label: "Bedah Bobot TKP 5→1", type: "RESEARCH", subtest: "TKP", mode: "EXPLORER" },
      { label: "Cheat Sheet 6 Aspek TKP", type: "RESEARCH", subtest: "TKP", mode: "CHEATSHEET" }
    ],
    reviewActions: [
      { label: "Flashcard Error Log", type: "FLASHCARD" },
      { label: "Catat +30m TKP", type: "LOG_STUDY", minutes: 30, topic: "TKP" }
    ]
  },
  {
    id: "ch07",
    number: 7,
    code: "CH 07",
    phase: "SKD",
    phaseLabel: "SKD · Evaluasi & Stamina",
    title: "Simulasi Stamina Full SKD 100 Menit & Kunci Skor 445+",
    duration: "Minggu 3 – 4 · Akhir Pekan & Sela SPINS",
    goal: "Bangun stamina 100 menit penuh, jaga tempo hari kerja SPINS via Mini CAT, dan konsisten lulus PG + tembus Top 240 Kemenkum Kanwil.",
    passCriteria: "Minimal 2× Full Tryout SKD tercatat di Tracker dengan skor total ≥ 445 (Lulus PG).",
    syllabusIds: [],
    steps: [
      { id: "ch07_s1", label: "Hari kerja SPINS: kerjakan minimal 2× Mini CAT SKD (32 menit) untuk jaga ritme" },
      { id: "ch07_s2", label: "Akhir pekan: kerjakan Full CAT SKD 2026 (110 soal / 100 menit) kondisi ujian asli" },
      { id: "ch07_s3", label: "Simpan hasil ke Tryout Tracker & pantau tren kenaikan grafik di Dashboard" },
      { id: "ch07_s4", label: "Bedah semua soal salah dari hasil CAT melalui tombol Bedah di Riset & Flashcard" }
    ],
    primaryAction: { label: "Eksekusi Full CAT SKD (100 mnt)", type: "SIMULATOR", presetId: "full_skd" },
    secondaryActions: [
      { label: "Mini CAT Sela SPINS (32 mnt)", type: "SIMULATOR", presetId: "mini_skd" },
      { label: "Cek Grafik Tryout Tracker", type: "VIEW", viewId: "tryout" }
    ],
    reviewActions: [
      { label: "Flashcard Error Log", type: "FLASHCARD" },
      { label: "Cek Auto-Review Dashboard", type: "VIEW", viewId: "dashboard" }
    ]
  },
  {
    id: "ch08",
    number: 8,
    code: "CH 08",
    phase: "SKB",
    phaseLabel: "SKB · Pilar 1 Regulasi (60%)",
    title: "Sprint SKB Prakom: 4 Regulasi Wajib TI Pemerintahan",
    duration: "Pasca SKD · Minggu 1 – 2",
    goal: "Kuasai pembeda skor tertinggi SKB Prakom: PermenPAN-RB 32/2020, SPBE, Satu Data Indonesia, dan UU Pelindungan Data Pribadi.",
    passCriteria: "Keempat regulasi wajib minimal status Paham/Kuasai & 20+ soal regulasi SKB sudah dibedah.",
    syllabusIds: ["b_reg1", "b_reg2", "b_reg3", "b_reg4"],
    steps: [
      { id: "ch08_s1", label: "Pelajari Cheat Sheet 4 Regulasi Wajib (3 Unsur Prakom, 6 Domain SPBE, 4 Prinsip SDI, 3×24 jam PDP)" },
      { id: "ch08_s2", label: "Bedah soal regulasi SKB di Riset Soal & verifikasi pasal melalui tautan JDIH BPK" },
      { id: "ch08_s3", label: "Catat pembeda peran (Pembina Data vs Walidata vs Produsen; Pengendali vs Prosesor) di Error Log" },
      { id: "ch08_s4", label: "Tandai penguasaan 4 regulasi wajib pada panel Kisi-Kisi di bawah" }
    ],
    primaryAction: { label: "Bedah Soal Regulasi SKB", type: "RESEARCH", subtest: "SKB", mode: "EXPLORER" },
    secondaryActions: [
      { label: "Modul 06 (PermenPAN-RB 32/2020)", type: "MODULE", moduleId: "mod06" },
      { label: "Modul 07 (SPBE, SDI & UU PDP)", type: "MODULE", moduleId: "mod07" },
      { label: "Cheat Sheet 4 Regulasi", type: "RESEARCH", subtest: "SKB", mode: "CHEATSHEET" }
    ],
    reviewActions: [
      { label: "Flashcard Error Log", type: "FLASHCARD" },
      { label: "Catat +45m SKB Regulasi", type: "LOG_STUDY", minutes: 45, topic: "SKB Prakom" }
    ]
  },
  {
    id: "ch09",
    number: 9,
    code: "CH 09",
    phase: "SKB",
    phaseLabel: "SKB · Pilar 2 & 3 Teknis",
    title: "Sprint SKB Prakom: Tata Kelola TI (COBIT/ITIL/TOGAF) & Teknis IT",
    duration: "Pasca SKD · Minggu 3 – 4",
    goal: "Kunci bobot 60% SKB lewat penguasaan IT Governance (COBIT, ITIL, TOGAF, ISO 27001) serta teknis SQL, RPL, Subnetting CIDR, & Cloud.",
    passCriteria: "Simulasi SKB Prakom 50 soal mencapai akurasi ≥ 80% (konversi ≥ 400/500) & cek integrasi 40%/60%.",
    syllabusIds: ["b_gov1", "b_gov2", "b_gov3", "b_gov4", "b_tek1", "b_tek2", "b_tek3", "b_tek4", "b_tek5"],
    steps: [
      { id: "ch09_s1", label: "Review Cheat Sheet Teknis SKB (CIDR /24–/30, Port TCP/IP, COBIT EDM–MEA, TOGAF ADM, Normalisasi)" },
      { id: "ch09_s2", label: "Bedah soal tata kelola & teknis SKB di Riset Soal serta tambahkan catatan rumus" },
      { id: "ch09_s3", label: "Eksekusi Simulasi SKB Prakom Kemenkum (50 soal / 45 menit)" },
      { id: "ch09_s4", label: "Simpan skor SKB ke Tryout Tracker & uji kalkulator Nilai Akhir Integrasi (40% SKD + 60% SKB)" }
    ],
    primaryAction: { label: "Eksekusi Simulasi SKB (50 Soal)", type: "SIMULATOR", presetId: "full_skb" },
    secondaryActions: [
      { label: "Modul 08 (COBIT/ITIL/TOGAF)", type: "MODULE", moduleId: "mod08" },
      { label: "Modul 09 (SQL & RPL)", type: "MODULE", moduleId: "mod09" },
      { label: "Modul 10 (Jaringan & Cloud)", type: "MODULE", moduleId: "mod10" }
    ],
    reviewActions: [
      { label: "Flashcard Error Log", type: "FLASHCARD" },
      { label: "Catat +45m SKB Teknis", type: "LOG_STUDY", minutes: 45, topic: "SKB Prakom" }
    ]
  },
  {
    id: "ch10",
    number: 10,
    code: "FINISH",
    phase: "FINISH",
    phaseLabel: "Finish · Tapering & Hari-H",
    title: "Final Review, Tapering H-3 & Siap Ujian CAT Kemenkum",
    duration: "H-7 sampai Hari-H Ujian",
    goal: "Bersihkan seluruh Error Log, jaga ketenangan mental, verifikasi kelengkapan logistik ujian, dan arsipkan laporan progres akhir.",
    passCriteria: "0 kartu Error Log terbuka, berkas ujian siap, istirahat cukup H-1.",
    syllabusIds: [],
    steps: [
      { id: "ch10_s1", label: "Selesaikan seluruh kartu terbuka di Error Log Flashcard (hindari materi baru H-2)" },
      { id: "ch10_s2", label: "Cek seluruh kelengkapan Administrasi & Logistik (KTP asli, Kartu Ujian, baju hitam-putih, rute lokasi)" },
      { id: "ch10_s3", label: "Baca ulang 6 Cheat Sheet satu putaran santai untuk penyegaran memori jangka pendek" },
      { id: "ch10_s4", label: "Unduh Laporan Review (.md) & Backup JSON sebagai rekam jejak persiapan akhir" }
    ],
    primaryAction: { label: "Uji Final Flashcard Error Log", type: "FLASHCARD" },
    secondaryActions: [
      { label: "Cek Checklist Administrasi", type: "VIEW", viewId: "checklist" },
      { label: "Buka Semua Cheat Sheet", type: "RESEARCH", subtest: "ALL", mode: "CHEATSHEET" }
    ],
    reviewActions: [
      { label: "Cek Dashboard Kesiapan", type: "VIEW", viewId: "dashboard" },
      { label: "Export Laporan Review (.md)", type: "EXPORT_MD" }
    ]
  }
];
