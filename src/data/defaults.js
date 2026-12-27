/* Default State, Milestones, Group Meta & References */
export const STORAGE_KEY = "cpns2026_arifin_tracker_v1";
export const MILESTONES = [
  {
    "label": "Pengumuman Administrasi",
    "sub": "5 – 8 Jan 2027",
    "date": "2027-01-05"
  },
  {
    "label": "SKD CAT BKN (Bobot 40%)",
    "sub": "2 – 21 Feb 2027",
    "date": "2027-02-02"
  },
  {
    "label": "SKB CAT BKN (Bobot 60%)",
    "sub": "30 Mar – 6 Apr 2027",
    "date": "2027-03-30"
  }
];
export const GROUP_META = {
  "fase0": {
    "short": "Fase 0 · Libur",
    "label": "Fase 0 — Golden Window Libur Akhir Tahun (26 Des 2026 – 3 Jan 2027)"
  },
  "w2": {
    "short": "Minggu 2",
    "label": "Minggu 2 — Perkuatan TWK & TKP (4 – 10 Jan 2027 · SPINS Masuk)"
  },
  "w3": {
    "short": "Minggu 3",
    "label": "Minggu 3 — Kecepatan TIU & Akurasi TKP (11 – 17 Jan 2027)"
  },
  "w4": {
    "short": "Minggu 4",
    "label": "Minggu 4 — Simulasi Stamina & Target 445+ (18 – 24 Jan 2027)"
  },
  "w5": {
    "short": "Minggu 5",
    "label": "Minggu 5 — Tapering & Hari-H SKD (25 Jan – Feb 2027)"
  },
  "skb": {
    "short": "Sprint SKB",
    "label": "Sprint SKB Pranata Komputer Ahli Pertama (Pasca SKD – Mar 2027)"
  },
  "admin": {
    "short": "Administrasi",
    "label": "Administrasi & Logistik Ujian"
  }
};
export const REFERENCES = {
  "catStrategy": [
    {
      "time": "MENIT 0 – 38",
      "title": "TKP · 45 Soal",
      "color": "var(--success)",
      "tip": "Baca kalimat pertanyaan terakhir dulu, baru konteks soal."
    },
    {
      "time": "MENIT 38 – 70",
      "title": "TIU · 35 Soal",
      "color": "var(--accent)",
      "tip": "Kejar 150+. Skip hitungan >1 menit, tandai untuk balik di akhir."
    },
    {
      "time": "MENIT 70 – 94",
      "title": "TWK · 30 Soal",
      "color": "var(--warning)",
      "tip": "Fokus penalaran kasus: Integritas, Bela Negara, Pilar Negara, EYD."
    },
    {
      "time": "MENIT 94 – 100",
      "title": "Review · 6 Menit",
      "color": "var(--text-secondary)",
      "tip": "Selesaikan soal ter-skip & pastikan 0 soal kosong (tanpa minus)."
    }
  ],
  "groups": [
    {
      "title": "Platform Tryout & Simulasi CAT SKD",
      "links": [
        {
          "name": "Simulasi CAT BKN Resmi",
          "badge": "Gratis · Wajib",
          "badgeCls": "pill-success",
          "desc": "Antarmuka 100% asli seperti hari-H ujian BKN.",
          "url": "https://cat.bkn.go.id/simulasi"
        },
        {
          "name": "tryoutCASN.id",
          "badge": "Ranking Prediktif",
          "badgeCls": "pill-accent",
          "desc": "110 soal/100 menit, analitik sub-materi lemah & mode kilat.",
          "url": "https://tryoutcasn.id"
        },
        {
          "name": "SmartCASN",
          "desc": "Penilaian akurat aturan BKN + grafik progres & pembahasan.",
          "url": "https://smartcasn.com"
        },
        {
          "name": "Ruang Tryout / Kelas ASN",
          "desc": "Bank soal HOTS terbaru & radar kekuatan materi.",
          "url": "https://ruangtryout.id"
        },
        {
          "name": "InfoCPNS",
          "badge": "Tryout Akbar",
          "badgeCls": "pill-neutral",
          "desc": "Tryout akbar gratis berkala untuk tes ranking nasional.",
          "url": "https://infocpns.id"
        }
      ]
    },
    {
      "title": "Channel YouTube SKD Terpilih",
      "links": [
        {
          "name": "Privat Al Faiz",
          "badge": "TIU · TWK · FR",
          "badgeCls": "pill-accent",
          "desc": "Konsep runtut, trik cepat TIU, penalaran TWK & pembahasan FR.",
          "url": "https://www.youtube.com/results?search_query=Privat+Al+Faiz+CPNS+SKD"
        },
        {
          "name": "Ping Lie",
          "badge": "Spesialis TIU",
          "badgeCls": "pill-neutral",
          "desc": "Trik kilat silogisme, kecukupan data, kuantitatif & matriks.",
          "url": "https://www.youtube.com/results?search_query=Ping+Lie+TIU+CPNS"
        },
        {
          "name": "Viracun",
          "badge": "TKP & TWK",
          "badgeCls": "pill-neutral",
          "desc": "Bedah logika opsi 1–5 TKP ala birokrasi ASN & ringkasan TWK.",
          "url": "https://www.youtube.com/results?search_query=Viracun+TKP+TWK+CPNS"
        },
        {
          "name": "Fandi AP",
          "desc": "Manajemen waktu CAT 100 menit & bedah soal HOTS.",
          "url": "https://www.youtube.com/results?search_query=Fandi+AP+CPNS+SKD"
        },
        {
          "name": "Mohammad Arif",
          "desc": "Strategi holistik tembus peringkat atas SKD.",
          "url": "https://www.youtube.com/results?search_query=Mohammad+Arif+CPNS+SKD"
        }
      ]
    },
    {
      "title": "Sumber Belajar SKB Pranata Komputer",
      "links": [
        {
          "name": "YouTube: Basz Channels",
          "badge": "Gratis",
          "badgeCls": "pill-success",
          "desc": "Rujukan utama kisi-kisi Prakom & PermenPAN-RB 32/2020.",
          "url": "https://www.youtube.com/results?search_query=Basz+Channels+SKB+Pranata+Komputer"
        },
        {
          "name": "YouTube: Tri Fun Trik",
          "desc": "Latihan soal CAT jaringan, infrastruktur TI, database & ITSM.",
          "url": "https://www.youtube.com/results?search_query=Tri+Fun+Trik+SKB+Pranata+Komputer"
        },
        {
          "name": "Vello School",
          "badge": "Tryout Khusus Prakom",
          "badgeCls": "pill-accent",
          "desc": "Paket modul & tryout SPBE + PermenPAN-RB 32/2020.",
          "url": "https://velloschool.com"
        },
        {
          "name": "Get ASN / MisiPNS",
          "desc": "Simulasi CAT 100 soal / 90 menit formasi Pranata Komputer.",
          "url": "https://getasn.com"
        }
      ]
    },
    {
      "title": "4 Regulasi Wajib Unduh (SKB Prakom)",
      "links": [
        {
          "name": "PermenPAN-RB No. 32 Tahun 2020",
          "desc": "Jabatan Fungsional Pranata Komputer (butir kegiatan Ahli Pertama).",
          "url": "https://peraturan.bpk.go.id/Search?keywords=Permenpan+32+2020+Pranata+Komputer"
        },
        {
          "name": "Perpres No. 95 Tahun 2018 (SPBE)",
          "desc": "4 domain SPBE, arsitektur, peta rencana & audit TIK.",
          "url": "https://peraturan.bpk.go.id/Details/96913/perpres-no-95-tahun-2018"
        },
        {
          "name": "Perpres No. 39 Tahun 2019 (Satu Data)",
          "desc": "Standar data, metadata, interoperabilitas & kode referensi.",
          "url": "https://peraturan.bpk.go.id/Details/108813/perpres-no-39-tahun-2019"
        },
        {
          "name": "UU No. 27 Tahun 2022 (UU PDP)",
          "desc": "Pelindungan Data Pribadi — pengendali, prosesor & keamanan.",
          "url": "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
        }
      ]
    }
  ]
};

const DEFAULT_TEMPLATE = {
  "theme": "light",
  "reflection": "",
  "studyLogs": [],
  "skdTryouts": [],
  "skbTryouts": [],
  "errorLogs": [],
  "checklist": [
    {
      "id": "c1",
      "group": "admin",
      "title": "Submit pendaftaran SSCASN Kemenkum — Prakom Kanwil",
      "done": true
    },
    {
      "id": "c2",
      "group": "admin",
      "title": "Simpan PDF Kartu Pendaftaran SSCASN di folder berkas/",
      "done": false
    },
    {
      "id": "c3",
      "group": "admin",
      "title": "Cek Pengumuman Hasil Seleksi Administrasi (5 – 8 Jan 2027)",
      "done": false
    },
    {
      "id": "c4",
      "group": "admin",
      "title": "Cetak Kartu Ujian SKD & cek lokasi CAT (27 Jan – 1 Feb 2027)",
      "done": false
    },
    {
      "id": "c5",
      "group": "admin",
      "title": "Siapkan KTP asli, Kartu Ujian & pakaian hitam-putih resmi",
      "done": false
    },
    {
      "id": "c6",
      "group": "admin",
      "title": "Cek Pengumuman SKD (1–7 Mar 2027) & Cetak Kartu SKB (24–29 Mar)",
      "done": false
    },
    {
      "id": "f1",
      "group": "fase0",
      "title": "Daftar & uji tampilan resmi Simulasi CAT BKN (cat.bkn.go.id/simulasi)",
      "done": false
    },
    {
      "id": "f2",
      "group": "fase0",
      "title": "Pilih 1 platform tryout utama (tryoutCASN / SmartCASN / RuangTryout)",
      "done": false
    },
    {
      "id": "f3",
      "group": "fase0",
      "title": "Kerjakan TO #1 (Diagnostik Baseline tanpa belajar dulu) & catat skor",
      "done": false
    },
    {
      "id": "f4",
      "group": "fase0",
      "title": "Tuntaskan fondasi TWK: Integritas vs Bela Negara vs Nasionalisme + UUD & EYD",
      "done": false
    },
    {
      "id": "f5",
      "group": "fase0",
      "title": "Tuntaskan pola 6 aspek TKP & teknik baca kalimat tanya terakhir dulu",
      "done": false
    },
    {
      "id": "f6",
      "group": "fase0",
      "title": "Latih tipe TIU 2026: Penalaran Induktif, Kecukupan Data & Penalaran Matriks",
      "done": false
    },
    {
      "id": "f7",
      "group": "fase0",
      "title": "Kerjakan TO #2 & catat semua soal salah ke Error Log",
      "done": false
    },
    {
      "id": "w2_1",
      "group": "w2",
      "title": "Senin: 30 mnt video TWK + 25 soal drilling TWK",
      "done": false
    },
    {
      "id": "w2_2",
      "group": "w2",
      "title": "Selasa: 30 mnt video TIU + 25 soal speed drill TIU",
      "done": false
    },
    {
      "id": "w2_3",
      "group": "w2",
      "title": "Rabu: 30 mnt video TKP + 30 soal drilling TKP",
      "done": false
    },
    {
      "id": "w2_4",
      "group": "w2",
      "title": "Kamis: 25 soal kasus TWK (Pilar Negara & B. Indonesia)",
      "done": false
    },
    {
      "id": "w2_5",
      "group": "w2",
      "title": "Jumat: 25 soal campuran TIU + TKP + review Error Log",
      "done": false
    },
    {
      "id": "w2_6",
      "group": "w2",
      "title": "Sabtu: TO #3 Full 100 menit + bedah tuntas Error Log",
      "done": false
    },
    {
      "id": "w2_7",
      "group": "w2",
      "title": "Minggu: TO #4 Full 100 menit + evaluasi (sore istirahat penuh)",
      "done": false
    },
    {
      "id": "w3_1",
      "group": "w3",
      "title": "Senin: Drilling 25 soal TWK (Integritas & Bela Negara)",
      "done": false
    },
    {
      "id": "w3_2",
      "group": "w3",
      "title": "Selasa: Speed drill 35 soal TIU (target selesai ≤ 30 menit)",
      "done": false
    },
    {
      "id": "w3_3",
      "group": "w3",
      "title": "Rabu: Drilling 45 soal TKP (target selesai ≤ 38 menit)",
      "done": false
    },
    {
      "id": "w3_4",
      "group": "w3",
      "title": "Kamis: Drilling 25 soal TWK (Nasionalisme & EYD/Kalimat Efektif)",
      "done": false
    },
    {
      "id": "w3_5",
      "group": "w3",
      "title": "Jumat: Flashcard review Error Log + Kecukupan Data & Matriks",
      "done": false
    },
    {
      "id": "w3_6",
      "group": "w3",
      "title": "Sabtu: TO #5 Full 100 menit (target TIU ≥ 145, Total ≥ 425)",
      "done": false
    },
    {
      "id": "w3_7",
      "group": "w3",
      "title": "Minggu: TO #6 Full 100 menit + bedah Error Log (sore istirahat)",
      "done": false
    },
    {
      "id": "w4_1",
      "group": "w4",
      "title": "Senin: Review Error Log TWK + 20 soal HOTS TWK",
      "done": false
    },
    {
      "id": "w4_2",
      "group": "w4",
      "title": "Selasa: Speed drill TIU campuran (silogisme, numerik, matriks)",
      "done": false
    },
    {
      "id": "w4_3",
      "group": "w4",
      "title": "Rabu: TO #7 (opsional) atau 45 soal TKP HOTS berwaktu",
      "done": false
    },
    {
      "id": "w4_4",
      "group": "w4",
      "title": "Kamis: Bedah mendalam seluruh soal salah TO #5–#7",
      "done": false
    },
    {
      "id": "w4_5",
      "group": "w4",
      "title": "Jumat: Latihan ringan 30 soal campuran jaga ritme",
      "done": false
    },
    {
      "id": "w4_6",
      "group": "w4",
      "title": "Sabtu: TO #8 Full 100 menit suasana ujian asli (target ≥ 445)",
      "done": false
    },
    {
      "id": "w4_7",
      "group": "w4",
      "title": "Minggu: TO #9 Full 100 menit suasana ujian asli (target ≥ 445)",
      "done": false
    },
    {
      "id": "w5_1",
      "group": "w5",
      "title": "Coba ulang Simulasi CAT BKN resmi untuk muscle memory",
      "done": false
    },
    {
      "id": "w5_2",
      "group": "w5",
      "title": "Kerjakan TO #10 (Tryout Final, maks H-4 sebelum ujian)",
      "done": false
    },
    {
      "id": "w5_3",
      "group": "w5",
      "title": "Flashcard review seluruh Error Log (hindari materi baru H-2)",
      "done": false
    },
    {
      "id": "w5_4",
      "group": "w5",
      "title": "Cek rute lokasi CAT & tidur 7–8 jam pada H-1",
      "done": false
    },
    {
      "id": "skb_1",
      "group": "skb",
      "title": "Bedah PermenPAN-RB No. 32/2020 (JF Pranata Komputer Ahli Pertama)",
      "done": false
    },
    {
      "id": "skb_2",
      "group": "skb",
      "title": "Bedah Perpres 95/2018 (SPBE), Perpres 39/2019 (SDI) & UU 27/2022 (PDP)",
      "done": false
    },
    {
      "id": "skb_3",
      "group": "skb",
      "title": "Kuasai framework: TOGAF, COBIT 5/2019, ITIL/ITSM, ISO 27001 & Audit TI",
      "done": false
    },
    {
      "id": "skb_4",
      "group": "skb",
      "title": "Review cepat Basis Data (Normalisasi, SQL, ACID) & RPL (SDLC, UML, Testing)",
      "done": false
    },
    {
      "id": "skb_5",
      "group": "skb",
      "title": "Review cepat Jaringan (OSI/TCP-IP, Subnetting CIDR cepat, Firewall/Cloud)",
      "done": false
    },
    {
      "id": "skb_6",
      "group": "skb",
      "title": "Kerjakan minimal 5× Full Tryout SKB Prakom (100 soal / 90 menit)",
      "done": false
    }
  ],
  "syllabus": [
    {
      "id": "s_tiu1",
      "exam": "SKD",
      "cat": "TIU · Target 150–165",
      "title": "Verbal: Silogisme (Modus Ponens, Tollens, Negasi)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_tiu2",
      "exam": "SKD",
      "cat": "TIU · Target 150–165",
      "title": "Verbal: Penalaran Induktif & Analitis (Update 2026)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_tiu3",
      "exam": "SKD",
      "cat": "TIU · Target 150–165",
      "title": "Numerik: Berhitung Cepat & Deret Angka",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_tiu4",
      "exam": "SKD",
      "cat": "TIU · Target 150–165",
      "title": "Numerik: Perbandingan Kuantitatif & Soal Cerita",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_tiu5",
      "exam": "SKD",
      "cat": "TIU · Target 150–165",
      "title": "Numerik: Kecukupan Data (Update 2026)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_tiu6",
      "exam": "SKD",
      "cat": "TIU · Target 150–165",
      "title": "Figural: Analogi, Serial & Penalaran Matriks 3×3 (Update 2026)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_tkp1",
      "exam": "SKD",
      "cat": "TKP · Target 195–208",
      "title": "Pelayanan Publik (Ramah, Solutif, Tanpa Diskriminasi, SOP)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_tkp2",
      "exam": "SKD",
      "cat": "TKP · Target 195–208",
      "title": "Jejaring Kerja (Kolaborasi & Sinergi Lintas Unit)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_tkp3",
      "exam": "SKD",
      "cat": "TKP · Target 195–208",
      "title": "Sosial Budaya (Toleransi & Adaptasi Penempatan Kanwil)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_tkp4",
      "exam": "SKD",
      "cat": "TKP · Target 195–208",
      "title": "TIK (Adopsi Teknologi & Etika/Keamanan Digital)",
      "level": 1,
      "note": "Area kuat anak IT"
    },
    {
      "id": "s_tkp5",
      "exam": "SKD",
      "cat": "TKP · Target 195–208",
      "title": "Profesionalisme (Tuntas, Disiplin, Pisahkan Urusan Pribadi)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_tkp6",
      "exam": "SKD",
      "cat": "TKP · Target 195–208",
      "title": "Anti-Radikalisme (Tolak Hoaks/Intoleransi, Moderat, Prosedural)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_twk1",
      "exam": "SKD",
      "cat": "TWK · Target 100–115",
      "title": "Nasionalisme (Cinta Tanah Air, Persatuan, Wawasan Nusantara)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_twk2",
      "exam": "SKD",
      "cat": "TWK · Target 100–115",
      "title": "Integritas (Anti-Korupsi, Gratifikasi vs Suap, Konflik Kepentingan)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_twk3",
      "exam": "SKD",
      "cat": "TWK · Target 100–115",
      "title": "Bela Negara (Kontribusi Profesi & Ancaman Non-Militer/Siber)",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_twk4",
      "exam": "SKD",
      "cat": "TWK · Target 100–115",
      "title": "Pilar Negara: Pengamalan Pancasila Sila 1–5 dalam Kasus",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_twk5",
      "exam": "SKD",
      "cat": "TWK · Target 100–115",
      "title": "Pilar Negara: UUD 1945 (Pasal Inti, Lembaga Negara, Amandemen) & NKRI",
      "level": 0,
      "note": ""
    },
    {
      "id": "s_twk6",
      "exam": "SKD",
      "cat": "TWK · Target 100–115",
      "title": "Bahasa Indonesia (EYD V, Kalimat Efektif S-P-O-K, Ide Pokok)",
      "level": 0,
      "note": ""
    },
    {
      "id": "b_reg1",
      "exam": "SKB",
      "cat": "Pilar 1 · Regulasi TI Pemerintah (Wajib)",
      "title": "PermenPAN-RB No. 32 Tahun 2020 (JF Pranata Komputer Ahli Pertama)",
      "level": 0,
      "note": ""
    },
    {
      "id": "b_reg2",
      "exam": "SKB",
      "cat": "Pilar 1 · Regulasi TI Pemerintah (Wajib)",
      "title": "Perpres No. 95 Tahun 2018 (SPBE: 4 Domain, Arsitektur, Audit TIK)",
      "level": 0,
      "note": ""
    },
    {
      "id": "b_reg3",
      "exam": "SKB",
      "cat": "Pilar 1 · Regulasi TI Pemerintah (Wajib)",
      "title": "Perpres No. 39 Tahun 2019 (Satu Data Indonesia)",
      "level": 0,
      "note": ""
    },
    {
      "id": "b_reg4",
      "exam": "SKB",
      "cat": "Pilar 1 · Regulasi TI Pemerintah (Wajib)",
      "title": "UU No. 27 Tahun 2022 (UU PDP) & UU ITE",
      "level": 0,
      "note": ""
    },
    {
      "id": "b_gov1",
      "exam": "SKB",
      "cat": "Pilar 2 · IT Enterprise, ITSM & Risiko TI",
      "title": "Arsitektur Enterprise (TOGAF ADM) & Rencana Induk TI (RITI)",
      "level": 0,
      "note": ""
    },
    {
      "id": "b_gov2",
      "exam": "SKB",
      "cat": "Pilar 2 · IT Enterprise, ITSM & Risiko TI",
      "title": "Tata Kelola TI: COBIT 5 / 2019 (EDM, APO, BAI, DSS, MEA)",
      "level": 0,
      "note": ""
    },
    {
      "id": "b_gov3",
      "exam": "SKB",
      "cat": "Pilar 2 · IT Enterprise, ITSM & Risiko TI",
      "title": "Manajemen Layanan TI: ITIL / ITSM (Incident, Problem, Change, SLA)",
      "level": 0,
      "note": ""
    },
    {
      "id": "b_gov4",
      "exam": "SKB",
      "cat": "Pilar 2 · IT Enterprise, ITSM & Risiko TI",
      "title": "Manajemen Risiko TI, ISO/IEC 27001 (SMKI), BCP/DRP & Audit TI",
      "level": 0,
      "note": ""
    },
    {
      "id": "b_tek1",
      "exam": "SKB",
      "cat": "Pilar 3 · Data, Sistem Informasi & Infrastruktur",
      "title": "Basis Data: ERD, Normalisasi (1NF–BCNF), SQL, ACID & Data Warehouse",
      "level": 1,
      "note": "Nilai A di transkrip"
    },
    {
      "id": "b_tek2",
      "exam": "SKB",
      "cat": "Pilar 3 · Data, Sistem Informasi & Infrastruktur",
      "title": "RPL & Sistem Informasi: SDLC, Agile, UML, Black-box/White-box Testing",
      "level": 1,
      "note": "Pengalaman PTPN I"
    },
    {
      "id": "b_tek3",
      "exam": "SKB",
      "cat": "Pilar 3 · Data, Sistem Informasi & Infrastruktur",
      "title": "Jaringan Komputer: OSI 7 Layer, TCP/IP, Subnetting CIDR, Routing/Switching",
      "level": 1,
      "note": "Cisco + Nilai A"
    },
    {
      "id": "b_tek4",
      "exam": "SKB",
      "cat": "Pilar 3 · Data, Sistem Informasi & Infrastruktur",
      "title": "Infrastruktur, Cloud (IaaS/PaaS/SaaS), Virtualisasi, Firewall & Enkripsi",
      "level": 1,
      "note": "Alibaba Cloud"
    },
    {
      "id": "b_tek5",
      "exam": "SKB",
      "cat": "Pilar 3 · Data, Sistem Informasi & Infrastruktur",
      "title": "Sistem Informasi Geografis (SIG) & Multimedia Dasar",
      "level": 0,
      "note": ""
    }
  ]
};

export function buildDefaultState() {
  return JSON.parse(JSON.stringify(DEFAULT_TEMPLATE));
}
