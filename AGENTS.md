# OpenCode Agent Instructions: Travel Palembang (Astro SSG)

## Aturan Komunikasi
- **Bahasa**: Selalu gunakan Bahasa Indonesia dalam semua respon, pesan, dan percakapan tanpa terkecuali.

## Project Info
- **Domain**: lincahtravel.web.id
- **Brand**: Lincah Travel (layanan travel door-to-door Sumatera Selatan)
- **Tagline**: "Cepat . Aman . Nyaman"

## Pengingat Penting
- **PRIORITAS UTAMA: Rencana Konten Blog 30 Hari (Optimasi AI Generatif)**:
  - Seluruh produksi artikel blog baru **WAJIB memprioritaskan dan mengacu pada file `RENCANA-KONTEN-AI-30-HARI.md`** di root project.
  - Kalender 30 hari ini disusun secara terukur dari hasil data riil AI Overviews Google Search Console (klaster durasi perjalanan "berapa jam", layanan kirim paket same-day, jemputan bandara direct ke daerah, dan komparasi moda/jalur).
  - **Peringatan Proaktif Bila Pengguna Mengubah/Menyimpang dari Plan**: Jika di sesi mana pun pengguna meminta membuat topik/ide baru di luar rencana, melompat urutan, atau mengubah arah topik, Agent **WAJIB secara tegas dan proaktif mengingatkan pengguna**:
    1. Tunjukkan nomor urut dan judul artikel yang seharusnya dikerjakan sesuai antrean di `RENCANA-KONTEN-AI-30-HARI.md`.
    2. Ingatkan tujuan optimasi AI Generatif Google dan pencegahan kanibalisasi kata kunci yang sudah dirancang di plan tersebut.
    3. Minta konfirmasi eksplisit pengguna: apakah ingin melanjutkan antrean artikel sesuai plan (rekomendasi), atau memang ada keputusan bisnis untuk merevisi/menggeser isi file `RENCANA-KONTEN-AI-30-HARI.md`.
  - Setiap artikel yang selesai dikerjakan wajib dipastikan kualitasnya (field `faq` di frontmatter tanpa JSON-LD `FAQPage`, 2 internal link wajib, lolos 2 tahap `pakar-entity-seo` -> `penulis-ahli`).
- **Aturan Wajib Anti-Duplikasi Artikel**: Sebelum memberi saran judul, ide topik, atau menulis artikel blog baru, Agent **WAJIB membaca/memindai daftar file nyata di `src/content/blog/`** secara langsung (bukan hanya mengandalkan catatan di markdown).
- **Peringatan Proaktif & Pencegahan Kanibalisasi Kata Kunci (Keyword Cannibalization)**:
  - Agent **WAJIB secara tegas dan proaktif mengingatkan pengguna** jika ide, outline, atau permintaan artikel baru berisiko memicu kanibalisasi kata kunci dengan artikel yang sudah ada.
  - **Prinsip Otoritas Tunggal (1 Rute = 1 Artikel Pilar Penumpang)**:
    - Setiap rute travel penumpang hanya boleh memiliki **satu artikel pilar utama** yang mencakup: ongkos, jadwal, durasi (berapa jam), jemputan bandara, dan armada door-to-door.
    - **DILARANG KERAS** membuat file artikel baru terpisah untuk hal-hal yang merupakan fitur/detail dari rute tersebut (misal: dilarang membuat artikel terpisah khusus "jadwal travel X", "travel X jemput bandara", "berapa jam ke X", atau "komparasi travel X vs kompetitor").
    - Jika ada ide, sudut pandang baru, atau data operasional tambahan seputar rute tersebut, Agent **WAJIB MENOLAK** pembuatan file baru dan mengarahkan untuk melakukan **REVAMP / ENRICHMENT** pada artikel pilar yang sudah ada.
  - **Protokol Pra-Penulisan (Gatekeeper Wajib Sebelum Menulis)**:
    - Sebelum menulis artikel blog baru, Agent **WAJIB** mengecek daftar file nyata via grep di `src/content/blog/` untuk kota tujuan terkait.
    - Jika sudah ada artikel pilar rute tersebut: **TOLAK** pembuatan artikel baru, tawarkan update artikel pilar.
    - Satu-satunya artikel rute kedua yang diizinkan untuk kota yang sama adalah **Artikel Jasa Kirim Paket Barang (Same-Day Cargo)**, dengan syarat mutlak: artikel paket dilarang menargetkan kata kunci penumpang/tiket travel dan wajib memberi backlink ke artikel pilar travel penumpang.
    - **Aturan Harga Kirim Paket (WAJIB)**: harga kirim paket **SAMA** dengan ongkos travel passenger reguler untuk rute yang sama. Syaratnya paket muat di bagasi dan **tidak melebihi satu bangku penumpang**. Tidak ada tarif per koli, per kilogram, atau per ukuran barang, tidak ada minimum charge, dan tidak ada biaya tambahan untuk pickup luar radius kota, antar ke pelosok, atau layanan malam. Artikel paket **DILARANG** menulis tabel tarif per koli/per kilogram/per kategori ukuran, **DILARANG** menyebut rumus volumetrik (P x L x T / 4.000 atau / 6.000) sebagai dasar tarif, dan **DILARANG** menulis ongkir paket yang berbeda dari tarif travel rute tersebut. Muatan yang melebihi satu bangku penumpang harus ditulis sebagai kondisi khusus yang dikonsultasikan ke admin (carter armada privat atau ekspedisi kargo dengan tarif terpisah). Lihat detail aturan di `SUMBER-PENGETAHUAN.md` bagian 4b.
  - **Aturan Penulisan Artikel Komparasi Multi-Rute / Round-Up (Misal: "Berapa Jam Tempuhnya")**:
    - Dilarang membuat heading H2 atau H3 yang menargetkan keyword komersial rute yang sudah punya artikel pilar.
    - Dilarang menduplikasi pertanyaan FAQ rute lain di dalam artikel komparasi agar FAQ tidak saling memakan di SERP Google.
    - Pembahasan rute yang sudah memiliki artikel pilar cukup ditulis ringkas (1-2 paragraf) sebagai rujukan pengantar dan wajib memberikan tautan internal (*anchor text*) ke artikel pilar rute bersangkutan.
- Saat diminta menulis, mengedit, atau memberi saran judul artikel blog, baca `src/content/blog/` and `SUMBER-PENGETAHUAN.md` (di root project) untuk data brand, rute, harga, armada, testimoni, frontmatter schema. Untuk detail geografi/koridor rute (daerah yang dilewati, junction, karakteristik jalur), baca juga `PENGETAHUAN-KORIDOR-RUTE.md` di root project.
- **Alur Kerja Wajib Penulisan Artikel (Dua Tahap Berjenjang)**:
  1. **Tahap 1 (Riset Keyword & Entity Mapping)**: Agent **WAJIB** menjalankan skill **`pakar-entity-seo`** terlebih dahulu untuk mengekstraksi target keyword (LSI/long-tail), memetakan entitas semantik (Knowledge Graph/Schema.org), serta merancang outline berbasis E-E-A-T dan konteks lokal.
  2. **Tahap 2 (Eksekusi Penulisan)**: Hasil dari Tahap 1 kemudian diteruskan ke skill **`penulis-ahli`** untuk mengeksekusi penulisan artikel (menggabungkan humanizer, SEO/GEO 2026, dan konten non-komoditas dalam satu pass tanpa ciri khas teks AI).
- **Aturan Penyisipan Keyword**: Saat menulis artikel blog baru, wajib menyelipkan kata kunci rute (seperti "travel [asal] [tujuan]" atau "travel [asal] ke [tujuan]") secara natural di dalam body tulisan (bukan di dalam heading atau properti frontmatter seperti pengantar/kesimpulan), agar dapat diproses oleh mekanisme internal link otomatis.
- **Kewajiban FAQ per Artikel (Penting untuk E-E-A-T)**: **Setiap artikel blog baru WAJIB menyertakan FAQ** yang di-render terlihat di halaman. `FAQPage` JSON-LD DILARANG ditambahkan. Aturan teknis & format:
  1. FAQ ditulis sebagai array `faq` di frontmatter artikel dengan skema: `faq: [{ q: "...", a: "..." }, ...]` (sudah didukung di `src/content.config.ts` dan dirender otomatis oleh `src/pages/blog/[slug].astro` — tidak perlu menyisipkan HTML manual).
  2. Minimal **3 pasang pertanyaan & jawaban** (disarankan 4-6) yang relevan dengan *search intent* artikel (tarif/ongkos, jadwal, durasi, titik jemput/turun, perbedaan layanan, cara pesan, dll).
  3. Pertanyaan harus natural (gaya bahasa pencari) dan jawaban informatif, bukan duplikat kalimat dari body. Hindari *thin content*.
  4. Jangan menulis blok FAQ manual di body markdown (mis. pakai heading `###` lalu `**Q:**`), cukup isi field `faq` di frontmatter — komponen halaman akan menampilkannya beserta schema.
  5. Untuk artikel lama yang di-revamp, tambahkan `faq` ke frontmatter bila belum ada guna memperkuat otoritas halaman.
- **Arah Autolink Internal (PENTING — ke Artikel Blog, bukan Landing Page)**: Google bersikeras mengindeks artikel blog (`/blog/<slug>`), bukan halaman rute (`/[from]/[to]`). Agar *link equity* tidak "jatuh" ke halaman yang tidak terindeks, autolink otomatis di `src/utils/internalLinks.ts` **dialihkan ke artikel blog** via pemetaan eksplisit `ROUTE_BLOG_MAP` (`routeKey` → `/blog/<slug>`). Aturan main:
  1. Setiap artikel rute baru **WAJIB** didaftarkan di `ROUTE_BLOG_MAP` (baik arah `palembang-[kota]` maupun `[kota]-palembang`) agar autolink rute mengarah ke artikel tersebut, bukan ke landing page.
  2. `routeKey` = `${slugify(from)}-${slugify(to)}` (slugify = lowercase, spasi→`-`, hapus `()`). Contoh: `from=palembang, to=muara beliti` → `palembang-muara-beliti`.
  3. Jika suatu rute belum punya artikel blog, autolink akan **fallback** ke `/[from]/[to]` (landing page). Jangan memaksakan slug yang belum ada (risiko link 404).
  4. Nilai `url` di map harus persis sama dengan `slug` frontmatter artikel (tanpa `/blog/` di awal penulisan map, sudah ditambahkan otomatis) — selalu cross-check dengan `grep "^slug:" src/content/blog/*.md` sebelum commit.
  5. Setelah menambah artikel rute, jalankan `npm run build` untuk memastikan tidak ada slug hantu.
- **Variasi Judul Artikel Rute (Hindari Pola Monoton)**: `judul_seo` (yang menjadi H1 & meta title) untuk artikel rute **tidak boleh selalu** berawalan "Panduan Lengkap Travel ...". Buat bervariasi antar rute agar tidak terkesan templated/duplikat di mata Google. Contoh variasi yang diperbolehkan (pilih satu yang paling pas dengan angle artikel):
  1. **Ongkos Travel [Asal] [Tujuan] ...** — fokus harga, mis. "Ongkos Travel Palembang Muara Beliti Jadwal dan Rute Lintas Tengah".
  2. **Harga Travel [Asal] [Tujuan] ...** — mis. "Harga Travel Palembang Talang Padang Jadwal dan Rute via Tol Trans Sumatera".
  3. **Jadwal Travel [Asal] [Tujuan] ...** — fokus jadwal/keberangkatan.
  4. **Travel [Asal] [Tujuan] [Keunikan/Angle]** — mis. "... Paling Nyaman", "... Door to Door Terbaik 2026", "... untuk Perjalanan Dinas".
  Pastikan tetap mengandung elemen penting (nama rute, dan minimal salah satu dari: harga/ongkos, jadwal, atau rute) untuk kekuatan SEO, panjang maksimal 12 kata tanpa titik dua (sesuai `SUMBER-PENGETAHUAN.md`).
- **Kewajiban Dua Anchor per Artikel (Internal Link)**: Setiap artikel blog baru wajib memuat minimal 2 tautan internal dengan anchor text sebagai berikut:
  1. **Anchor rute**: frasa "travel [asal] [tujuan]" (misal "travel palembang lahat") — diproses otomatis oleh `src/utils/internalLinks.ts` yang akan mengarahkan ke **artikel blog rute terkait** (via `ROUTE_BLOG_MAP`), atau *fallback* ke halaman rute `/[from]/[to]` bila rute belum punya artikel.
  2. **Anchor merek/homepage**: frasa "travel palembang" (tanpa kota tujuan) yang mengarah ke homepage (`/`), diproses otomatis oleh `src/utils/internalLinks.ts` (keyword `travel palembang` sudah terdaftar di util tersebut).
  Kedua frasa harus muncul natural di body artikel (bukan di heading atau frontmatter). Pastikan "travel palembang" berdiri sendiri (tidak langsung diikuti nama kota tujuan) agar tidak tertelan oleh anchor rute yang lebih panjang.
- **Kepatuhan Terhadap Kebijakan Google Spam Update**:
  - Dilarang membuat konten duplikat massal (*scaled content abuse*) dengan struktur tulisan yang identik untuk rute-rute berbeda. Setiap artikel harus memiliki variasi informasi yang khas dan spesifik lokal.
  - Hindari kanibalisasi kata kunci atau pembuatan halaman berlebihan (*doorway pages*) hanya untuk memanipulasi peringkat pencarian.

## Konten Video (Pabrik Konten UGC Flash - `konten-video/`)
- Saat diminta membuat **ide/naskah video UGC super singkat (short/reels/tiktok, 12–18 detik, 2–3 klip @ 6 detik)** Lincah Travel, baca dan ikuti panduan di:
  1. **`konten-video/PROMPT_PABRIK_KONTEN.md`** — master system prompt & workflow 2 tahap (UGC Flash, gaya rekaman HP organik).
  2. **`konten-video/STRATEGI_KONTEN.md`** — 8 katalog angle UGC & formula 3 klip (Hook -> Bukti -> CTA).
  3. **`konten-video/DAFTAR_RUTE.md`** — daftar rute resmi (hanya buat konten untuk rute terdaftar).
  4. **`konten-video/published_videos.json`** — riwayat video agar tidak duplikasi.
  5. **`konten-video/TEMPLATE_PRODUKSI.md`** — template naskah UGC & image prompt Google Flow per klip.
- **Wajib** memakai skill **`penulis-ahli`** untuk teks overlay, caption, dan narasi UGC agar natural dan bebas dari kesan buatan AI.
- **Wajib** mencatat setiap video yang diproduksi ke `konten-video/published_videos.json`.

## Tech Stack
- **Framework**: Astro v6 (Static Site Generation)
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite`
- **Components**: Mix of `.astro` (static) and React `.tsx` (interactive islands)
- **Data**: Content Layer API (Markdown files in `src/content/`)

## Key Commands
- `npm run dev`: Start Astro dev server
- `npm run build`: Build static site to `dist/` (dijalankan setelah gerbang `tarif:cek`)
- `npm run lint`: Run TypeScript type checking
- `npm run tarif:terapkan`: Selaraskan seluruh harga dari `src/data/tarif.json` (lihat bagian Tarif)
- `npm run tarif:lapor`: Daftar nominal yang tidak bisa diputuskan otomatis
- `npm run tarif:bangun`: Bangun ulang `src/data/tarif.json` dari berkas rute + llms

## Tarif: Sumber Tunggal `src/data/tarif.json` (WAJIB)

Harga rute **tidak lagi diubah manual satu per satu**. Jika pemilik meminta
perubahan harga (mis. "naikkan harga Sekayu jadi 175 ribu"), ikuti prosedur
berikut persis, jangan mengedit artikel atau berkas rute secara manual.

### Prosedur wajib saat diminta mengubah harga

1. **Temukan slug koridor.** Baca `src/data/tarif.json`, cocokkan `nama` atau
   `label` dengan kota yang diminta. Slug adalah kunci `koridor.<slug>`
   (mis. `sekayu`, `batu-marta`, `pelabuhan-tanjung-api-api`). Bila kota tidak
   ada, laporkan bahwa rute itu belum terdaftar; jangan mengarang.
2. **Ubah satu nilai.** Ubah hanya `koridor.<slug>.harga` menjadi angka baru
   (tanpa titik, tanpa "Rp", mis. `175000`). Satu entri mewakili **dua arah**
   (pergi dan balik), jadi jangan mengubahnya dua kali.
3. **Jalankan `npm run tarif:terapkan`.** Skrip menyelaraskan:
   - `price:` dan seluruh nominal di `src/content/rute/*.md` (kedua arah)
   - prosa dan baris tabel di `src/content/blog/*.md`
   - blok katalog di `public/llms.txt` dan `public/llms-full.txt`
   - tabel harga di `SUMBER-PENGETAHUAN.md`
   - `priceRange` di `tentang-kami.astro` dan tarif di `kontak.astro`
4. **Jalankan `npm run tarif:lapor`.** Bila ada nominal yang tidak bisa
   diputuskan otomatis, periksa daftarnya. Perbaiki manual hanya baris yang
   memang tarif rute tersebut; jangan menyentuh nominal non-rute.
5. **Jalankan `npm run build` dan `python3 ../_workflow/cek_tautan.py --id 9`.**
   `prebuild` menjalankan `tarif.mjs --cek`, sehingga build (dan otomatis
   `ship.py`) **gagal** bila JSON diubah tetapi belum diterapkan. Tidak perlu
   mengubah `_workflow/ship.py`.
6. **Laporkan** slug, harga lama, harga baru, jumlah berkas yang berubah, dan
   sisa nominal manual. **Jangan commit, push, atau deploy** kecuali diminta
   terpisah.

### Aturan teknis yang perlu dipahami agent

- **Jangan pernah mengedit `price:` di `src/content/rute/*.md` manual.** Nilai
  itu cermin dari JSON dan akan ditimpa/diblokir oleh gerbang `tarif:cek`.
- **Harga jemputan Bandara SMB II** = harga rute + `bandaraTambahan`
  (saat ini 50000). Ubah `bandaraTambahan` di JSON bila kebijakan berubah;
  skrip menyesuaikan angka bandara di artikel dan llms-full.
- **Kunci penggantian** adalah harga yang sedang tertulis di berkas rute
  (bukan `git HEAD`). Efeknya, mengubah `tarif.json` dua kali tanpa commit
  tetap benar; tidak ada angka lama yang tertinggal.
- Sebuah nominal hanya disentuh bila nilainya sama dengan harga rute itu dan
  baris/tabelnya menyebut koridor tersebut, atau artikel itu memang artikel
  rute tersebut (dari `from`/`to` frontmatter, atau slug artikel). Nominal lain
  (tarif tol, BBM, kereta, hotel, paket kilat, carter) tidak tersentuh.
- Untuk rute baru: tambahkan berkas di `src/content/rute/`, lalu jalankan
  `npm run tarif:bangun` untuk memperbarui `tarif.json` (idempoten), kemudian
  `npm run tarif:terapkan`.
- **Artikel riwayat harga** (pengumuman perubahan tarif) memuat nominal lama
  sebagai fakta sejarah, mis. "dari Rp 180.000 menjadi Rp 160.000". Beri
  `riwayatHarga: true` di frontmatter agar `tarif.mjs` melewatinya. Tanpa flag
  itu, skrip akan menimpa nominal lama dan merusak makna artikel. Contoh:
  `src/content/blog/2026-12-20-penyesuaian-tarif-11-rute-travel-palembang.md`.

**Layanan import** di `src/lib/tarif.ts`:
- `koridor`, `koridorPalembang` — data rute dari JSON
- `rupiah(nilai)`, `angka(nilai)` — format "Rp 160.000" / "160.000"
- `cariKoridor('sekayu')`, `hargaBandara(nilai)`, `rentangHarga()`

**Tabel harga otomatis di artikel.** Jangan menulis tabel harga rute manual.
Tulis penanda di markdown dan tabel dirender saat build dari `tarif.json`:

```
<!--tarif tabel-->                                  seluruh rute, urut harga
<!--tarif grup="sumsel-selatan"-->                  satu grup
<!--tarif hanya="sekayu,baturaja" kolom="lengkap"--> rute tertentu + kolom jadwal
<!--tarif urut="nama"-->                            urut nama
```

Penanda diproses `src/lib/tarifTabel.ts` lewat `BlogContent.astro`. Tabel
campuran (yang memuat kolom jarak, armada, atau perbandingan kereta) tetap
ditulis manual; angkanya diselaraskan otomatis oleh `tarif:terapkan`.

Aturan: jangan pernah mengedit `price:` di berkas rute secara manual. Ubah
`tarif.json` lalu jalankan `npm run tarif:terapkan`.

## Project Conventions
- **Dynamic Routing**: Routes are generated from `src/content/rute/*.md` using `[from]/[to].astro`.
- **URL Structure**: 
  - `/travel` (Harga & Rute)
  - `/rental` (Rental Mobil)
  - `/ride-sharing` (Travel Searah / Ride Sharing lintas Sumatera - Jawa)
  - `/blog` (Index)
  - `/blog/[slug]` (Detail Single Blog)
- **Blog Layout**: Single blog pages (`/blog/[slug]`) utilize an `8/4 grid layout` with the main content taking `col-span-8` and the sidebar taking `col-span-4`. The sidebar includes `SidebarCTA` and `BlogTOC`. Article content (`<article>`) uses transparent background to blend with the page. Featured image from `image_url` is displayed below breadcrumbs, followed by `title` as H2 heading. The hero section uses `judul_seo` as H1.
- **Blog Typography**: Global styles for blog content (h2, h3, p, ul, ol, table, blockquote, etc.) are defined in `src/index.css` using the `.blog-content` class.
- **Route Body Content**: Route markdown files (`src/content/rute/*.md`) can have body content after frontmatter. Rendered in `[from]/[to].astro` via `await render(entry)` → `<Content />`, styled with `.route-content` class in `src/index.css`.
- **RoutesPrices `showMainRoutes`**: Component accepts `showMainRoutes` prop (default `true`). Set to `false` on `/travel` page to hide the "Rute Utama Unggulan" cards section.
- **Content Config**: Use `src/content.config.ts` (Astro v6 format with `loader: glob`).
- **City Names**: Stored as **lowercase** in Markdown frontmatter (`from`, `to`). Frontend display uses a capitalization helper.
- **Judul Rute Khusus**: Field opsional `judul` di `src/content/rute/*.md` menimpa pola bawaan "Travel {from} ke {to}" untuk H1, `<title>`, breadcrumb, dan nama schema Product/Breadcrumb. URL tetap mengikuti `from`/`to`. Dipakai contohnya oleh rute Palembang-Batu Marta (`judul: Travel Palembang Batu Marta Unit 2`).
- **WhatsApp Integration**: Use `ADMIN_WA = '6281369231893'` for all call-to-actions.
- **Interactivity**: Use `client:load` on React components (Navbar, RoutesPrices, FAQ, Hero) to ensure they function as islands.
- **Slugification**: For city data lookup, use: `.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '')`.
- **SEO**: Implement JSON-LD Schemas (`BreadcrumbList`, `Product`, `Offer`, `Organization`, `WebSite`, `BlogPosting`) and Open Graph meta tags on key pages (`[from]/[to].astro` and `blog/[slug].astro`).

## Content Collections (src/content/)
Semua data dinamis disimpan dalam Markdown, didefinisikan di `src/content.config.ts`:
1. **`rute`**: `from`, `to` (lowercase), `judul` (opsional, judul tampilan khusus H1/meta title per rute), `price`, `duration`, `departureTimes`, `type` (`utama`|`semua`), `distance`, `description`, `img`.
2. **`blog`**: `title`, `judul_seo`, `slug`, `description`, `pubDate`, `updatedDate?`, `draft`, `author`, `image_url`, `kategori` (`rute`|`armada`|`tips`|`lokal`), `pengantar`, `kesimpulan`, `tags`, `faq`. Simpan artikel langsung di `src/content/blog/` (tanpa subfolder), nama file `YYYY-MM-DD-slug.md`.
   - Field opsional `from`/`to` menautkan artikel ke rute di koleksi `rute`.
   - Field opsional `rideSearah: true` menandai artikel rute lintas pulau (Jakarta, Bandung, Medan, dll.) yang memakai layanan `/ride-sharing`. Flag ini memunculkan tombol `NebengButton` (label "Cari Unit Searah") di bawah pengantar artikel. Jangan dipakai untuk rute reguler Sumsel.
3. **`city_images`**: Pemetaan gambar kota (prioritas: mapping → route `img` → Unsplash).
4. **`hotels`**: `city`, `items: [{ name, image, address, phone }]`.
5. **`public_transport`**: bandara → `flight`, stasiun → `train`, terminal → `directions_bus`, pelabuhan → `directions_boat`.
6. **`districts`**: `city`, `items: ["district-1", ...]`.
7. **Lainnya**: `vehicles`, `testimonials`, `faq`.

## Status Draft dan Tanggal Terbit (WAJIB)

- Field `draft` (boolean, default `false`) ada di schema `blog`. Artikel yang ditulis tetapi belum waktunya tayang disimpan dengan `draft: true`.
- Semua halaman dan komponen yang menampilkan artikel **WAJIB** memakai helper `getPublishedPosts()` dan `sortPostsDesc()` dari `src/lib/blog.ts`, bukan `getCollection('blog')` langsung. Ini mencakup `src/pages/blog/[slug].astro`, `src/pages/blog/index.astro`, `src/pages/index.astro`, `OtherPosts.astro`, `SidebarLatestPosts.astro`, `SidebarSimilarPosts.astro`, dan `SidebarPopularTags.astro`. Tanpa helper, draft akan bocor ke build, sitemap, beranda, dan sidebar.
- `pubDate` **tidak** dipakai untuk menyaring. Tanggal hanya label yang tampil di halaman.
- Artikel diterbitkan satu per hari lewat:
  ```bash
  python3 _workflow/terbit.py daftar --site lincahtravel.web.id
  python3 _workflow/terbit.py terbit --site lincahtravel.web.id
  ```
  Perintah ini menyetel `draft: false` dan `pubDate` ke **tanggal hari ini**, bukan tanggal rencana. Kalau seharinya terlewat, artikel yang tertunda tetap bertanggal hari saat benar-benar diterbitkan. Jangan mengubah `draft` manual.
- `public/llms.txt` dan `public/llms-full.txt` adalah berkas statis yang dirawat manual, bukan hasil build. Jangan menambahkan slug artikel ke indeks di dalamnya sebelum artikel itu benar-benar terbit, karena berkas ini selalu tersaji ke publik tanpa penyaring draft.

## UI Components (`src/components/`)
- `Hero.tsx`: Route selector; jika rute dipilih tombol berubah menjadi "PESAN TRAVEL" (link WhatsApp).
- `HowToBook.astro`: Alur booking 4 langkah.
- `HotelsList.astro`, `PublicTransportList.astro`, `DistrictList.astro`: data per kota.
- `OtherRoutes.astro` / `OtherPosts.astro`: navigasi sidebar rute / artikel.
- `BlogTOC.astro`: daftar isi (h2 headings) sidebar.
- `RideSharingForm.tsx`: Form permintaan travel searah (autocomplete kota koridor
  Sumatera-Jawa, query params `?asal=&tujuan=&layanan=`, rangkai pesan WhatsApp).
- `NebengButton.astro`: Kartu CTA bergaya `SidebarCTA` (label "Cari Unit
  Searah" + tautan "Tanya admin via WhatsApp") di bawah pengantar artikel
  rute lintas pulau. Tautannya membawa `?asal=&tujuan=#form-ride-sharing`
  supaya halaman tujuan langsung menggulir ke form. Muncul otomatis bila
  frontmatter artikel memakai `rideSearah: true`. Di artikel bertanda itu,
  `SidebarCTA` booking sengaja tidak dirender.
- `MobileBottomNav.astro`: bilah tombol bawah mobile. Prop `mode`
  (`booking` bawaan, `nebeng`) menentukan label dan aksi; `Layout`
  meneruskannya lewat prop `bottomNavMode`. Halaman `/ride-sharing` memakai
  `nebeng` sehingga tombolnya menggulir ke `#form-ride-sharing`.
- `SidebarCTA.astro`: CTA sticky reusable.
- `FloatingWhatsApp.astro`: tombol WA melayang (z-index 9999).
- `RelatedPosts.astro`: kartu artikel terkait horizontal.
- `RouteTicketPopup.astro`: popup tiket untuk halaman rute + link WA auto.
- `RoutesPrices.tsx`: selector & tabel harga di `/`, `/travel`, `/[from]/`.

## Operational Gotchas
- **Safe Data Fetching**: selalu `.catch(() => null)` saat `getEntry` untuk data kota agar build tidak gagal.
- **Tailwind v4**: gunakan `@tailwindcss/vite`, bukan postcss.
- **Windows Paths**: gunakan forward slash untuk import Astro.
- **Permalink Redirects (301)**: `/travel/from-to/` lama diarahkan ke `/{from}/{to}` via `public/_redirects`. Semua URL TANPA trailing slash (`trailingSlash: 'never'`, `build.format: 'file'`); `_redirects` otomatis 301 dari URL ber-trailing slash lama.
- **404 Page**: `src/pages/404.astro` dengan countdown 5 detik sebelum redirect ke homepage.

## Git Commit & Push Gotchas
- **ATURAN MUTLAK INSTRUKSI COMMIT & PUSH (WAJIB DIPATUHI)**:
  - **Dilarang keras melakukan commit, push, atau memicu trigger deploy ke GitHub ataupun Netlify tanpa instruksi eksplisit dari pengguna.**
  - Agent **TIDAK BOLEH** berinisiatif sendiri melakukan `git commit` maupun `git push`. Setelah pekerjaan/perubahan selesai, selalu laporkan hasilnya terlebih dahulu dan tunggu pengguna menginstruksikan untuk commit & push.
- **Output git tidak standar / tampil aneh**: Perintah `git status` di environment ini bisa mengembalikan format kustom (mis. `* master`, `~ Modified: 4 files`, atau `clean — nothing to commit`) yang BUKAN output git vanilla. Jangan percaya begitu saja pada ringkasan tersebut. Selalu verifikasi state sebenarnya dengan perintah eksplisit:
  - `git ls-files --others --exclude-standard` (cek file untracked/baru)
  - `git ls-files --deleted` (cek file terhapus)
  - `git diff --name-only` (cek file modified)
  - `git diff --cached --name-only` (cek yang sudah di-stage)
- **Jangan `git add .` atau `git add -A` secara buta**: Selalu stage file satu per satu atau per kelompok yang relevan dengan perubahan fitur. Di sesi ini ditemukan `adminapp/pack.zip` ikut terdeteksi sebagai *deleted* padahal BUKAN bagian dari perubahan kita (sudah tidak ada di working tree, besar kemungkinan terhapus oleh proses lain/build). Men-stage dan commit file tidak terkait berisiko menghapus aset `adminapp` secara tidak sengaja.
- **Cara menyelesaikan masalah saat commit & push**:
  1. Jalankan perintah verifikasi state di atas (bukan hanya `git status`) untuk memetakan file baru/modified/deleted.
  2. Pisahkan file milik perubahan kita dari file tidak terkait (mis. `adminapp/pack.zip`). Exclude file tidak terkait dari staging.
  3. Stage hanya file relevan: `git add <file1> <file2> ...` (hindari `.` atau `-A`).
  4. Commit dengan pesan yang merangkum perubahan (`git commit -m "..."`).
  5. Push ke remote: `git push`. Pastikan branch target benar (default `master`).
  6. Verifikasi hasil: `git log --oneline -3` dan cek output push (`<hash> master -> master`).
- **Build dulu sebelum commit bila menyentuh kode/komponen**: Jalankan `npm run build` untuk memastikan tidak ada error (EXIT CODE 0) sebelum meng-commit perubahan frontend, agar tidak mem-push kode yang gagal build.

---

## Deployment Target

- **Platform:** Netlify (CI/CD via GitHub)
- **Target Path:** `https://github.com/boimthinks/lincah.git`
- **Catatan & Metode:** Deploy via git commit & push origin main. JANGAN gunakan skill cpanel-domainesia!

---

## Standar Wajib Artikel dan Draft (rujukan AGENTS.md induk)

Berlaku untuk semua artikel dan draft di project ini. Rujukan lengkap:
`AGENTS.md` induk bagian `Standar Wajib Artikel dan Draft`.

- Draft baru wajib `draft: true`; jangan ubah manual, terbitkan lewat
  `python3 _workflow/terbit.py terbit --site lincahtravel.web.id`.
- Judul SEO 50-60 karakter, description/meta 110-160 karakter, tanpa em dash,
  en dash, emoji, atau pola AI. Semua fakta dari `SUMBER-PENGETAHUAN.md` dam
  `src/data/tarif.json` (sumber tunggal tarif).
- Gambar lokal `.webp` dengan nama file = slug artikel; `imgPrompt` bahasa
  Inggris satu paragraf.
- Artikel pilar (>=600 kata, intent komersial) wajib punya minimal satu tabel
  komparasi markdown (3-4 kolom, baris `|---|`) dan blok FAQ minimal 3
  pertanyaan (disarankan 4-6) sejak tahap draft, bukan menunggu terbit.
- FAQ project ini: frontmatter `faq` array `{ q, a }` minimal 3 butir
  (disarankan 4-6), dirender otomatis di halaman blog. Jangan menulis FAQ
  manual di body bila frontmatter sudah tersedia. `FAQPage` JSON-LD DILARANG
  ditambahkan.
- Audit wajib sebelum draft dianggap selesai (dari folder induk):
  `python3 _workflow/audit_pilar.py --draft --site lincahtravel.web.id --rinci`,
  `python3 _workflow/audit_teknis.py --site lincahtravel.web.id --rinci`,
  `python3 _workflow/cek_tautan.py --site lincahtravel.web.id`,
  `python3 _workflow/status.py --stok`. Wajib 0 kurang tabel/FAQ, 0 judul
  kembar, 0 judul/description di luar rentang, 0 tautan internal rusak.
  Gambar yang belum ada dicatat menunggu Fase B.
- Wajib lolos enam butir Gerbang Kepatuhan Spam Google di `AGENTS.md` induk.
