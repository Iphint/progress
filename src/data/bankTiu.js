/* Bank Soal TIU CPNS 2026 (35 Soal + Update 2026) */
export const BANK_TIU = [
  {
    "id": "tiu_01",
    "subtest": "TIU",
    "topic": "Verbal · Silogisme",
    "source": "Kisi-Kisi TIU 2026 · Silogisme",
    "q": "Semua pegawai teladan disiplin hadir bekerja. Sebagian pegawai teladan mengikuti pelatihan kepemimpinan. Kesimpulan yang paling tepat adalah...",
    "opts": [
      "Sebagian pegawai yang disiplin hadir bekerja mengikuti pelatihan kepemimpinan.",
      "Semua pegawai yang mengikuti pelatihan kepemimpinan adalah pegawai teladan.",
      "Sebagian pegawai yang tidak disiplin mengikuti pelatihan kepemimpinan.",
      "Semua pegawai yang disiplin hadir bekerja adalah pegawai teladan.",
      "Tidak ada pegawai teladan yang tidak mengikuti pelatihan."
    ],
    "ans": 0,
    "exp": "Semua PT -> D, dan sebagian PT -> MP. Irisan yang sah secara logika: sebagian yang D (pegawai teladan itu) juga mengikuti pelatihan kepemimpinan (MP)."
  },
  {
    "id": "tiu_02",
    "subtest": "TIU",
    "topic": "Verbal · Silogisme",
    "source": "Kisi-Kisi TIU 2026 · Modus Tollens",
    "q": "Jika server utama mengalami gangguan, maka layanan pendaftaran daring ditutup sementara. Hari ini layanan pendaftaran daring tetap buka seperti biasa. Kesimpulan yang sah adalah...",
    "opts": [
      "Server utama mengalami gangguan ringan.",
      "Server utama tidak mengalami gangguan.",
      "Layanan pendaftaran daring akan ditutup besok.",
      "Sebagian server cadangan sedang dimatikan.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "ans": 1,
    "exp": "Modus Tollens: (p -> q) dan (~q) menghasilkan kesimpulan sah (~p), yaitu server utama tidak mengalami gangguan."
  },
  {
    "id": "tiu_03",
    "subtest": "TIU",
    "topic": "Verbal · Silogisme",
    "source": "Kisi-Kisi TIU 2026 · Ekuivalensi & Negasi",
    "q": "Ingkaran (negasi) yang tepat dari pernyataan 'Semua peserta SKD hadir tepat waktu dan membawa kartu ujian' adalah...",
    "opts": [
      "Semua peserta SKD tidak hadir tepat waktu dan tidak membawa kartu ujian.",
      "Ada peserta SKD yang tidak hadir tepat waktu atau tidak membawa kartu ujian.",
      "Tidak ada peserta SKD yang hadir tepat waktu.",
      "Sebagian peserta SKD hadir tepat waktu dan membawa kartu ujian.",
      "Semua peserta SKD tidak membawa kartu ujian."
    ],
    "ans": 1,
    "exp": "Negasi dari (Semua x: p dan q) adalah (Ada x: ~p atau ~q) sesuai hukum De Morgan: ada peserta yang tidak hadir tepat waktu atau tidak membawa kartu ujian."
  },
  {
    "id": "tiu_04",
    "subtest": "TIU",
    "topic": "Verbal · Silogisme",
    "source": "Kisi-Kisi TIU 2026 · Silogisme Berantai",
    "q": "Jika lulus SKD dan masuk peringkat 3× formasi, peserta berhak mengikuti SKB. Jika peserta meraih nilai integrasi tertinggi, ia diangkat menjadi CPNS. Arifin tidak berhak mengikuti SKB. Kesimpulan yang pasti benar adalah...",
    "opts": [
      "Arifin tidak lulus SKD.",
      "Arifin tidak lulus SKD atau tidak masuk peringkat 3× formasi.",
      "Arifin tetap berpeluang diangkat menjadi CPNS tahun ini.",
      "Arifin tidak mengikuti ujian SKD.",
      "Arifin lulus SKD tetapi memilih mundur."
    ],
    "ans": 1,
    "exp": "Premis: (A dan B) -> C. Diketahui ~C, maka ~(A dan B) = (~A atau ~B): tidak lulus SKD atau tidak masuk peringkat 3× formasi."
  },
  {
    "id": "tiu_05",
    "subtest": "TIU",
    "topic": "Verbal · Silogisme",
    "source": "Kisi-Kisi TIU 2026 · Kategoris",
    "q": "Tidak ada pengembang aplikasi di Unit A yang melupakan uji keamanan. Sebagian anggota tim proyek SPBE adalah pengembang aplikasi di Unit A. Kesimpulan yang tepat adalah...",
    "opts": [
      "Semua anggota tim proyek SPBE tidak melupakan uji keamanan.",
      "Sebagian anggota tim proyek SPBE tidak melupakan uji keamanan.",
      "Sebagian pengembang aplikasi di Unit A melupakan uji keamanan.",
      "Tidak ada anggota tim proyek SPBE yang melakukan uji keamanan.",
      "Semua yang tidak melupakan uji keamanan berasal dari Unit A."
    ],
    "ans": 1,
    "exp": "Sebagian anggota tim SPBE = pengembang Unit A, dan semua pengembang Unit A tidak melupakan uji keamanan -> sebagian anggota tim SPBE tidak melupakan uji keamanan."
  },
  {
    "id": "tiu_06",
    "subtest": "TIU",
    "topic": "Verbal · Silogisme",
    "source": "Kisi-Kisi TIU 2026 · Kontraposisi",
    "q": "Pernyataan yang ekuivalen (setara secara logika) dengan 'Jika berkas akreditasi tidak lengkap, maka pelamar dinyatakan TMS' adalah...",
    "opts": [
      "Jika berkas akreditasi lengkap, maka pelamar pasti lulus CPNS.",
      "Jika pelamar tidak dinyatakan TMS, maka berkas akreditasinya lengkap.",
      "Jika pelamar dinyatakan TMS, maka berkas akreditasinya tidak lengkap.",
      "Pelamar dinyatakan TMS hanya jika berkas akreditasi lengkap.",
      "Berkas akreditasi tidak lengkap dan pelamar lulus administrasi."
    ],
    "ans": 1,
    "exp": "Kontraposisi dari (p -> q) adalah (~q -> ~p). Jadi (~lengkap -> TMS) ekuivalen dengan (~TMS -> lengkap)."
  },
  {
    "id": "tiu_07",
    "subtest": "TIU",
    "topic": "Verbal · Penalaran Induktif",
    "source": "Update TIU 2026 · Penalaran Induktif",
    "q": "Pengamatan selama 6 bulan di sebuah instansi menunjukkan setiap kali program pendampingan pegawai baru dijalankan, kesalahan administrasi bulanan turun di bawah 2%. Pada bulan program ditiadakan, kesalahan naik di atas 5%. Pernyataan yang PALING DIDUKUNG oleh data tersebut adalah...",
    "opts": [
      "Program pendampingan adalah satu-satunya faktor penentu kinerja instansi.",
      "Pegawai baru mustahil melakukan kesalahan apabila didampingi.",
      "Program pendampingan intensif kemungkinan besar berkontribusi menekan kesalahan administrasi pegawai baru.",
      "Kesalahan administrasi pasti akan selalu 0% pada tahun depan.",
      "Pimpinan sengaja meniadakan pendampingan agar kesalahan meningkat."
    ],
    "ans": 2,
    "exp": "Penalaran induktif yang kuat menarik simpulan korelatif yang terukur tanpa overgeneralization ('satu-satunya', 'mustahil', 'pasti 0%')."
  },
  {
    "id": "tiu_08",
    "subtest": "TIU",
    "topic": "Verbal · Penalaran Induktif",
    "source": "Update TIU 2026 · Penalaran Induktif",
    "q": "Tiga kantor wilayah yang menerapkan sistem antrean daring mencatat penurunan waktu tunggu rata-rata dari 45 menit menjadi 14 menit. Sementara dua kantor wilayah lain yang masih memakai nomor kertas tetap memiliki waktu tunggu di atas 40 menit. Kesimpulan induktif yang paling logis adalah...",
    "opts": [
      "Penerapan antrean daring cenderung efektif memangkas waktu tunggu layanan.",
      "Kantor wilayah yang masih memakai nomor kertas pasti memiliki pegawai yang malas.",
      "Semua kantor di Indonesia sudah menerapkan sistem antrean daring.",
      "Waktu tunggu layanan tidak dipengaruhi oleh jumlah loket sama sekali.",
      "Sistem nomor kertas selalu lebih disukai masyarakat."
    ],
    "ans": 0,
    "exp": "Perbandingan dua kelompok kasus mendukung generalisasi hati-hati bahwa sistem antrean daring cenderung efektif mengurangi waktu tunggu."
  },
  {
    "id": "tiu_09",
    "subtest": "TIU",
    "topic": "Verbal · Penalaran Induktif",
    "source": "Update TIU 2026 · Melemahkan Argumen",
    "q": "Sebuah studi menyimpulkan: 'Pelatihan keamanan siber daring pada Mei menyebabkan jumlah insiden phishing turun 60% di Juni.' Fakta manakah yang PALING MELEMAHKAN kesimpulan tersebut?",
    "opts": [
      "Pelatihan diikuti oleh 95% pegawai kantor.",
      "Pada awal Juni, tim IT memasang filter email otomatis baru yang memblokir 85% email phishing sebelum masuk kotak masuk.",
      "Durasi pelatihan daring adalah 3 jam per sesi.",
      "Pegawai memberikan nilai kepuasan 4,7 dari 5 terhadap materi pelatihan.",
      "Pelatihan menggunakan platform konferensi video berlisensi."
    ],
    "ans": 1,
    "exp": "Adanya faktor penyebab alternatif yang kuat (filter email otomatis baru pada Juni) secara langsung melemahkan klaim bahwa penurunan disebabkan oleh pelatihan Mei."
  },
  {
    "id": "tiu_10",
    "subtest": "TIU",
    "topic": "Verbal · Penalaran Analitis",
    "source": "Kisi-Kisi TIU 2026 · Urutan",
    "q": "Lima peserta (Arif, Budi, Citra, Dimas, Eka) mengikuti simulasi CAT. Skor Arif lebih tinggi dari Budi tetapi lebih rendah dari Citra. Skor Dimas lebih tinggi dari Eka tetapi lebih rendah dari Budi. Siapakah yang memperoleh skor tertinggi kedua?",
    "opts": [
      "Arif",
      "Budi",
      "Citra",
      "Dimas",
      "Eka"
    ],
    "ans": 0,
    "exp": "Urutan dari tertinggi ke terendah: Citra > Arif > Budi > Dimas > Eka. Jadi peringkat kedua adalah Arif."
  },
  {
    "id": "tiu_11",
    "subtest": "TIU",
    "topic": "Verbal · Penalaran Analitis",
    "source": "Kisi-Kisi TIU 2026 · Jadwal",
    "q": "Jadwal belajar Senin–Jumat mencakup 5 materi berbeda: TWK, TIU, TKP, SPBE, dan SQL. TIU dijadwalkan tepat sehari setelah TWK. SQL dijadwalkan pada hari Jumat. TKP tidak boleh pada hari Senin dan berada sebelum SPBE. Materi apakah yang dipelajari pada hari Rabu?",
    "opts": [
      "TWK",
      "TIU",
      "TKP",
      "SPBE",
      "SQL"
    ],
    "ans": 2,
    "exp": "Jumat = SQL. Karena TKP < SPBE dan TKP bukan Senin, sedangkan TWK-TIU berurutan: satu-satunya susunan valid adalah Senin=TWK, Selasa=TIU, Rabu=TKP, Kamis=SPBE, Jumat=SQL."
  },
  {
    "id": "tiu_12",
    "subtest": "TIU",
    "topic": "Verbal · Penalaran Analitis",
    "source": "Kisi-Kisi TIU 2026 · Meja Bundar",
    "q": "Enam pegawai (P, Q, R, S, T, U) duduk melingkar di meja bundar bernomor kursi 1 sampai 6 searah jarum jam. P di kursi 1 dan S tepat di seberangnya (kursi 4). Q duduk tepat di sebelah kanan P (kursi 2) dan R tepat di antara Q dan S. Jika U duduk tepat di sebelah kiri P (kursi 6), siapakah yang duduk tepat di seberang Q?",
    "opts": [
      "P",
      "R",
      "S",
      "T",
      "U"
    ],
    "ans": 3,
    "exp": "Kursi 1=P, 2=Q, 3=R (antara Q dan S), 4=S, 6=U (kiri P), maka kursi 5 ditempati T. Kursi yang tepat di seberang kursi 2 (Q) adalah kursi 5, yaitu T."
  },
  {
    "id": "tiu_13",
    "subtest": "TIU",
    "topic": "Numerik · Berhitung Cepat",
    "source": "Kisi-Kisi TIU 2026 · Aritmetika",
    "q": "Hasil dari 37,5% × 64 + (5/6) × 42 adalah...",
    "opts": [
      "55",
      "57",
      "59",
      "61",
      "63"
    ],
    "ans": 2,
    "exp": "37,5% = 3/8. Jadi (3/8) × 64 = 24, dan (5/6) × 42 = 35. Jumlahnya 24 + 35 = 59."
  },
  {
    "id": "tiu_14",
    "subtest": "TIU",
    "topic": "Numerik · Berhitung Cepat",
    "source": "Kisi-Kisi TIU 2026 · Sifat Aljabar",
    "q": "Nilai dari (85² − 15²) / 70 adalah...",
    "opts": [
      "70",
      "85",
      "90",
      "100",
      "110"
    ],
    "ans": 3,
    "exp": "Gunakan sifat selisih kuadrat a² − b² = (a − b)(a + b): (85 − 15)(85 + 15) / 70 = (70 × 100) / 70 = 100."
  },
  {
    "id": "tiu_15",
    "subtest": "TIU",
    "topic": "Numerik · Deret Angka",
    "source": "Kisi-Kisi TIU 2026 · Deret Bertingkat",
    "q": "Tentukan dua angka berikutnya pada deret: 4, 7, 13, 22, 34, ..., ...",
    "opts": [
      "48, 65",
      "49, 67",
      "49, 65",
      "50, 68",
      "46, 61"
    ],
    "ans": 1,
    "exp": "Selisih antar suku: +3, +6, +9, +12 (bertambah 3 tiap langkah). Maka berikutnya: 34 + 15 = 49, lalu 49 + 18 = 67."
  },
  {
    "id": "tiu_16",
    "subtest": "TIU",
    "topic": "Numerik · Deret Angka",
    "source": "Kisi-Kisi TIU 2026 · Deret 2 Larik",
    "q": "Tentukan dua angka berikutnya pada deret: 5, 40, 10, 36, 20, 32, 40, ..., ...",
    "opts": [
      "28, 80",
      "28, 60",
      "26, 80",
      "30, 80",
      "24, 64"
    ],
    "ans": 0,
    "exp": "Larik ganjil (×2): 5, 10, 20, 40 -> 80. Larik genap (−4): 40, 36, 32 -> 28. Jadi dua angka berikutnya: 28, 80."
  },
  {
    "id": "tiu_17",
    "subtest": "TIU",
    "topic": "Numerik · Deret Angka",
    "source": "Kisi-Kisi TIU 2026 · Deret Fibonacci",
    "q": "Angka yang tepat untuk melengkapi deret berikut: 3, 5, 8, 13, 21, 34, ... adalah...",
    "opts": [
      "47",
      "52",
      "55",
      "58",
      "60"
    ],
    "ans": 2,
    "exp": "Pola Fibonacci (tiap suku = jumlah 2 suku sebelumnya): 21 + 34 = 55."
  },
  {
    "id": "tiu_18",
    "subtest": "TIU",
    "topic": "Numerik · Berhitung Cepat",
    "source": "Kisi-Kisi TIU 2026 · Akar & Pangkat",
    "q": "Nilai dari √(225) + √(196) − (3³ − 4²) adalah...",
    "opts": [
      "16",
      "18",
      "20",
      "22",
      "24"
    ],
    "ans": 1,
    "exp": "√225 = 15, √196 = 14, 3³ − 4² = 27 − 16 = 11. Maka 15 + 14 − 11 = 18."
  },
  {
    "id": "tiu_19",
    "subtest": "TIU",
    "topic": "Numerik · Perbandingan Kuantitatif",
    "source": "Kisi-Kisi TIU 2026 · Kuantitatif",
    "q": "Diketahui x = (3/8) dari 48 dan y = √144 + (1/4) dari 36. Hubungan yang benar antara x dan y adalah...",
    "opts": [
      "x > y",
      "x < y",
      "x = y",
      "x = 2y",
      "Hubungan x dan y tidak dapat ditentukan"
    ],
    "ans": 1,
    "exp": "x = (3/8) × 48 = 18. y = 12 + 9 = 21. Karena 18 < 21, maka x < y."
  },
  {
    "id": "tiu_20",
    "subtest": "TIU",
    "topic": "Numerik · Perbandingan Kuantitatif",
    "source": "Kisi-Kisi TIU 2026 · Kuantitatif",
    "q": "Jika 4a + 6 = 30 dan 3b − 5 = 13, maka hubungan antara a dan b adalah...",
    "opts": [
      "a > b",
      "a < b",
      "a = b",
      "a = b + 2",
      "Tidak dapat ditentukan"
    ],
    "ans": 2,
    "exp": "4a = 24 -> a = 6. 3b = 18 -> b = 6. Maka a = b."
  },
  {
    "id": "tiu_21",
    "subtest": "TIU",
    "topic": "Numerik · Soal Cerita",
    "source": "Kisi-Kisi TIU 2026 · Perbandingan Berbalik Nilai",
    "q": "Sebuah tim berisi 6 programmer mampu menyelesaikan migrasi modul aplikasi dalam 20 hari. Jika pimpinan ingin migrasi selesai dalam 12 hari, berapa jumlah programmer TAMBAHAN yang dibutuhkan?",
    "opts": [
      "2 orang",
      "4 orang",
      "6 orang",
      "8 orang",
      "10 orang"
    ],
    "ans": 1,
    "exp": "Perbandingan berbalik nilai: 6 × 20 = N × 12 -> 120 = 12N -> N = 10 orang. Tambahan programmer = 10 − 6 = 4 orang."
  },
  {
    "id": "tiu_22",
    "subtest": "TIU",
    "topic": "Numerik · Soal Cerita",
    "source": "Kisi-Kisi TIU 2026 · Kecepatan Jarak Waktu",
    "q": "Arifin berangkat dari Surabaya ke Madiun berjarak 165 km pukul 07.15 dengan kecepatan rata-rata 60 km/jam. Pukul berapakah ia tiba di Madiun tanpa berhenti?",
    "opts": [
      "09.45",
      "10.00",
      "10.15",
      "10.30",
      "10.45"
    ],
    "ans": 1,
    "exp": "Waktu tempuh = 165 / 60 = 2,75 jam = 2 jam 45 menit. Tiba pukul 07.15 + 2 jam 45 menit = 10.00."
  },
  {
    "id": "tiu_23",
    "subtest": "TIU",
    "topic": "Numerik · Soal Cerita",
    "source": "Kisi-Kisi TIU 2026 · Aritmetika Sosial",
    "q": "Sebuah buku modul CPNS berharga Rp120.000 mendapat diskon 25%. Karena membeli di pameran, pembeli mendapat potongan tambahan 10% dari harga setelah diskon pertama. Berapa harga akhir yang harus dibayar?",
    "opts": [
      "Rp78.000",
      "Rp81.000",
      "Rp84.000",
      "Rp86.000",
      "Rp90.000"
    ],
    "ans": 1,
    "exp": "Setelah diskon 25%: 75% × 120.000 = Rp90.000. Potongan tambahan 10%: 90% × 90.000 = Rp81.000."
  },
  {
    "id": "tiu_24",
    "subtest": "TIU",
    "topic": "Numerik · Soal Cerita",
    "source": "Kisi-Kisi TIU 2026 · Rata-Rata Gabungan",
    "q": "Rata-rata skor 4 kali tryout SKD seorang peserta adalah 410. Agar rata-rata setelah tryout ke-5 naik menjadi 420, berapa skor yang harus diraih pada tryout ke-5?",
    "opts": [
      "440",
      "450",
      "460",
      "470",
      "480"
    ],
    "ans": 2,
    "exp": "Total 4 TO = 4 × 410 = 1.640. Target total 5 TO = 5 × 420 = 2.100. Skor TO ke-5 = 2.100 − 1.640 = 460."
  },
  {
    "id": "tiu_25",
    "subtest": "TIU",
    "topic": "Numerik · Kecukupan Data",
    "source": "Update TIU 2026 · Kecukupan Data",
    "q": "Apakah umur Budi saat ini lebih tua daripada umur Andi? Putuskan apakah pernyataan (1) dan (2) cukup untuk menjawab:\n(1) Selisih umur Budi dan Andi adalah 4 tahun.\n(2) Lima tahun yang lalu, umur Budi adalah dua kali umur Andi (umur keduanya bilangan bulat positif).",
    "opts": [
      "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup.",
      "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup.",
      "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup.",
      "Pernyataan (1) SAJA cukup dan (2) SAJA cukup.",
      "Pernyataan (1) dan (2) BERSAMA-SAMA TIDAK cukup."
    ],
    "ans": 1,
    "exp": "Cek (1): |B − A| = 4 -> belum tahu siapa lebih tua. Cek (2): B − 5 = 2(A − 5). Karena 5 tahun lalu umur Andi A − 5 > 0, maka B − 5 = 2(A − 5) > A − 5 sehingga PASTI B > A! Jadi pernyataan (2) SAJA sudah cukup!"
  },
  {
    "id": "tiu_26",
    "subtest": "TIU",
    "topic": "Numerik · Kecukupan Data",
    "source": "Update TIU 2026 · Kecukupan Data",
    "q": "Berapakah luas persegi panjang ABCD?\n(1) Keliling persegi panjang ABCD adalah 36 cm.\n(2) Panjang AB adalah dua kali lebar BC.",
    "opts": [
      "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup.",
      "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup.",
      "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup.",
      "Pernyataan (1) SAJA cukup dan (2) SAJA cukup.",
      "Pernyataan (1) dan (2) BERSAMA-SAMA TIDAK cukup."
    ],
    "ans": 2,
    "exp": "(1) saja: 2(p+l)=36 -> p+l=18 (banyak pasangan). (2) saja: p=2l (tak ada nilai pasti). Bersama-sama: 3l=18 -> l=6, p=12, luas = 72 cm². Jadi butuh keduanya."
  },
  {
    "id": "tiu_27",
    "subtest": "TIU",
    "topic": "Numerik · Kecukupan Data",
    "source": "Update TIU 2026 · Kecukupan Data",
    "q": "Apakah bilangan bulat positif n habis dibagi 6?\n(1) n habis dibagi 2.\n(2) n habis dibagi 3.",
    "opts": [
      "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup.",
      "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup.",
      "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup.",
      "Pernyataan (1) SAJA cukup dan (2) SAJA cukup.",
      "Pernyataan (1) dan (2) BERSAMA-SAMA TIDAK cukup."
    ],
    "ans": 2,
    "exp": "Syarat suatu bilangan habis dibagi 6 adalah habis dibagi 2 DAN 3 (karena FPB(2,3)=1). Masing-masing saja tidak cukup (mis. 4 atau 9), tetapi keduanya bersama-sama pasti cukup."
  },
  {
    "id": "tiu_28",
    "subtest": "TIU",
    "topic": "Numerik · Kecukupan Data",
    "source": "Update TIU 2026 · Kecukupan Data",
    "q": "Berapakah nilai dari bilangan real x?\n(1) x² = 25\n(2) x > 0",
    "opts": [
      "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup.",
      "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup.",
      "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup.",
      "Pernyataan (1) SAJA cukup dan (2) SAJA cukup.",
      "Pernyataan (1) dan (2) BERSAMA-SAMA TIDAK cukup."
    ],
    "ans": 2,
    "exp": "Dari (1) saja, x bisa +5 atau −5 (belum tunggal). Dari (2) saja, x bisa bilangan positif apa pun. Bersama-sama, x pasti tunggal yaitu 5."
  },
  {
    "id": "tiu_29",
    "subtest": "TIU",
    "topic": "Numerik · Kecukupan Data",
    "source": "Update TIU 2026 · Kecukupan Data",
    "q": "Berapakah total skor SKD Rina?\n(1) Rata-rata skor TWK, TIU, dan TKP Rina adalah 145.\n(2) Skor TKP Rina adalah 195.",
    "opts": [
      "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup.",
      "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup.",
      "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup.",
      "Pernyataan (1) SAJA cukup dan (2) SAJA cukup.",
      "Pernyataan (1) dan (2) BERSAMA-SAMA TIDAK cukup."
    ],
    "ans": 0,
    "exp": "Total skor SKD = TWK + TIU + TKP = 3 × rata-rata = 3 × 145 = 435. Jadi pernyataan (1) SAJA sudah cukup!"
  },
  {
    "id": "tiu_30",
    "subtest": "TIU",
    "topic": "Figural · Penalaran Matriks",
    "source": "Update TIU 2026 · Matriks 3×3",
    "q": "Perhatikan pola matriks 3×3 di atas (bentuk dan arsir/warna berubah secara konsisten per baris dan kolom). Bangun apakah yang paling tepat mengisi kotak tanda tanya (?)?",
    "visual": "matrix_shape_fill",
    "opts": [
      "Persegi putih (garis tepi saja)",
      "Persegi bergaris miring (arsir sedang)",
      "Persegi hitam pekat (penuh)",
      "Lingkaran hitam pekat (penuh)",
      "Segitiga hitam pekat (penuh)"
    ],
    "ans": 2,
    "exp": "Pola baris: Baris 1 = Segitiga, Baris 2 = Lingkaran, Baris 3 = Persegi. Pola kolom (kiri ke kanan): Putih -> Arsir -> Hitam pekat. Maka sel kanan-bawah = Persegi hitam pekat."
  },
  {
    "id": "tiu_31",
    "subtest": "TIU",
    "topic": "Figural · Serial Rotasi",
    "source": "Kisi-Kisi TIU 2026 · Serial Gambar",
    "q": "Perhatikan deret rotasi panah 4 langkah di atas (berputar searah jarum jam sebesar 90° setiap langkah). Arah panah pada kotak ke-5 (?) yang benar adalah...",
    "visual": "serial_arrow_cw",
    "opts": [
      "Menunjuk ke Atas (↑)",
      "Menunjuk ke Kanan (→)",
      "Menunjuk ke Bawah (↓)",
      "Menunjuk ke Kiri (←)",
      "Menunjuk serong kanan atas (↗)"
    ],
    "ans": 0,
    "exp": "Langkah 1: Atas (↑), 2: Kanan (→), 3: Bawah (↓), 4: Kiri (←). Putar 90° searah jarum jam lagi -> kembali menunjuk ke Atas (↑)."
  },
  {
    "id": "tiu_32",
    "subtest": "TIU",
    "topic": "Figural · Penalaran Matriks",
    "source": "Update TIU 2026 · Matriks Jumlah Titik",
    "q": "Perhatikan matriks jumlah titik (dot) 3×3 di atas. Di setiap baris, jumlah titik pada kolom ketiga merupakan penjumlahan kolom pertama dan kedua. Berapa jumlah titik yang tepat untuk mengisi kotak (?)?",
    "visual": "matrix_dots_sum",
    "opts": [
      "4 titik",
      "5 titik",
      "6 titik",
      "7 titik",
      "8 titik"
    ],
    "ans": 3,
    "exp": "Baris 1: 1 + 2 = 3 titik. Baris 2: 2 + 3 = 5 titik. Baris 3: 3 + 4 = 7 titik."
  },
  {
    "id": "tiu_33",
    "subtest": "TIU",
    "topic": "Figural · Analogi Gambar",
    "source": "Kisi-Kisi TIU 2026 · Analogi Figural",
    "q": "Perhatikan pasangan gambar analogi di atas: Segitiga besar kosong berubah menjadi Segitiga kecil hitam pekat. Dengan pola transformasi yang sama, Lingkaran besar kosong akan berubah menjadi...",
    "visual": "analogy_scale_fill",
    "opts": [
      "Lingkaran besar hitam pekat",
      "Lingkaran kecil kosong",
      "Lingkaran kecil hitam pekat",
      "Persegi kecil hitam pekat",
      "Dua lingkaran besar kosong"
    ],
    "ans": 2,
    "exp": "Transformasi: bentuk tetap sama, ukuran mengecil, dan isi berubah dari kosong (putih) menjadi penuh (hitam). Maka Lingkaran besar kosong -> Lingkaran kecil hitam pekat."
  },
  {
    "id": "tiu_34",
    "subtest": "TIU",
    "topic": "Figural · Penalaran Matriks",
    "source": "Update TIU 2026 · Matriks Latin Square",
    "q": "Perhatikan matriks 3×3 di atas: setiap baris dan setiap kolom memuat tepat satu Segitiga, satu Lingkaran, dan satu Persegi tanpa pengulangan. Bangun apakah yang harus mengisi kotak (?)?",
    "visual": "matrix_latin_square",
    "opts": [
      "Segitiga",
      "Lingkaran",
      "Persegi",
      "Belah ketupat",
      "Segilima"
    ],
    "ans": 1,
    "exp": "Baris 3 sudah berisi Persegi (kolom 1) dan Segitiga (kolom 2). Kolom 3 sudah berisi Persegi (baris 1) dan Segitiga (baris 2). Maka satu-satunya yang belum ada adalah Lingkaran."
  },
  {
    "id": "tiu_35",
    "subtest": "TIU",
    "topic": "Figural · Serial Penambahan Sisi",
    "source": "Kisi-Kisi TIU 2026 · Serial Poligon",
    "q": "Perhatikan deret bangun datar di atas: jumlah sisi bertambah 1 pada setiap langkah (Segitiga -> Persegi -> Segilima -> ...). Bangun datar apakah yang tepat mengisi kotak ke-4 (?)?",
    "visual": "serial_polygon",
    "opts": [
      "Lingkaran",
      "Segienam (heksagon, 6 sisi)",
      "Segitujuh (heptagon, 7 sisi)",
      "Trapesium (4 sisi)",
      "Segidelapan (oktagon, 8 sisi)"
    ],
    "ans": 1,
    "exp": "Jumlah sisi: 3 (segitiga) -> 4 (persegi) -> 5 (segilima) -> 6 (segienam / heksagon)."
  }
];
