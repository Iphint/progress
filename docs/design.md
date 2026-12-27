# Design System — CPNS 2026 Study Desk (`design.md`)

Sistem desain antarmuka untuk **CPNS 2026 Study & Tryout Tracker** (Muhammad Arifin — Pranata Komputer Ahli Pertama, Kementerian Hukum · Kantor Wilayah).  
Seluruh aturan di bawah ini diselaraskan penuh dengan [anti-ai-slop.md](./anti-ai-slop.md): **nol default indigo, nol gradien hero, nol emoji ikon, nol kartu bulat bergaris samping, tipografi display serif, nol raw hex di luar `:root`, dan penggunaan `var(--accent)` dibatasi maksimal 2 titik fokus per layar.**

---

## 1. Arah Estetika ("Editorial Study Desk")

- **Karakter:** Meja belajar & lembar ujian editorial — hangat, presisi, tenang, dan berwibawa (*warm archival paper + crisp ink + deep vermilion seal accent*).
- **80% Pola Terbukti + 20% Ciri Khas Produk:**
  - **80%:** Sidebar navigasi tetap (`252px`), tabel skor tabular, form *collapsible*, dan kontrol terstruktur.
  - **20% Jiwa Produk:**
    1. **Tipografi Editorial Serif** (`--font-display`) pada judul `h1`/`h2`, angka KPI besar, dan jam timer CAT.
    2. **Palet Kertas Hangat + Tinta Gelap + Aksen Merah Stempel (*Vermilion*)** `#B43E28` yang sangat hemat dipakai (maks. 2 elemen terlihat per layar).
    3. **Alternating Density:** Pita jadwal tipis (*tight ribbon*) → kartu ledger KPI menyatu dengan pembatas vertikal → ruang kerja 2 kolom lega.
    4. **Keyboard Navigation (`1`–`6`)** langsung dari sidebar lengkap dengan petunjuk `<kbd>` halus serta *micro-press* tombol `1px`.

---

## 2. Sistem Warna (Strictly inside `:root`)

> **Aturan Keras:** Dilarang menulis kode warna hex mentah di luar `css/tokens.css`. Seluruh CSS komponen, HTML, dan SVG chart wajib membaca variabel CSS.

### Light Mode (Warm Archival Paper — Default)
| Token | Hex | Kegunaan |
|---|---|---|
| `--bg-canvas` | `#F7F6F2` | Latar utama kertas hangat |
| `--bg-sidebar` | `#F2F0EA` | Latar sidebar kiri (sedikit lebih teduh agar kontras alami) |
| `--bg-surface` | `#FFFFFF` | Permukaan kartu utama, tabel, dan input |
| `--bg-subtle` | `#ECEAE3` | Hover, baris aktif sidebar, pill netral |
| `--border` | `#E2DFD5` | Garis pemisah tipis (*hairline 1px*) |
| `--border-strong` | `#CBC6B8` | Garis fokus/hover |
| `--text-primary` | `#161614` | Tinta utama (judul, angka, teks primer) |
| `--text-secondary` | `#52504A` | Teks isi & label |
| `--text-muted` | `#8A867C` | Metadata, tanggal, shortcut `<kbd>` |
| `--ink-solid` | `#1C1B18` | Tombol aktif netral, progress bar utama, fase aktif |
| `--ink-solid-text` | `#FAF9F5` | Teks di atas `--ink-solid` |
| `--accent` | `#B43E28` | **Deep Vermilion** — maksimal **2 titik fokus per layar** (tombol aksi utama & angka H-SKD) |
| `--accent-hover` | `#993220` | Hover tombol aksi utama |
| `--accent-soft` | `#F9EBE8` | Latar tipis aksen (hanya bila diperlukan) |

### Dark Mode (`[data-theme="dark"]` — Warm Obsidian)
| Token | Hex | Kegunaan |
|---|---|---|
| `--bg-canvas` | `#111110` | Latar utama gelap hangat |
| `--bg-sidebar` | `#161614` | Sidebar gelap |
| `--bg-surface` | `#1A1A17` | Kartu & permukaan |
| `--bg-subtle` | `#24231F` | Hover, pill netral, baris aktif |
| `--border` | `#2B2A25` | Garis pemisah |
| `--text-primary` | `#F3F1EA` | Teks utama |
| `--text-secondary` | `#B5B1A6` | Teks sekunder |
| `--text-muted` | `#7A766C` | Metadata |
| `--ink-solid` | `#ECEAE3` | Tombol/progress kontras tinggi |
| `--ink-solid-text` | `#141412` | Teks di atas `--ink-solid` |
| `--accent` | `#D9624A` | Vermilion hangat untuk kontras gelap |
| `--accent-hover` | `#E57660` | Hover tombol utama gelap |

### Warna Semantik & Chart (Khusus Makna Data)
- `--success`: `#1F6F50` (dark `#34A879`) — Lulus PG, Target 445+, Status *Kuasai*.
- `--warning`: `#A86414` (dark `#E29E3B`) — Mendekati target, Status *Paham*.
- `--danger`: `#B42318` (dark `#F0645A`) — Gugur PG, Hapus/Reset.
- `--chart-total`: `#1C1B18` (dark `#F3F1EA`) · `--chart-tkp`: `#1F6F50` · `--chart-tiu`: `#235789` · `--chart-twk`: `#A86414`.

---

## 3. Tipografi

| Token | Font Stack | Penggunaan |
|---|---|---|
| `--font-display` | `"Iowan Old Style", "New York", Georgia, "Times New Roman", serif` | `h1`, `h2`, angka KPI utama, angka Timer CAT |
| `--font-sans` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif` | Navigasi, body copy, tabel, formulir, tombol |
| `--font-mono` | `ui-monospace, "SF Mono", Menlo, monospace` | Shortcut `<kbd>`, tanggal ISO, nomor paket TO |

---

## 4. Aturan Komponen Anti-Slop

1. **Zero Left-Border Rounded Cards:** Daftar Auto-Review, Error Log, dan strategi waktu tidak memakai `border-radius` + `border-left` berwarna. Gunakan **titik status 7px (`.status-dot`)** di samping label pada baris flat dengan *hairline border*.
2. **Monoline SVG Icons Only:** Ikon sidebar & tombol memakai SVG 1.7px stroke `currentColor` — tanpa emoji.
3. **Landmark `data-od-id`:** Setiap bagian utama halaman dilengkapi atribut `data-od-id` unik untuk keterlacakan & review.
4. **Hemat Aksen (`≤ 2` per layar):** Progress bar, fase aktif, badge jumlah, dan navigasi aktif menggunakan skala **Ink & Stone** (`--ink-solid` / `--bg-subtle`), sehingga saat mata melihat warna **Vermilion (`--accent`)**, pengguna langsung tahu di mana aksi utama atau tenggat terpenting berada.
