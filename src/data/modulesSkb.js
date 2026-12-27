/* ==========================================================================
   Study Modules SKB Prakom (Modul 06 – 10) — Kemenkum 100% CAT (Bobot 60%)
   ========================================================================== */

export const MODULES_SKB = [
  {
    id: "mod06",
    code: "MOD 06",
    number: 6,
    subtest: "SKB",
    category: "SKB · Regulasi Wajib 1",
    title: "PermenPAN-RB No. 32/2020: Jabatan Fungsional Pranata Komputer Ahli Pertama",
    estMinutes: 25,
    regBasis: "PermenPAN-RB No. 32 Tahun 2020 · Instansi Pembina: BPS",
    summary: "Menguasai struktur jenjang, 3 unsur kegiatan, dan daftar rincian butir kegiatan resmi khusus Pranata Komputer Ahli Pertama (Gol. III/a–III/b) yang kerap membedakan skor tertinggi di SKB.",
    sections: [
      {
        heading: "1. Struktur Jabatan & 3 Unsur Utama Prakom",
        intro: "PermenPAN-RB 32/2020 mengatur kategori Keterampilan (Terampil, Mahir, Penyelia) dan kategori Keahlian (Ahli Pertama, Ahli Muda, Ahli Madya, Ahli Utama). Instansi Pembina JF Pranata Komputer adalah Badan Pusat Statistik (BPS).",
        table: {
          headers: ["Unsur Utama", "Sub-Unsur Resmi", "Fokus Jenjang Ahli Pertama (Gol. III/a–III/b)"],
          rows: [
            ["1. Tata Kelola & Tata Laksana TI", "IT Enterprise, Manajemen Layanan TI, Pengelolaan Data, Audit TI, Manajemen Risiko TI", "Eksekusi pengelolaan katalog & permintaan layanan TI, implementasi data model/BI/integrasi/ingestion, instalasi DBMS, backup/recovery, retensi data, pemetaan kerahasiaan, pengumpulan data audit TI."],
            ["2. Infrastruktur TI", "Sistem Jaringan Komputer, Manajemen Infrastruktur TI", "Analisis kebutuhan & kondisi jaringan LAN, penerapan rancangan logis/fisik jaringan, uji coba jaringan, monitoring kinerja, troubleshooting jaringan & pemeliharaan kapasitas infrastruktur/server."],
            ["3. Sistem Informasi & Multimedia", "Sistem Informasi, Pengolahan Data, Area TI Khusus/Multimedia", "Analisis sistem informasi, pemodelan proses, penyusunan algoritma & rule validasi aplikasi, skenario & evaluasi uji coba sistem informasi, monitoring kinerja aplikasi."]
          ]
        },
        trap: "Jebakan SKB: Studi kelayakan tingkat enterprise atau arsitektur strategis skala nasional adalah ranah Ahli Muda/Madya/Utama; Ahli Pertama berfokus pada analisis teknis, implementasi, konfigurasi, pengujian, pemantauan, dan pengumpulan data audit."
      },
      {
        heading: "2. Daftar Butir Kegiatan Kunci Ahli Pertama (Paling Sering Ditanyakan)",
        intro: "Gunakan Mode Uji Hafalan untuk memetakan jenis kegiatan ke sub-unsurnya.",
        table: {
          headers: ["Sub-Unsur", "Butir Kegiatan Spesifik Ahli Pertama (PermenPAN-RB 32/2020)"],
          rows: [
            ["Manajemen Layanan TI", "Mengelola katalog layanan TI; mengelola permintaan dan layanan TI."],
            ["Pengelolaan Data", "Menyusun taksonomi data & arsitektur data; implementasi data model & business intelligence; ingestion & integrasi data; instalasi/konfigurasi DBMS; backup/recovery; peningkatan kinerja DB; rencana retensi data; pengelolaan hak akses & pemetaan tingkat kerahasiaan data."],
            ["Audit TI", "Melakukan pengumpulan data audit teknologi informasi menggunakan metode tertentu."],
            ["Sistem Jaringan Komputer", "Analisis kebutuhan & kondisi jaringan; menerapkan rancangan logis/fisik jaringan; menyusun rancangan uji coba; monitoring kinerja & deteksi/penanganan masalah jaringan."],
            ["Sistem Informasi", "Analisis sistem informasi; pemodelan proses; menyusun algoritma & rule validasi program; menyusun & memeriksa hasil skenario uji coba sistem; monitoring kinerja aplikasi."]
          ]
        }
      }
    ],
    workedExample: {
      prompt: "Manakah butir kegiatan berikut yang merupakan kewenangan Pranata Komputer Ahli Pertama pada sub-unsur Audit TI menurut PermenPAN-RB No. 32 Tahun 2020?\n(A) Menetapkan kebijakan tata kelola audit TI nasional\n(B) Melakukan pengumpulan data audit TI menggunakan metode tertentu",
      answer: "Opsi (B).",
      analysis: "Pada sub-unsur Audit TI, Pranata Komputer Ahli Pertama bertugas mengumpulkan data audit TI dengan metode tertentu, sedangkan perumusan/evaluasi strategis kebijakan berada di jenjang lebih tinggi."
    },
    miniQuiz: [
      {
        q: "Instansi Pembina resmi bagi Jabatan Fungsional Pranata Komputer berdasarkan PermenPAN-RB No. 32 Tahun 2020 adalah...",
        opts: ["Kementerian Komdigi", "Badan Pusat Statistik (BPS)", "BSSN", "Kementerian PANRB"],
        ans: 1,
        exp: "BPS (Badan Pusat Statistik) adalah Instansi Pembina Jabatan Fungsional Pranata Komputer."
      },
      {
        q: "Berapa jumlah Unsur Utama kegiatan Jabatan Fungsional Pranata Komputer pada PermenPAN-RB No. 32 Tahun 2020?",
        opts: ["2 unsur", "3 unsur", "4 unsur", "6 unsur"],
        ans: 1,
        exp: "3 Unsur Utama: (1) Tata Kelola & Tata Laksana TI, (2) Infrastruktur TI, dan (3) Sistem Informasi & Multimedia."
      },
      {
        q: "Kegiatan 'mengelola katalog layanan TI' dan 'mengelola permintaan dan layanan TI' oleh Ahli Pertama termasuk dalam sub-unsur...",
        opts: ["Sistem Jaringan Komputer", "Manajemen Layanan TI", "Multimedia", "IT Enterprise"],
        ans: 1,
        exp: "Keduanya merupakan butir kegiatan inti Ahli Pertama pada sub-unsur Manajemen Layanan TI (ITSM)."
      }
    ],
    actionLinks: { simulatorPresetId: "full_skb", researchSubtest: "SKB" },
    sources: [
      { label: "JDIH BPK — PermenPAN-RB No. 32 Tahun 2020", url: "https://peraturan.bpk.go.id/Search?keywords=Permenpan+32+2020+Pranata+Komputer" }
    ]
  },
  {
    id: "mod07",
    code: "MOD 07",
    number: 7,
    subtest: "SKB",
    category: "SKB · Regulasi Wajib 2",
    title: "SPBE (Perpres 95/2018), Satu Data Indonesia (39/2019) & UU PDP (27/2022)",
    estMinutes: 25,
    regBasis: "Perpres 95/2018 · Perpres 39/2019 · UU No. 27 Tahun 2022",
    summary: "Tiga regulasi digital pemerintahan paling sering keluar di SKB Prakom Kemenkum: 6 Domain Arsitektur SPBE, Audit TIK BRIN/BSSN, 4 Prinsip & 3 Peran SDI, serta pasal kunci & sanksi UU PDP.",
    sections: [
      {
        heading: "1. Perpres No. 95 Tahun 2018 tentang SPBE",
        intro: "Sistem Pemerintahan Berbasis Elektronik mengatur tata kelola pemerintahan digital terpadu agar tidak terjadi duplikasi aplikasi dan pusat data.",
        table: {
          headers: ["Komponen SPBE", "Ketentuan Resmi & Instansi Pengampu"],
          rows: [
            ["6 Domain Arsitektur SPBE", "(1) Proses Bisnis [PANRB], (2) Layanan SPBE [PANRB], (3) Data & Informasi [Bappenas], (4) Infrastruktur SPBE, (5) Aplikasi SPBE, (6) Keamanan SPBE."],
            ["Aplikasi Umum vs Khusus", "Aplikasi Umum: dipakai bagi pakai lintas instansi (e-planning, e-budgeting, kepegawaian, kearsipan). Aplikasi Khusus: spesifik tupoksi instansi tertentu (wajib seizin/pertimbangan menteri terkait)."],
            ["Audit TIK SPBE (Min. 1× / 2 Tahun)", "Audit Infrastruktur & Aplikasi SPBE: standar & pelaksanaan oleh BRIN (atau lembaga terakreditasi). Audit Keamanan SPBE: standar & pembinaan oleh BSSN."],
            ["Pusat Data Nasional (PDN)", "Instansi pusat & pemda menggunakan Pusat Data Nasional secara bagi pakai untuk efisiensi dan integrasi keamanan."]
          ]
        }
      },
      {
        heading: "2. Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia (SDI)",
        intro: "Mewujudkan data pemerintah yang akurat, mutakhir, terpadu, dapat dipertanggungjawabkan, dan mudah dibagipakaikan.",
        table: {
          headers: ["Pilar / Peran SDI", "Penjelasan Kunci"],
          rows: [
            ["4 Prinsip SDI", "(1) Standar Data, (2) Metadata, (3) Interoperabilitas Data, (4) Kode Referensi dan/atau Data Induk."],
            ["Pembina Data", "Instansi Pusat yang menetapkan standar data, struktur metadata & pembinaan (contoh: BPS untuk statistik, BIG untuk geospasial, Kemenkeu untuk keuangan negara)."],
            ["Walidata", "Unit pengelola data di instansi yang mengumpulkan, MEMERIKSA kesesuaian prinsip SDI, mengelola, dan menyebarluaskan data melalui Portal SDI."],
            ["Produsen Data", "Unit kerja yang MENGHASILKAN data sesuai kewenangan tugasnya lalu menyampaikan data beserta metadata ke Walidata."]
          ]
        },
        trap: "Jebakan Klasik SDI: Yang MENGHASILKAN data = Produsen Data; yang MEMERIKSA & MENYEBARLUASKAN = Walidata; yang MENETAPKAN STANDAR = Pembina Data."
      },
      {
        heading: "3. UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)",
        intro: "Sangat relevan untuk formasi Kementerian Hukum. Hafalkan klasifikasi Pasal 4, batas 3×24 jam, dan skala sanksinya!",
        table: {
          headers: ["Pasal / Aturan UU PDP", "Ketentuan Wajib Hafal"],
          rows: [
            ["Data Pribadi Umum (Pasal 4(3))", "Nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan, dan data yang dikombinasikan untuk mengidentifikasi seseorang (no. HP, IP address)."],
            ["Data Pribadi Spesifik (Pasal 4(2))", "Kesehatan, biometrik, genetika, catatan kejahatan, data anak, data keuangan pribadi, dan data lain sesuai aturan (perlindungan lebih ketat)."],
            ["Batas Waktu 3 × 24 Jam", "Wajib notifikasi tertulis kebocoran data kepada subjek data & lembaga PDP paling lambat 3×24 jam (juga batas pemenuhan perbaikan/penghentian pemrosesan)."],
            ["Sanksi Administratif (Pasal 57)", "Peringatan tertulis, penghentian sementara, penghapusan/pemusnahan, dan DENDA ADMINISTRATIF maks. 2% dari pendapatan tahunan."],
            ["Sanksi Pidana (Pasal 67 & 68)", "Pasal 67: peroleh/gunakan melawan hukum (maks. 5 thn / Rp5M), ungkap melawan hukum (maks. 4 thn / Rp4M). Pasal 68: pemalsuan data pribadi (maks. 6 thn / Rp6M). Korporasi: denda hingga 10× lipat!"]
          ]
        }
      }
    ],
    workedExample: {
      prompt: "Sebuah portal layanan hukum mengalami insiden kebocoran data biometrik pemohon. Berdasarkan UU No. 27/2022, klasifikasi data tersebut dan batas waktu maksimal notifikasi tertulis adalah...",
      answer: "Data Pribadi Spesifik (Pasal 4 ayat 2), wajib notifikasi tertulis maksimal 3 × 24 jam kepada Subjek Data dan lembaga PDP.",
      analysis: "Biometrik termasuk 6 kategori Data Spesifik yang sensitif. Kegagalan pelindungan data memicu kewajiban notifikasi 3×24 jam."
    },
    miniQuiz: [
      {
        q: "Dalam Perpres No. 95/2018 (SPBE), lembaga teknis yang membina dan menetapkan standar Audit Keamanan SPBE adalah...",
        opts: ["BPS", "BRIN", "BSSN", "Komdigi"],
        ans: 2,
        exp: "BSSN menangani Audit Keamanan SPBE, sedangkan BRIN menangani Audit Infrastruktur & Aplikasi SPBE."
      },
      {
        q: "Unit pada instansi yang bertugas memeriksa kesesuaian data terhadap 4 prinsip SDI lalu menyebarluaskannya lewat Portal SDI disebut...",
        opts: ["Produsen Data", "Walidata", "Pembina Data", "Dewan Pengarah"],
        ans: 1,
        exp: "Walidata mengumpulkan, memeriksa kesesuaian prinsip SDI, mengelola, dan menyebarluaskan data."
      },
      {
        q: "Ancaman pidana maksimal bagi pelaku yang dengan sengaja memalsukan Data Pribadi orang lain (Pasal 68 UU PDP) adalah...",
        opts: ["4 tahun / Rp4 miliar", "5 tahun / Rp5 miliar", "6 tahun / Rp6 miliar", "Denda administratif 2%"],
        ans: 2,
        exp: "Pasal 68 UU 27/2022 mengancam tindak pidana pemalsuan data pribadi dengan penjara maks. 6 tahun dan/atau denda maks. Rp6 miliar."
      }
    ],
    actionLinks: { simulatorPresetId: "full_skb", researchSubtest: "SKB" },
    sources: [
      { label: "JDIH BPK — Perpres No. 95 Tahun 2018 (SPBE)", url: "https://peraturan.bpk.go.id/Details/96913/perpres-no-95-tahun-2018" },
      { label: "JDIH BPK — Perpres No. 39 Tahun 2019 (SDI)", url: "https://peraturan.bpk.go.id/Details/108813/perpres-no-39-tahun-2019" },
      { label: "JDIH BPK — UU No. 27 Tahun 2022 (UU PDP)", url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022" }
    ]
  },
  {
    id: "mod08",
    code: "MOD 08",
    number: 8,
    subtest: "SKB",
    category: "SKB · Tata Kelola & ITSM",
    title: "IT Enterprise, Tata Kelola & Risiko: TOGAF, COBIT, ITIL, ISO 27001 & DRP",
    estMinutes: 25,
    regBasis: "Kisi-Kisi SKB Prakom (Rumpun IT Enterprise, ITSM & Manajemen Risiko TI)",
    summary: "Menguasai kerangka kerja internasional yang paling sering dijadikan studi kasus SKB Pranata Komputer Ahli Pertama.",
    sections: [
      {
        heading: "1. COBIT 5 / 2019 vs TOGAF ADM",
        intro: "COBIT berfokus pada tata kelola & manajemen TI; TOGAF berfokus pada perancangan Arsitektur Enterprise.",
        table: {
          headers: ["Framework", "Domain / Fase Kunci", "Fungsi Utama"],
          rows: [
            ["COBIT Governance (1 Domain)", "EDM (Evaluate, Direct, Monitor)", "Tata kelola di level pimpinan/dewan untuk mengevaluasi arah & memantau capaian TI."],
            ["COBIT Management (4 Domain)", "APO (Align, Plan, Organize) · BAI (Build, Acquire, Implement) · DSS (Deliver, Service, Support) · MEA (Monitor, Evaluate, Assess)", "Eksekusi perencanaan, pembangunan, operasional harian layanan, dan evaluasi kepatuhan TI."],
            ["TOGAF ADM (Fase A–H)", "A: Architecture Vision · B: Business · C: Information Systems (Data & App) · D: Technology · E: Opportunities & Solutions · F: Migration Planning · G: Implementation Governance · H: Architecture Change Management", "Siklus terstruktur membangun arsitektur enterprise (selaras dengan Arsitektur SPBE) dengan Requirements Management di pusatnya."]
          ]
        }
      },
      {
        heading: "2. ITIL / ITSM (Manajemen Layanan TI)",
        intro: "Pahami perbedaan Incident, Problem, Change, dan jenis perjanjian layanan.",
        table: {
          headers: ["Istilah ITIL / ITSM", "Definisi Tepat & Pembeda"],
          rows: [
            ["Service Desk", "Single Point of Contact (SPOC) antara pengguna dan penyedia layanan TI."],
            ["Incident Management", "Fokus MEMULIHKAN layanan normal SECEPAT MUNGKIN (meski lewat workaround) agar bisnis tetap jalan."],
            ["Problem Management", "Fokus mencari AKAR PENYEBAB (Root Cause Analysis) dari satu atau beberapa insiden berulang & mencegah terulang."],
            ["Change Management", "Mengendalikan perubahan sistem/infrastruktur secara terukur (RFC, CAB) untuk meminimalkan risiko gangguan."],
            ["SLA vs OLA vs UC", "SLA = kesepakatan penyedia TI dengan PELANGGAN; OLA = antar-tim INTERNAL TI; UC (Underpinning Contract) = dengan VENDOR eksternal."]
          ]
        }
      },
      {
        heading: "3. Manajemen Risiko TI, ISO/IEC 27001, BCP/DRP & Audit TI",
        intro: "Fokus pada prinsip keamanan informasi (CIA Triad) dan metrik pemulihan bencana.",
        table: {
          headers: ["Konsep", "Makna Kunci"],
          rows: [
            ["CIA Triad & ISO 27001", "Confidentiality (kerahasiaan), Integrity (keutuhan data tidak diubah tanpa izin), Availability (ketersediaan layanan). ISO/IEC 27001 = standar Sistem Manajemen Keamanan Informasi (SMKI) berbasis PDCA."],
            ["RTO vs RPO (DRP)", "RTO (Recovery Time Objective) = batas waktu maksimal sistem boleh mati. RPO (Recovery Point Objective) = batas maksimal kehilangan data (menentukan jadwal backup)."],
            ["BCP vs DRP", "BCP (Business Continuity Plan) = rencana keberlangsungan seluruh proses bisnis saat krisis. DRP (Disaster Recovery Plan) = bagian teknis TI untuk memulihkan server/data/jaringan."],
            ["Cold / Warm / Hot Site", "Cold Site = ruang & listrik saja (murah, RTO lama); Warm Site = perangkat ada tapi data belum realtime; Hot Site = replika aktif realtime (mahal, RTO nyaris nol)."]
          ]
        }
      }
    ],
    workedExample: {
      prompt: "Layanan aplikasi Kanwil mendadak lambat setiap pukul 09.00 tiga hari berturut-turut. Tim TI melakukan restart server agar layanan pulih dalam 5 menit, lalu menugaskan engineer menelusuri memory leak pada kode. Kedua proses tersebut menurut ITIL berturut-turut adalah...",
      answer: "Incident Management (restart cepat untuk pulihkan layanan) dan Problem Management (investigasi akar penyebab memory leak).",
      analysis: "Incident = pulihkan cepat; Problem = cari akar masalah permanen."
    },
    miniQuiz: [
      {
        q: "Dalam COBIT 5/2019, domain yang khusus menjalankan fungsi Tata Kelola (Governance) adalah...",
        opts: ["APO", "BAI", "DSS", "EDM"],
        ans: 3,
        exp: "EDM (Evaluate, Direct, Monitor) adalah domain Governance; sementara APO, BAI, DSS, dan MEA adalah domain Management."
      },
      {
        q: "Perjanjian tingkat layanan yang disepakati antara tim TI internal dengan vendor ISP eksternal disebut...",
        opts: ["SLA", "OLA", "UC (Underpinning Contract)", "RTO"],
        ans: 2,
        exp: "SLA dengan pelanggan, OLA antar tim internal TI, dan UC (Underpinning Contract) dengan pihak ketiga/vendor eksternal."
      },
      {
        q: "Jika instansi menetapkan data transaksi tidak boleh hilang lebih dari 15 menit saat server rusak, maka metrik 15 menit tersebut adalah...",
        opts: ["RTO", "RPO", "MTBF", "SLA"],
        ans: 1,
        exp: "RPO (Recovery Point Objective) menentukan batas toleransi kehilangan data (jarak waktu titik backup terakhir)."
      }
    ],
    actionLinks: { simulatorPresetId: "full_skb", researchSubtest: "SKB" },
    sources: [
      { label: "Cari Materi SKB Prakom — Basz Channels YouTube", url: "https://www.youtube.com/results?search_query=Basz+Channels+COBIT+ITIL+TOGAF+Pranata+Komputer" }
    ]
  },
  {
    id: "mod09",
    code: "MOD 09",
    number: 9,
    subtest: "SKB",
    category: "SKB · Pengelolaan Data & RPL",
    title: "Basis Data (SQL, Normalisasi, ACID, DW) & RPL (SDLC, UML, Testing, SIG)",
    estMinutes: 25,
    regBasis: "Kisi-Kisi SKB Prakom (Pengelolaan Data & Sistem Informasi/Multimedia)",
    summary: "Area keunggulan praktisi programmer: memoles ulang teori formal Normalisasi, SQL, ACID, Data Warehouse/ETL, UML, pengujian perangkat lunak, serta dasar SIG & Multimedia.",
    sections: [
      {
        heading: "1. Basis Data: SQL, Normalisasi (1NF–BCNF) & ACID",
        intro: "Bedakan perintah SQL berdasarkan kategorinya serta syarat tiap tahap normalisasi.",
        table: {
          headers: ["Topik Basis Data", "Ringkasan Aturan Kunci"],
          rows: [
            ["Kategori SQL", "DDL (struktur: CREATE, ALTER, DROP, TRUNCATE) · DML (data: SELECT, INSERT, UPDATE, DELETE) · DCL (hak akses: GRANT, REVOKE) · TCL (transaksi: COMMIT, ROLLBACK, SAVEPOINT)."],
            ["WHERE vs HAVING", "WHERE menyaring baris SEBELUM GROUP BY; HAVING menyaring hasil fungsi agregat (COUNT, SUM, AVG) SETELAH GROUP BY."],
            ["Normalisasi 1NF–3NF", "1NF: tiap sel atomik (tidak ada nilai ganda/repeating group). 2NF: sudah 1NF + bebas ketergantungan parsial (pada composite key). 3NF: sudah 2NF + bebas ketergantungan transitif (kolom non-key bergantung non-key)."],
            ["Properti ACID", "Atomicity (all-or-nothing), Consistency (aturan integritas terjaga), Isolation (transaksi paralel tak saling ganggu), Durability (hasil COMMIT permanen meski mati listrik)."],
            ["OLTP vs Data Warehouse (OLAP)", "OLTP = transaksi harian (ternormalisasi tinggi, INSERT/UPDATE cepat). Data Warehouse = analitik historis (Subject-oriented, Integrated, Time-variant, Non-volatile; skema Star/Snowflake; proses ETL: Extract–Transform–Load)."]
          ]
        }
      },
      {
        heading: "2. RPL: SDLC, Agile/Scrum, UML & Pengujian Perangkat Lunak",
        intro: "Perhatikan perbedaan diagram UML struktural vs behavioral serta jenis pengujian.",
        table: {
          headers: ["Konsep RPL", "Penjelasan & Contoh"],
          rows: [
            ["Waterfall vs Agile/Scrum", "Waterfall: sekuensial ketat, cocok jika kebutuhan stabil & baku. Agile/Scrum: iteratif per Sprint (1–4 minggu) dengan peran Product Owner, Scrum Master, Dev Team; cocok untuk kebutuhan dinamis."],
            ["UML Structural vs Behavioral", "Structural (statis): Class Diagram, Component, Deployment. Behavioral (dinamis): Use Case (interaksi aktor-sistem), Activity (alur proses), Sequence (urutan pesan antar objek berdasarkan waktu)."],
            ["Black-Box vs White-Box Testing", "Black-Box: uji input/output fungsional tanpa melihat kode (Equivalence Partitioning, Boundary Value Analysis). White-Box: uji jalur internal kode (Statement/Branch/Path coverage, Cyclomatic Complexity)."],
            ["SIG & Multimedia", "SIG: data Spasial (Vektor: titik/garis/poligon vs Raster: piksel/grid) + data Atribut (tabel). Multimedia: kompresi Lossless (PNG, FLAC, ZIP — tanpa hilang data) vs Lossy (JPEG, MP3, MP4 — ukuran kecil, sebagian detail dibuang)."]
          ]
        }
      }
    ],
    workedExample: {
      prompt: "Sebuah tabel Pegawai(NIP, Nama, KodeUnit, NamaUnit) memiliki Primary Key tunggal NIP. Kolom NamaUnit bergantung pada KodeUnit, bukan langsung pada NIP. Tabel tersebut melanggar normalisasi tahap...",
      answer: "Melanggar 3NF (terdapat ketergantungan transitif: NIP → KodeUnit → NamaUnit).",
      analysis: "Karena PK tunggal (NIP), tidak ada ketergantungan parsial (sudah 2NF). Ketergantungan non-key ke non-key (KodeUnit → NamaUnit) adalah definisi tepat ketergantungan transitif yang harus dipecah agar memenuhi 3NF."
    },
    miniQuiz: [
      {
        q: "Perintah SQL untuk menghapus seluruh baris tabel dengan cepat sekaligus mereset struktur penyimpanan (termasuk kategori DDL) adalah...",
        opts: ["DELETE", "TRUNCATE", "REVOKE", "ROLLBACK"],
        ans: 1,
        exp: "TRUNCATE termasuk DDL (tidak bisa di-rollback biasa pada banyak DBMS dan langsung membebaskan halaman data), sedangkan DELETE adalah DML."
      },
      {
        q: "Diagram UML yang paling tepat untuk memodelkan urutan pengiriman pesan antar objek (Client → API → Database) berdasarkan garis waktu (lifeline) adalah...",
        opts: ["Class Diagram", "Use Case Diagram", "Sequence Diagram", "Deployment Diagram"],
        ans: 2,
        exp: "Sequence Diagram memodelkan interaksi dan urutan pesan antar objek secara kronologis sepanjang lifeline."
      },
      {
        q: "Teknik pengujian Boundary Value Analysis (menguji nilai batas minimum/maksimum input tanpa membaca kode program) termasuk dalam...",
        opts: ["White-Box Testing", "Black-Box Testing", "Unit Code Coverage", "Static Code Analysis"],
        ans: 1,
        exp: "Boundary Value Analysis dan Equivalence Partitioning adalah teknik klasik Black-Box Testing."
      }
    ],
    actionLinks: { simulatorPresetId: "full_skb", researchSubtest: "SKB" },
    sources: [
      { label: "Cari Latihan SKB Database & RPL — Tri Fun Trik", url: "https://www.youtube.com/results?search_query=Tri+Fun+Trik+SKB+Pranata+Komputer+database+UML" }
    ]
  },
  {
    id: "mod10",
    code: "MOD 10",
    number: 10,
    subtest: "SKB",
    category: "SKB · Infrastruktur & Keamanan",
    title: "Jaringan (OSI, Subnetting CIDR, Port), Cloud, Virtualisasi & Keamanan Siber",
    estMinutes: 25,
    regBasis: "Kisi-Kisi SKB Prakom (Infrastruktur TI & Keamanan Jaringan)",
    summary: "Menyelesaikan soal hitungan Subnetting CIDR dalam ≤ 20 detik, hafal OSI 7 Layer & port standar, serta menguasai Cloud (IaaS/PaaS/SaaS), Container, dan serangan web (OWASP).",
    sections: [
      {
        heading: "1. Tabel Hafalan Kilat Subnetting CIDR IPv4 (/24 – /30)",
        intro: "Rumus jumlah host usable = 2^(32 − prefix) − 2 (dikurangi Network ID & Broadcast ID). Block size = 256 − oktet subnet mask.",
        table: {
          headers: ["Prefix CIDR", "Subnet Mask (Oktet 4)", "Block Size · Host Usable"],
          rows: [
            ["/24", "255.255.255.0", "256 · 254 host"],
            ["/25", "255.255.255.128", "128 · 126 host"],
            ["/26", "255.255.255.192", "64 · 62 host"],
            ["/27", "255.255.255.224", "32 · 30 host"],
            ["/28", "255.255.255.240", "16 · 14 host"],
            ["/29", "255.255.255.248", "8 · 6 host"],
            ["/30", "255.255.255.252", "4 · 2 host (point-to-point router)"]
          ]
        }
      },
      {
        heading: "2. OSI 7 Layer, Perangkat & Port Standar TCP/IP",
        intro: "Ingat urutan dari bawah ke atas (Layer 1 → 7): Physical – Data Link – Network – Transport – Session – Presentation – Application.",
        table: {
          headers: ["Layer OSI", "PDU & Perangkat", "Protokol / Port Penting"],
          rows: [
            ["7. Application · 6. Presentation · 5. Session", "Data · Gateway / Proxy / WAF", "HTTP (80), HTTPS (443), SSH (22), FTP (20/21), SMTP (25), DNS (53), POP3 (110), IMAP (143), MySQL (3306), PostgreSQL (5432)."],
            ["4. Transport", "Segment (TCP) / Datagram (UDP)", "TCP (connection-oriented, 3-way handshake, andal) vs UDP (connectionless, cepat: streaming/DNS/VoIP)."],
            ["3. Network", "Packet · Router / Layer-3 Switch", "IPv4/IPv6, ICMP (ping), Routing (OSPF, BGP, RIP)."],
            ["2. Data Link", "Frame · Switch / Bridge / NIC", "MAC Address, Ethernet, VLAN (802.1Q), ARP."],
            ["1. Physical", "Bit · Hub / Repeater / Kabel UTP & Fiber", "Transmisi sinyal listrik/cahaya/gelombang radio."]
          ]
        }
      },
      {
        heading: "3. Cloud Computing, Virtualisasi & Keamanan Siber",
        intro: "Tiga topik modern yang hampir pasti keluar pada SKB Pranata Komputer 2026:",
        table: {
          headers: ["Konsep", "Perbedaan & Mitigasi Kunci"],
          rows: [
            ["IaaS vs PaaS vs SaaS", "IaaS: sewa VM/storage/jaringan (AWS EC2, GCP Compute) — user kelola OS & app. PaaS: platform runtime siap deploy kode (App Engine, Heroku). SaaS: aplikasi siap pakai end-user (Google Workspace, Gmail)."],
            ["VM vs Container (Docker)", "VM menjalankan Guest OS penuh di atas Hypervisor (isolasi kuat, boot lebih berat). Container berbagi Kernel Host OS (ringan, startup hitungan detik, portabel)."],
            ["Enkripsi Simetris vs Asimetris", "Simetris (AES, DES): 1 kunci sama, cepat untuk data besar. Asimetris (RSA, ECC): sepasang kunci Publik & Privat, dipakai tukar kunci & tanda tangan digital. Hashing (SHA-256, bcrypt): satu arah untuk verifikasi integritas & password."],
            ["Serangan Web (OWASP)", "SQL Injection → mitigasi: Prepared Statements / Parameterized Query. XSS (Cross-Site Scripting) → mitigasi: output encoding & CSP. CSRF → mitigasi: Anti-CSRF Token & SameSite Cookie. DDoS → mitigasi: Rate limiting, CDN/WAF."]
          ]
        }
      }
    ],
    workedExample: {
      prompt: "Kantor Wilayah Kemenkum membutuhkan satu subnet untuk 25 komputer staf dengan pemborosan IP seminimal mungkin. Prefix CIDR dan Subnet Mask paling efisien adalah...",
      answer: "/27 (255.255.255.224) yang menyediakan 30 host usable.",
      analysis: "/28 hanya muat 14 host (kurang); /27 muat 2^(32−27) − 2 = 32 − 2 = 30 host usable (pas & paling hemat untuk 25 komputer)."
    },
    miniQuiz: [
      {
        q: "Alamat IP 192.168.10.70/26 berada pada Network ID dan Broadcast ID...",
        opts: [
          "Network .0 — Broadcast .63",
          "Network .64 — Broadcast .127",
          "Network .64 — Broadcast .95",
          "Network .32 — Broadcast .95"
        ],
        ans: 1,
        exp: "/26 punya block size 64 (0, 64, 128, 192). Angka 70 berada di rentang 64–127 → Network .64, Broadcast .127."
      },
      {
        q: "Perangkat Switch Layer-2 meneruskan frame berdasarkan MAC Address beroperasi pada OSI Layer ke-...",
        opts: ["Layer 1 (Physical)", "Layer 2 (Data Link)", "Layer 3 (Network)", "Layer 4 (Transport)"],
        ans: 1,
        exp: "Switch standar bekerja pada Layer 2 (Data Link) menggunakan MAC Address table."
      },
      {
        q: "Cara paling efektif di sisi kode backend untuk mencegah serangan SQL Injection adalah...",
        opts: ["Mengubah port database", "Menggunakan Parameterized Query / Prepared Statements", "Menonaktifkan HTTPS", "Menggunakan kompresi JPEG"],
        ans: 1,
        exp: "Parameterized Query / Prepared Statements memisahkan struktur perintah SQL dari input data pengguna sehingga input tidak dieksekusi sebagai kode SQL."
      }
    ],
    actionLinks: { simulatorPresetId: "full_skb", researchSubtest: "SKB" },
    sources: [
      { label: "OWASP Top 10 Security Risks", url: "https://owasp.org/www-project-top-ten/" },
      { label: "JDIH BPK — Perpres SPBE & Infrastruktur Nasional", url: "https://peraturan.bpk.go.id/Details/96913/perpres-no-95-tahun-2018" }
    ]
  }
];
