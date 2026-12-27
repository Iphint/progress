/* ==========================================================================
   Study Modules SKD (Modul 01 – 05) — Referensi Resmi KepmenPAN-RB 674/2026
   ========================================================================== */

export const MODULES_SKD = [
  {
    id: "mod01",
    code: "MOD 01",
    number: 1,
    subtest: "TWK",
    category: "SKD · TWK Penalaran Kasus",
    title: "Nasionalisme, Integritas & Bela Negara (HOTS 2026)",
    estMinutes: 20,
    regBasis: "KepmenPAN-RB No. 674/2026 · UU 23/2019 (PSDN) · UU Tipikor (Pasal 12B)",
    summary: "Membedakan secara tajam tiga pilar utama soal cerita TWK yang paling sering tertukar: Nasionalisme, Integritas ASN, dan Bela Negara modern termasuk ancaman non-militer/siber.",
    sections: [
      {
        heading: "1. Matriks Pembeda Tajam 3 Pilar TWK",
        intro: "Pada SKD 2026, soal TWK berbentuk skenario singkat di lingkungan kerja atau masyarakat. Fokuskan analisis pada motif utama tindakan di kalimat terakhir soal.",
        table: {
          headers: ["Aspek TWK", "Inti Nilai & Kata Kunci", "Contoh Implementasi ASN Prakom"],
          rows: [
            ["Nasionalisme", "Cinta tanah air, persatuan di atas ego golongan/daerah, bangga produk dalam negeri (TKDN), menjaga kedaulatan budaya & Bahasa Indonesia (UU 24/2009), bukan chauvinisme.", "Mengutamakan perangkat/perangkat lunak lokal bersertifikat TKDN yang memenuhi spesifikasi proyek pengadaan TI."],
            ["Integritas", "Kejujuran, konsistensi ucapan & perbuatan, anti-korupsi, menolak suap/gratifikasi, deklarasi konflik kepentingan, patuh aturan tanpa diawasi, berani melapor (whistleblowing).", "Menolak bingkisan vendor pengadaan server, atau melaporkan gratifikasi tak terelakkan ke UPG/KPK maks. 30 hari kerja (Pasal 12B UU Tipikor)."],
            ["Bela Negara", "Pengabdian sesuai profesi, kesadaran berbangsa, kesetiaan pada Pancasila, rela berkorban menghadapi ancaman militer maupun non-militer (hoaks, serangan siber, radikalisme).", "Menjaga keamanan data layanan publik dari serangan siber/ransomware serta melawan disinformasi digital (Pasal 27 ayat 3 & UU 23/2019 PSDN)."]
          ]
        },
        trap: "Jebakan BKN: Bila ASN menolak suap atau hadiah vendor, itu SELALU Integritas — jangan terkecoh memilih Bela Negara atau Nasionalisme!"
      },
      {
        heading: "2. Gratifikasi vs Suap vs Pemerasan (KPK / UU Tipikor)",
        intro: "Materi Integritas hampir selalu memuat kasus pemberian dari mitra/masyarakat kepada ASN.",
        table: {
          headers: ["Konsep", "Ciri Utama", "Aturan Hukum Kunci"],
          rows: [
            ["Gratifikasi", "Pemberian dalam arti luas (uang, barang, rabat, tiket, fasilitas) yang berhubungan dengan jabatan — tidak selalu ada kesepakatan di awal.", "Pasal 12B UU 20/2001: dianggap suap kecuali dilaporkan ke KPK / UPG paling lambat 30 hari kerja sejak diterima."],
            ["Suap (Bribery)", "Ada meeting of minds (kesepakatan timbal balik) antara pemberi dan penerima untuk berbuat/tidak berbuat sesuatu yang bertentangan dengan kewajiban.", "Keduanya (pemberi & penerima) dipidana; wajib ditolak sejak awal tanpa kompromi."],
            ["Pemerasan", "Inisiatif aktif berasal dari pejabat/ASN yang memaksa pihak lain memberi sesuatu dengan menyalahgunakan kekuasaan.", "Pelanggaran berat kode etik dan tindak pidana korupsi (Pasal 12 huruf e UU Tipikor)."]
          ]
        }
      },
      {
        heading: "3. Bela Negara Modern & Sishankamrata",
        intro: "Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) diatur pada Pasal 30 ayat (2) UUD 1945 dan diperjelas oleh UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional (PSDN).",
        bullets: [
          "Komponen Utama pertahanan: TNI (pertahanan) dan Polri (keamanan/ketertiban masyarakat).",
          "Komponen Cadangan (Komcad) & Komponen Pendukung: warga negara, SDM, sarana prasarana yang disiapkan memperkuat komponen utama secara sukarela.",
          "5 Nilai Dasar Bela Negara: (1) Cinta Tanah Air, (2) Sadar Berbangsa & Bernegara, (3) Setia pada Pancasila, (4) Rela Berkorban, (5) Kemampuan Awal Bela Negara.",
          "Wujud paling relevan bagi ASN Pranata Komputer: pengamanan infrastruktur digital negara, kepatuhan keamanan informasi, dan literasi anti-hoaks."
        ]
      }
    ],
    workedExample: {
      prompt: "Seorang Pranata Komputer Kanwil Kemenkum menemukan celah keamanan pada aplikasi layanan paspor/AHU, lalu lembur menambalnya sebelum dieksploitasi peretas. Keesokan harinya seorang vendor lama menawarinya voucer hotel mewah agar proyek pemeliharaan diperpanjang tanpa tender. Ia menambal celah itu tanpa pamrih dan menolak keras voucer tersebut. Tindakan menambal celah keamanan dan menolak voucer berturut-turut mencerminkan...",
      answer: "Bela Negara (pengabdian sesuai profesi menjaga ketahanan siber negara) dan Integritas (menolak suap/gratifikasi & konflik kepentingan).",
      analysis: "Pisahkan dua perilaku berbeda: mengamankan sistem publik dari ancaman siber = Bela Negara sesuai profesi (non-militer); menolak hadiah vendor agar tender objektif = Integritas."
    },
    miniQuiz: [
      {
        q: "Batas waktu maksimal bagi ASN untuk melaporkan penerimaan gratifikasi yang tidak dapat ditolak kepada KPK atau Unit Pengendalian Gratifikasi (UPG) sesuai Pasal 12B UU Tipikor adalah...",
        opts: ["7 hari kalender", "14 hari kerja", "30 hari kerja", "60 hari kalender"],
        ans: 2,
        exp: "Pasal 12C jo. 12B UU 20/2001 menetapkan pelaporan gratifikasi wajib dilakukan paling lambat 30 hari kerja sejak tanggal diterima."
      },
      {
        q: "Sebuah tim pengadaan TI memprioritaskan produk server rakitan dalam negeri yang sudah memenuhi TKDN dan standar teknis dibanding merek impor yang sedikit lebih populer. Sikap ini paling tepat mencerminkan...",
        opts: ["Chauvinisme", "Nasionalisme", "Komponen Cadangan", "Netralitas Politik"],
        ans: 1,
        exp: "Mengutamakan produk dalam negeri yang memenuhi mutu adalah wujud cinta tanah air dan kemandirian ekonomi (Nasionalisme), bukan chauvinisme (fanatisme sempit merendahkan bangsa lain)."
      },
      {
        q: "Dalam Sishankamrata (Pasal 30 ayat 2 UUD 1945), peran rakyat dalam usaha pertahanan dan keamanan negara berkedudukan sebagai...",
        opts: ["Kekuatan utama", "Kekuatan pendukung", "Pengganti TNI", "Otoritas sipil tunggal"],
        ans: 1,
        exp: "TNI dan Polri adalah kekuatan utama, sedangkan rakyat adalah kekuatan pendukung dalam Sishankamrata."
      }
    ],
    actionLinks: { simulatorPresetId: "drill_twk", researchSubtest: "TWK" },
    sources: [
      { label: "JDIH BPK — UU No. 23 Tahun 2019 (PSDN / Bela Negara)", url: "https://peraturan.bpk.go.id/Search?keywords=UU+23+Tahun+2019+PSDN" },
      { label: "JDIH BPK — UU Tipikor (Gratifikasi Pasal 12B)", url: "https://peraturan.bpk.go.id/Search?keywords=UU+20+Tahun+2001+Tipikor" }
    ]
  },
  {
    id: "mod02",
    code: "MOD 02",
    number: 2,
    subtest: "TWK",
    category: "SKD · Pilar Negara & EYD V",
    title: "Empat Konsensus Kebangsaan (UUD 1945) & Bahasa Indonesia EYD Edisi V",
    estMinutes: 25,
    regBasis: "UUD 1945 Amandemen I–IV · Kepka Badan Bahasa No. 0424/I/BS.00.01/2022 (EYD V)",
    summary: "Menguasai kronologi Amandemen UUD 1945, klaster pasal wajib hafal, kewenangan lembaga negara pasca-reformasi, serta pembaruan krusial EYD Edisi V & kata baku KBBI.",
    sections: [
      {
        heading: "1. Kronologi 4 Amandemen UUD 1945 & 5 Kesepakatan Dasar MPR",
        intro: "Amandemen dilakukan dengan sistem adendum (naskah asli dipertahankan, perubahan dilampirkan). Ingat 5 kesepakatan dasar MPR: tidak mengubah Pembukaan, mempertahankan NKRI, mempertegas sistem presidensial, memasukkan penjelasan normatif ke batang tubuh, dan cara adendum.",
        table: {
          headers: ["Amandemen", "Tahun & Sidang MPR", "Fokus Perubahan Utama"],
          rows: [
            ["Amandemen I", "14–21 Okt 1999", "Pembatasan kekuasaan Presiden (Pasal 7: maks. 2 periode @ 5 tahun) & penguatan fungsi legislasi DPR."],
            ["Amandemen II", "7–18 Agu 2000", "Pemerintahan Daerah (otonomi), Wilayah Negara, DPR, HAM lengkap (Pasal 28A–28J), Pertahanan & Simbol Negara (Pasal 36A–36C)."],
            ["Amandemen III", "1–9 Nov 2001", "Kedaulatan di tangan rakyat (Pasal 1(2)), Negara Hukum (Pasal 1(3)), Pilpres langsung, Pemakzulan (Pasal 7A–7B), DPD, BPK, & Mahkamah Konstitusi (MK)."],
            ["Amandemen IV", "1–11 Agu 2002", "Penghapusan DPA, anggaran pendidikan min. 20% (Pasal 31(4)), perekonomian nasional (Pasal 33(4)), aturan perubahan UUD (Pasal 37(5): NKRI final)."]
          ]
        }
      },
      {
        heading: "2. Klaster Pasal Kunci UUD 1945 Paling Sering Keluar",
        intro: "Gunakan Mode Uji Hafalan di kanan atas untuk menguji ingatanmu atas nomor pasal dan wewenang lembaganya.",
        table: {
          headers: ["Pasal UUD 1945", "Isi Inti / Kewenangan"],
          rows: [
            ["Pasal 1 (1), (2), (3)", "(1) Negara Kesatuan berbentuk Republik; (2) Kedaulatan di tangan rakyat menurut UUD; (3) Indonesia negara hukum."],
            ["Pasal 7, 7A, 7B", "Masa jabatan Presiden maks 2×5 tahun; Pemakzulan oleh MPR atas usul DPR setelah putusan hukum dari MK."],
            ["Pasal 24A vs 24C", "MA (24A): kasasi & uji peraturan DI BAWAH UU terhadap UU. MK (24C): uji UU terhadap UUD, sengketa lembaga negara, pembubaran parpol, sengketa pemilu."],
            ["Pasal 27 (1)–(3)", "(1) Persamaan di hukum & pemerintahan; (2) Pekerjaan layak; (3) Hak & kewajiban Bela Negara."],
            ["Pasal 31 (4) & 33 (3)", "31(4): Anggaran pendidikan minimal 20% APBN/APBD. 33(3): Bumi, air, kekayaan alam dikuasai negara untuk kemakmuran rakyat."],
            ["Pasal 37 ayat (5)", "Khusus mengenai bentuk Negara Kesatuan Republik Indonesia (NKRI) TIDAK DAPAT dilakukan perubahan."]
          ]
        },
        trap: "Jebakan Klasik: Menguji Perpres/PP/Perda terhadap UU adalah wewenang MA (Pasal 24A), BUKAN MK! MK hanya menguji UU terhadap UUD 1945."
      },
      {
        heading: "3. Perubahan Wajib Hafal EYD Edisi V (2022) & Kata Baku KBBI",
        intro: "EYD V menggantikan PUEBI (2015) sejak 16 Agustus 2022. Tiga perubahan paling sering diujikan di TWK Bahasa Indonesia:",
        table: {
          headers: ["Kaidah EYD V", "Aturan Resmi & Contoh Benar"],
          rows: [
            ["Monoftong Baru 'eu'", "Dua huruf vokal dilafalkan tunggal [ə]: eurih, seudati, sadeu. Tidak boleh dipenggal (ci-leun-cang)."],
            ["Bentuk Terikat 'maha-'", "Merujuk sifat Tuhan ditulis TERPISAH + huruf awal KAPITAL (baik kata dasar maupun berimbuhan): Tuhan Yang Maha Esa, Maha Kuasa, Maha Pengasih. Non-Tuhan tetap serangkai: mahasiswa, mahaguru."],
            ["Partikel '-pun'", "SERANGKAI pada konjungsi beku: adapun, andaipun, ataupun, bagaimanapun, biarpun, kendatipun, maupun, meskipun, sungguhpun, walaupun. DIPISAH jika berarti 'juga/saja': apa pun, siapa pun, satu kali pun."],
            ["Huruf Kapital Jabatan/Geografi", "Jabatan kapital HANYA jika diikuti nama orang/instansi/tempat (Menteri Hukum, Presiden Prabowo; namun 'dilantik menjadi menteri' huruf kecil). Khas daerah bukan nama diri: batik Cirebon / gula jawa (cek konteks jenis vs asal khas)."],
            ["Kata Baku Favorit KBBI", "aktivitas, analisis, apotek, atlet, cendera mata, detail, efektivitas, jadwal, kategori, kuitansi, legalisasi, merek, nasihat, risiko, silakan, sistem, standardisasi, teoretis, ubah, zaman."]
          ]
        }
      }
    ],
    workedExample: {
      prompt: "Manakah penulisan kalimat berikut yang 100% sesuai EYD Edisi V dan KBBI?\n(A) Apapun kendalanya, analisa sistem di apotik itu harus diselesaikan oleh Bapak menteri.\n(B) Apa pun kendalanya, analisis sistem di apotek itu harus diselesaikan atas izin Tuhan Yang Maha Kuasa.",
      answer: "Opsi (B) 100% baku.",
      analysis: "Pada (B): 'Apa pun' dipisah (bukan konjungsi beku), 'analisis' dan 'apotek' baku KBBI, serta 'Maha Kuasa' ditulis terpisah + kapital sesuai aturan baru EYD V."
    },
    miniQuiz: [
      {
        q: "Lembaga negara yang berwenang menguji Peraturan Pemerintah (PP) terhadap Undang-Undang adalah...",
        opts: ["Mahkamah Konstitusi (MK)", "Mahkamah Agung (MA)", "Majelis Permusyawaratan Rakyat (MPR)", "Komisi Yudisial (KY)"],
        ans: 1,
        exp: "Sesuai Pasal 24A UUD 1945, MA menguji peraturan perundang-undangan di bawah UU terhadap UU. MK menguji UU terhadap UUD."
      },
      {
        q: "Menurut EYD Edisi V (2022), penulisan sifat Tuhan yang benar adalah...",
        opts: ["Tuhan Yang Mahakuasa dan Maha Pengasih", "Tuhan Yang Maha Kuasa dan Maha Pengasih", "Tuhan Yang Mahakuasa dan Mahapengasih", "Tuhan yang maha kuasa"],
        ans: 1,
        exp: "EYD V menyederhanakan aturan lama: semua bentuk 'maha-' yang merujuk sifat Tuhan ditulis TERPISAH dan diawali huruf kapital (Maha Kuasa, Maha Esa, Maha Pengasih)."
      },
      {
        q: "Manakah kelompok kata dengan partikel '-pun' yang SEMUANYA ditulis serangkai menurut EYD V?",
        opts: ["adapun, meskipun, walaupun", "apapun, siapapun, bagaimanapun", "biarpun, satupun, kendatipun", "maupun, diapapun, ataupun"],
        ans: 0,
        exp: "adapun, meskipun, walaupun termasuk konjungsi beku (serangkai). 'apa pun', 'siapa pun', dan 'satu pun' wajib ditulis terpisah."
      }
    ],
    actionLinks: { simulatorPresetId: "drill_twk", researchSubtest: "TWK" },
    sources: [
      { label: "EYD Edisi V Daring — Badan Bahasa Kemendikbudristek", url: "https://ejaan.kemdikbud.go.id/" },
      { label: "Naskah UUD 1945 — Mahkamah Konstitusi RI", url: "https://www.mkri.id/" }
    ]
  },
  {
    id: "mod03",
    code: "MOD 03",
    number: 3,
    subtest: "TIU",
    category: "SKD · TIU Verbal 2026",
    title: "TIU Verbal Update 2026: Silogisme, Penalaran Induktif & Analitis",
    estMinutes: 20,
    regBasis: "KepmenPAN-RB No. 674/2026 (Perombakan TIU Verbal)",
    summary: "Mengubah latar belakang logika informatika (proposisi, ekuivalensi, De Morgan) menjadi senjata memanen poin cepat pada Silogisme, Penalaran Induktif (tipe baru 2026), dan Analitis.",
    sections: [
      {
        heading: "1. Tabel Hukum Logika Proposisi (Silogisme)",
        intro: "Terjemahkan kalimat premis ke simbol p → q agar tidak terjebak intuisi bahasa sehari-hari.",
        table: {
          headers: ["Aturan Logika", "Bentuk Simbolik", "Kesimpulan Valid & Jebakan"],
          rows: [
            ["Modus Ponens", "(p → q) dan p", "Sah: q. (Jika ASN Prakom maka paham SPBE; Budi Prakom → Budi paham SPBE)."],
            ["Modus Tollens", "(p → q) dan ~q", "Sah: ~p. (Jebakan: ~p TIDAK menghasilkan ~q!)."],
            ["Silogisme Hipotetis", "(p → q) dan (q → r)", "Sah: p → r (rantai implikasi transitif)."],
            ["Kontraposisi", "p → q", "Ekuivalen 100% dengan ~q → ~p (sering jadi kunci jawaban yang diparafrase)."],
            ["Negasi Kuantor & De Morgan", "~(Semua X: p ∧ q)", "Ekuivalen dengan: Ada/Sebagian X yang (~p ∨ ~q). Ingat 'Semua' diingkari menjadi 'Ada/Sebagian', BUKAN 'Tidak ada'."]
          ]
        }
      },
      {
        heading: "2. Penalaran Induktif (Tipe Baru Pengganti Analogi Kata 2026)",
        intro: "Berdasarkan KepmenPAN-RB 674/2026, soal analogi kata klasik digantikan Penalaran Induktif: peserta disajikan teks data/tren pengamatan lalu memilih simpulan probabilistik yang paling didukung fakta.",
        bullets: [
          "Langkah 1: Identifikasi pola atau tren data yang eksplisit tertulis di teks (jangan masukkan asumsi luar teks).",
          "Langkah 2: Eliminasi segera opsi yang memakai kata absolut/ekstrem seperti 'pasti 100%', 'satu-satunya penyebab', 'mustahil', 'selalu', atau 'semua'.",
          "Langkah 3: Pilih pernyataan terukur yang paling selaras dengan bukti (kata aman: 'cenderung', 'kemungkinan besar', 'mengindikasikan', 'berkorelasi')."
        ],
        trap: "Jebakan BKN: Korelasi dalam data tidak otomatis membuktikan hubungan sebab-akibat tunggal! Hindari opsi 'X adalah satu-satunya penyebab Y'."
      },
      {
        heading: "3. Penalaran Analitis (Urutan, Meja Bundar & Penjadwalan)",
        intro: "Kunci cepat agar soal analitis selesai dalam ≤ 50 detik:",
        bullets: [
          "Mulai dari syarat paling kaku (anchor constraint), misal: 'A duduk tepat di seberang D' atau 'Rapat B harus hari Rabu'.",
          "Untuk meja bundar N kursi: gambar lingkaran + garis diameter untuk posisi 'berhadapan' (kursi i berhadapan dengan i + N/2).",
          "Untuk urutan peringkat: pakai simbol '>' dan catat blok berdekatan sebagai satu paket seperti [B-C]."
        ]
      }
    ],
    workedExample: {
      prompt: "Premis 1: Semua peserta yang lulus SKB menguasai regulasi SPBE dan jaringan komputer.\nPremis 2: Sebagian pendaftar tidak menguasai regulasi SPBE.\nSimpulan yang PASTI sah adalah...",
      answer: "Sebagian pendaftar tidak lulus SKB.",
      analysis: "Kontraposisi Premis 1: Jika tidak menguasai SPBE ATAU tidak menguasai jaringan → tidak lulus SKB. Karena sebagian pendaftar tidak menguasai SPBE, maka sebagian pendaftar tersebut pasti tidak lulus SKB."
    },
    miniQuiz: [
      {
        q: "Negasi yang tepat dari pernyataan 'Semua server di ruang data aktif dan terenkripsi' adalah...",
        opts: [
          "Tidak ada server di ruang data yang aktif dan terenkripsi",
          "Semua server di ruang data tidak aktif atau tidak terenkripsi",
          "Ada server di ruang data yang tidak aktif atau tidak terenkripsi",
          "Ada server di ruang data yang aktif tetapi terenkripsi"
        ],
        ans: 2,
        exp: "Negasi kuantor universal (Semua) menjadi eksistensial (Ada/Sebagian), dan ~(p ∧ q) ≡ (~p ∨ ~q) menurut Hukum De Morgan."
      },
      {
        q: "Dalam 3 tahun terakhir, jumlah pengajuan layanan online Kanwil naik 65% setelah aplikasi mobile dirilis, sementara antrean loket fisik turun 40%. Simpulan induktif yang paling tepat adalah...",
        opts: [
          "Loket fisik pasti akan ditutup total tahun depan",
          "Aplikasi mobile adalah satu-satunya alasan naiknya layanan",
          "Hadirnya aplikasi mobile berkorelasi dengan pergeseran preferensi warga ke kanal digital",
          "Tidak ada warga yang membutuhkan layanan loket fisik lagi"
        ],
        ans: 2,
        exp: "Opsi C terukur dan didukung langsung oleh data tanpa lompatan mutlak ('pasti', 'satu-satunya', 'tidak ada')."
      },
      {
        q: "Jika p → q bernilai benar dan q bernilai salah, maka berdasarkan Modus Tollens dapat disimpulkan...",
        opts: ["p benar", "p salah (~p)", "tidak dapat disimpulkan", "q benar"],
        ans: 1,
        exp: "Modus Tollens: (p → q) ∧ ~q ⇒ ~p."
      }
    ],
    actionLinks: { simulatorPresetId: "drill_tiu", researchSubtest: "TIU" },
    sources: [
      { label: "Simulasi CAT BKN Resmi", url: "https://cat.bkn.go.id/simulasi" }
    ]
  },
  {
    id: "mod04",
    code: "MOD 04",
    number: 4,
    subtest: "TIU",
    category: "SKD · TIU Numerik & Figural 2026",
    title: "TIU Numerik, Kecukupan Data & Penalaran Matriks 3×3 (Update 2026)",
    estMinutes: 25,
    regBasis: "KepmenPAN-RB No. 674/2026 (Kecukupan Data & Matrix Reasoning)",
    summary: "Lumbung skor utama kandidat IT (target 150–165 dalam ≤ 30 menit): hafalan pecahan istimewa, algoritma baku Kecukupan Data, dan 4 pola kunci Matriks Figural 3×3.",
    sections: [
      {
        heading: "1. Tabel Konversi Kilat Pecahan & Aljabar TIU",
        intro: "Jangan menghitung desimal secara manual; ubah persentase ke pecahan untuk memangkas waktu 50%.",
        table: {
          headers: ["Persentase / Bentuk", "Nilai Pecahan / Rumus Cepat", "Contoh Pemakaian"],
          rows: [
            ["12,5% · 37,5% · 62,5% · 87,5%", "1/8 · 3/8 · 5/8 · 7/8", "37,5% × 240 = (3/8) × 240 = 90"],
            ["16,67% · 33,33% · 66,67% · 83,33%", "1/6 · 1/3 · 2/3 · 5/6", "66,67% × 450 = (2/3) × 450 = 300"],
            ["Selisih Kuadrat", "a² − b² = (a − b)(a + b)", "103² − 97² = (6)(200) = 1.200"],
            ["Perbandingan Berbalik Nilai", "Pekerja₁ × Hari₁ = Pekerja₂ × Hari₂", "12 orang × 15 hari = 18 orang × 10 hari"],
            ["Kecepatan Rata-Rata (Jarak Sama)", "v̄ = 2·v₁·v₂ / (v₁ + v₂)", "Pergi 40 km/j, pulang 60 km/j → 48 km/j (BUKAN 50!)"]
          ]
        }
      },
      {
        heading: "2. Algoritma Anti-Jebakan Soal Kecukupan Data (Update 2026)",
        intro: "Anda TIDAK diminta mencari angka hasil akhir, melainkan memastikan apakah informasi cukup menghasilkan SATU jawaban pasti (tunggal) atau Ya/Tidak pasti.",
        table: {
          headers: ["Hasil Uji", "Pilihan Jawaban Baku"],
          rows: [
            ["(1) Cukup, (2) Tidak Cukup", "A — Pernyataan (1) SAJA cukup, tetapi (2) saja tidak cukup."],
            ["(1) Tidak Cukup, (2) Cukup", "B — Pernyataan (2) SAJA cukup, tetapi (1) saja tidak cukup."],
            ["(1) Gagal, (2) Gagal, Gabung (1)+(2) Cukup", "C — DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU saja tidak cukup."],
            ["(1) Cukup DAN (2) Cukup masing-masing", "D — Pernyataan (1) SAJA cukup ATAU pernyataan (2) SAJA cukup."],
            ["(1)+(2) digabung tetap belum tunggal", "E — Keduanya bersama-sama TIDAK cukup."]
          ]
        },
        trap: "Jebakan Terbesar: 'Data carryover' — setelah membaca (1), otak sering tidak sengaja membawa info (1) saat menguji (2). Wajib LUPAKAN (1) total saat menguji (2)!"
      },
      {
        heading: "3. Pola Kunci Penalaran Matriks Figural 3×3 (Pengganti Ketidaksamaan)",
        intro: "Periksa 4 pola berikut secara berurutan (baris ke kanan lalu kolom ke bawah):",
        bullets: [
          "1. Latin Square (Distribusi Unik): setiap baris & kolom wajib memuat 3 bentuk berbeda (lingkaran, persegi, segitiga) tepat satu kali.",
          "2. Progresi Isi / Arsir: putih → arsir/abu → hitam solid secara konsisten per baris atau kolom.",
          "3. Operasi Penjumlahan/XOR Elemen: kotak ke-3 adalah gabungan (atau irisan/XOR) garis/titik dari kotak ke-1 dan kotak ke-2.",
          "4. Rotasi & Skala: perputaran konsisten 45° atau 90° searah/berlawanan jarum jam tiap langkah."
        ]
      }
    ],
    workedExample: {
      prompt: "Berapakah nilai bilangan bulat x?\n(1) x² = 25\n(2) x > 0",
      answer: "C (Dua pernyataan bersama-sama cukup, satu saja tidak cukup).",
      analysis: "Uji (1) saja: x bisa +5 atau −5 (belum tunggal → TIDAK cukup). Lupakan (1), uji (2) saja: x > 0 tak hingga banyak nilai → TIDAK cukup. Gabungkan (1)+(2): x = 5 (tunggal → CUKUP!)."
    },
    miniQuiz: [
      {
        q: "Nilai dari 62,5% × 160 + (52² − 48²) adalah...",
        opts: ["400", "500", "450", "520"],
        ans: 1,
        exp: "62,5% = 5/8 → (5/8)×160 = 100. Selisih kuadrat: (52−48)(52+48) = 4×100 = 400. Total = 100 + 400 = 500."
      },
      {
        q: "Apakah bilangan bulat positif n habis dibagi 6? (1) n habis dibagi 2. (2) n habis dibagi 3.",
        opts: ["A — (1) saja cukup", "B — (2) saja cukup", "C — (1) dan (2) bersama-sama cukup", "D — Masing-masing cukup"],
        ans: 2,
        exp: "(1) saja: n=4 tidak habis dibagi 6, n=6 habis → tak pasti. (2) saja: n=9 tidak, n=6 ya → tak pasti. Gabung (1)+(2): KPK(2,3)=6 → PASTI habis dibagi 6 (C)."
      },
      {
        q: "Jika pergi ke kantor dengan kecepatan 40 km/jam dan pulang lewat rute yang sama 60 km/jam, kecepatan rata-rata pulang-pergi adalah...",
        opts: ["50 km/jam", "48 km/jam", "45 km/jam", "52 km/jam"],
        ans: 1,
        exp: "Rata-rata harmonik: (2 × 40 × 60) / (40 + 60) = 4800 / 100 = 48 km/jam."
      }
    ],
    actionLinks: { simulatorPresetId: "drill_tiu", researchSubtest: "TIU" },
    sources: [
      { label: "Simulasi CAT BKN Resmi", url: "https://cat.bkn.go.id/simulasi" }
    ]
  },
  {
    id: "mod05",
    code: "MOD 05",
    number: 5,
    subtest: "TKP",
    category: "SKD · TKP & UU ASN 20/2023",
    title: "6 Aspek TKP, Core Values BerAKHLAK & Asas Netralitas ASN",
    estMinutes: 20,
    regBasis: "KepmenPAN-RB No. 674/2026 · UU No. 20 Tahun 2023 tentang ASN",
    summary: "Menyelaraskan refleks jawaban TKP dengan mindset birokrasi modern (BerAKHLAK & Netralitas Pasal 2/24 UU ASN 20/2023) agar tembus skor 195–208 dalam ≤ 38 menit.",
    sections: [
      {
        heading: "1. Core Values ASN BerAKHLAK (Pasal 3 ayat 2 UU No. 20/2023)",
        intro: "Seluruh skenario TKP CPNS 2026 berakar pada 7 nilai dasar ASN BerAKHLAK dan asas netralitas (Pasal 2 huruf f & Pasal 24 ayat 1 huruf d).",
        table: {
          headers: ["Nilai BerAKHLAK", "Indikator Perilaku Skor 5 di Soal TKP"],
          rows: [
            ["Berorientasi Pelayanan", "Ramah, cekatan, solutif, adil tanpa diskriminasi, prioritaskan kelompok rentan (lansia/disabilitas), perbaikan layanan berkelanjutan."],
            ["Akuntabel", "Jujur, disiplin, transparan, menjaga Barang Milik Negara (BMN), menolak penyalahgunaan wewenang & gratifikasi."],
            ["Kompeten", "Terus belajar, meningkatkan keahlian, senang berbagi pengetahuan (sharing session) & membantu rekan belajar."],
            ["Harmonis", "Menghargai perbedaan suku/agama/budaya di penempatan Kanwil baru, suka menolong, menjaga iklim kerja kondusif."],
            ["Loyal", "Setia pada Pancasila, UUD 1945, NKRI, menjaga rahasia jabatan/data instansi & netral dari politik praktis."],
            ["Adaptif", "Antusias menerima transformasi digital/sistem baru, proaktif memberi masukan konstruktif atas bug/kendala."],
            ["Kolaboratif", "Membangun sinergi lintas unit/eksternal, menengahi perbedaan pendapat secara objektif berbasis data."]
          ]
        }
      },
      {
        heading: "2. Rubrik Membedakan Opsi Skor 5 vs Skor 4 di 6 Aspek TKP",
        intro: "Di CAT BKN, jarak antara lulus pas-pasan (166) dan peringkat atas (205+) ditentukan oleh kemampuan memilih skor 5 di atas skor 4.",
        table: {
          headers: ["Aspek TKP", "Ciri Opsi Skor 5 (Terbaik)", "Ciri Jebakan Skor 3–4"],
          rows: [
            ["Pelayanan Publik", "Solutif langsung + ramah + TETAP patuh SOP/antrean resmi.", "Menolong dengan melanggar SOP/menyelak antrean (kelihatan baik tapi salah prosedur)."],
            ["Jejaring Kerja", "Inisiatif koordinasi terbuka + mencari win-win berbasis data.", "Diam saja agar aman, atau menyelesaikan sendirian tanpa koordinasi."],
            ["Sosial Budaya", "Menghormati adat lokal + tetap menjaga profesionalitas jam dinas.", "Mengabaikan budaya lokal atau sebaliknya menelantarkan tugas demi acara adat."],
            ["TIK", "Adopsi cepat + jaga keamanan siber + sabar mendampingi rekan senior.", "Mengambil alih semua pekerjaan senior tanpa mengajari (tidak memberdayakan)."],
            ["Profesionalisme", "Tuntaskan tugas prioritas tepat waktu + akui kesalahan jujur + tawarkan perbaikan.", "Menyalahkan sistem/rekan atau menunda karena urusan pribadi."],
            ["Anti-Radikalisme", "Verifikasi fakta, dialog persuasif personal terlebih dulu, lapor berjenjang resmi bila melanggar hukum.", "Mempermalukan di grup umum, main hakim sendiri, atau membiarkan paham ekstrem menyebar."]
          ]
        },
        trap: "Teknik Baca Cepat TKP (≤ 50 detik/soal): BACA KALIMAT PERTANYAAN TERAKHIR lebih dulu untuk tahu aspek apa yang ditanyakan, baru pindai 2 baris konteksnya!"
      }
    ],
    workedExample: {
      prompt: "Di grup WhatsApp kantor, seorang rekan menyebarkan tautan petisi politik yang menyudutkan kelompok tertentu sambil mengajak pegawai ASN ikut menandatanganinya menjelang Pilkada. Sikap terbaik Anda adalah...",
      answer: "Menolak secara sopan dengan mengingatkan asas netralitas ASN (UU No. 20/2023), tidak meneruskan pesan tersebut, dan melapor secara berjenjang jika ajakan terus berlanjut.",
      analysis: "Menggabungkan ketegasan asas netralitas (Pasal 24 ayat 1 huruf d UU 20/2023), etika komunikasi persuasif, serta mekanisme pelaporan resmi tanpa memicu kegaduhan."
    },
    miniQuiz: [
      {
        q: "Dalam UU No. 20 Tahun 2023 tentang ASN, kewajiban pegawai ASN menjaga netralitas tercantum secara eksplisit pada...",
        opts: ["Pasal 2 huruf f & Pasal 24 ayat (1) huruf d", "Pasal 12B", "Pasal 31 ayat (4)", "Pasal 57"],
        ans: 0,
        exp: "Pasal 2 huruf f memuat asas netralitas dalam Manajemen ASN, dan Pasal 24 ayat (1) huruf d mewajibkan setiap pegawai ASN menjaga netralitas."
      },
      {
        q: "Seorang warga lansia kebingungan memakai mesin antrean digital baru di Kanwil Kemenkum. Opsi bernilai 5 pada aspek Pelayanan Publik & TIK adalah...",
        opts: [
          "Menyuruh warga tersebut membaca papan petunjuk sendiri",
          "Menghampiri dengan ramah, membantu mengoperasikan mesin sembari menjelaskan langkah singkat, lalu mengarahkan ke kursi prioritas",
          "Langsung mendahulukan berkasnya tanpa nomor antrean apa pun",
          "Menunggu petugas keamanan yang membantunya"
        ],
        ans: 1,
        exp: "Ramah, proaktif, edukatif, dan tetap mengikuti alur prioritas resmi (kelompok rentan) tanpa melanggar tertib antrean."
      },
      {
        q: "Rekan senior kesulitan beradaptasi dengan aplikasi pelaporan SPBE baru sehingga pekerjaannya tertunda. Opsi skor 5 pada aspek TIK & Kolaboratif adalah...",
        opts: [
          "Mengerjakan seluruh laporan beliau tiap minggu agar cepat selesai",
          "Menyusun panduan ringkas bergambar dan mendampingi beliau praktik langsung hingga mandiri",
          "Melaporkan ke atasan bahwa beliau tidak kompeten",
          "Membiarkannya belajar sendiri sesuai tanggung jawab masing-masing"
        ],
        ans: 1,
        exp: "Memberdayakan rekan kerja lewat panduan & pendampingan membangun kapasitas jangka panjang (Kompeten + Adaptif + Kolaboratif)."
      }
    ],
    actionLinks: { simulatorPresetId: "drill_tkp", researchSubtest: "TKP" },
    sources: [
      { label: "JDIH BPK — UU No. 20 Tahun 2023 tentang ASN", url: "https://peraturan.bpk.go.id/Search?keywords=UU+20+Tahun+2023+ASN" }
    ]
  }
];
