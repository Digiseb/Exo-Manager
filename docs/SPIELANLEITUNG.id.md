# Exo-Manager – Panduan Permainan dan Dokumentasi

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · **Bahasa Indonesia** · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Panduan ini menjelaskan cara bermain Exo-Manager, aturan yang berlaku, dan cara antarmuka disusun.

![Gambar sampul: Koloni malam di Kepler-442 b](../images/titelbild.jpg)

## 1. Tujuan permainan

Kamu memimpin sebuah koloni di planet asing. Melawan kelaparan, kekurangan air, kekurangan oksigen, kekurangan daya, penyakit, dan hewan liar, permukimanmu tumbuh dari ronde ke ronde.

- **Kampanye:** tiga misi yang terbuka satu per satu.
  - **Pendaratan** (tutorial): target 60 penduduk, pengenalan singkat tentang medan, endapan, dan sambungan.
  - **Terobosan:** target 75 penduduk, mulai dengan bangunan siap pakai dan pagar.
  - **Ketahanan:** target 90 penduduk, koloni besar dalam kondisi berat.
- **Permainan bebas:** sandbox tanpa target misi. Mulai 100 penduduk target dianggap tercapai, tetapi kamu tetap bisa membangun.
- **Multipemain:** 2–4 pemain di satu planet bersama. Jumlah ronde ditentukan mode permainan (Cepat 8, Standar 16, Sulit 24) Setelah itu kalian bermain bersama, dan tidak ada satu pemenang.

Misi dimenangkan begitu target populasi tercapai. Misi gagal bila tidak ada lagi penduduk yang hidup.

## 2. Halaman awal

Layar awal terbuka dengan "Selamat Datang" kecil. Kemudian pilih bahasa Anda dengan tombol bahasa (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Dengan bahasa Arab dan Ibrani, antarmuka berjalan dari kanan ke kiri. Jika browser melaporkan tidak ada bahasa yang didukung, bahasa Inggris dipilih secara default.

Lalu pilih salah satu dari tiga opsi:

- **Pemain tunggal baru:** membuka pengaturan koloni baru. Di sana kamu mengisi nama dan nama koloni, memilih planet dan mode permainan untuk permainan bebas, lalu memulai kampanye atau permainan bebas. Tanpa akun, masuk atau pembuatan akun muncul lebih dulu.
- **Lanjutkan pemain tunggal:** membuka permainan tersimpan dengan simpanan otomatis dan hingga 10 slot simpanan sendiri per akun. Permainan disimpan otomatis setelah hampir setiap aksi. Dengan "Simpan" kamu membuat slotmu sendiri. Tanpa akun, masuk muncul lebih dulu.
- **Mode multipemain:** membuka halaman multipemain. Di sana kamu membuat ruang atau bergabung dengan kode ruang. Tuan rumah memilih mode permainan saat membuat ruang. Di situs web resmi, multipemain berjalan tanpa server sendiri; secara lokal kamu butuh `node server.js`.

Keterangan lain:

- **Akun:** buat akun atau masuk dengan nama pengguna dan kode. Kode ditampilkan sekali dan berfungsi sebagai kata sandi. Simpan baik-baik. Akun dan simpanan hanya ada di browser (localStorage). Jika kamu menghapus data browser, semua itu hilang. Multipemain tidak butuh akun.
- **Kampanye:** daftar misi dengan kemajuan. Sebuah misi terbuka hanya setelah misi sebelumnya dimenangkan.
- **Mode permainan:** di permainan bebas dan multipemain kamu memilih Cepat, Standar, atau Sulit. Mode menentukan sumber daya awal dan konsumsi, di multipemain juga jumlah ronde; kampanye memakai nilai tetap.
- **Panduan di halaman awal:** tombol "Baca panduan permainan" di antara pilihan bahasa dan tiga opsi bermain membuka panduan dalam bahasa yang dipilih tanpa memulai permainan.
- **Panduan di dalam permainan:** tombol "Panduan" di bagian atas header membuka panduan permainan dalam bahasa yang dipilih tanpa keluar dari permainan. Tutup dengan "Tutup", `Esc`, atau klik di sebelahnya.
- **Bahasa:** halaman awal menampilkan 44 tombol bahasa; dengan bahasa Arab dan Ibrani, antarmuka berjalan dari kanan ke kiri. Di dalam permainan kamu mengganti bahasa di kanan atas. "Kembali" mengembalikanmu dari subjendela mana pun ke halaman awal.

## 3. Planet

Setiap planet punya medan sendiri, endapan sendiri, dan sumber air sendiri.

| Planet | Atmosfer | Air | Hewan | Ciri khusus |
| --- | --- | --- | --- | --- |
| Kepler-442 b | tipis, mengandung oksigen | es | ya | turbin angin berjalan, pagar diperlukan, endapan seimbang |
| Gaia-7 | dapat dihirup | kolam | ya | pompa kolam di petak kolam, endapan sedikit lebih kaya, lebih sedikit kawah |
| Erebus-9 | pekat, tanpa oksigen | sumur dalam | tidak | pompa sumur dalam, banyak kawah, endapan bijih kaya, tanpa pagar |
| Nyx-4 | tidak ada | es | tidak | turbin angin terkunci, daya hanya dari pangkalan dan panel surya, endapan silikon kaya, tanpa pagar |

Jenis medan: **batu**, **regolit**, **pasir**, **kawah**, dan di Gaia-7 **kolam**. Kawah selalu terkunci. Endapan berupa **bijih**, **silikon**, dan **es** (hanya di planet es). Setiap endapan hanya bisa dibangun satu kali; jumlah endapan di peta terbatas.

## 4. Kontrol

- **Mouse atau jari:** di bilah bangunan pilih kategori, lalu klik kartu bangunan, lalu klik petak di peta. Klik bangunan yang ada untuk membuka info bangunan.
- **Batal:** `Esc` atau klik sekali lagi pada kartu bangunan yang sama.
- **Tombol pintas:** `1` sampai `6` memilih kartu bangunan di kategori yang terbuka. `N` memulai ronde berikutnya.
- **Peta dengan keyboard:** tekan `Tab` untuk memfokuskan peta, gunakan tombol panah untuk memindahkan kursor, dan `Enter` atau `Space` untuk membangun atau memilih petak. Tekan `M` atau gunakan tombol "Ke peta" untuk kembali ke peta dari mana saja.
- **Pembaca layar dan fokus:** `Tab` menjangkau semua tombol, kolom, dan peta; fokus pertama adalah "Lewati ke konten utama". Garis fokus yang terlihat menunjukkan posisi saat ini. Bilah kemajuan, pesan status, dan petak di bawah kursor peta diberi label untuk pembaca layar. Saat peta mendapat fokus dan setiap kursor bergerak, petak dibacakan lewat pengumuman terpisah. Kategori planet dan bangunan bisa diganti dengan tombol panah.
- **Ponsel:** di layar sempit bilah bangunan berada tepat di bawah peta; neraca dan bilah sisi menyusul di bawahnya. Teks dan tombol lebih besar agar mudah dibaca dan disentuh. Dalam tutorial (misi Pendaratan), asisten tutorial berada di layar sempit tepat di bawah peta, di antara peta dan bilah bangunan; di layar besar ia tetap di bilah sisi.
- Tombol pintas hanya bekerja saat permainan berjalan dan tidak saat kamu mengetik di kolom masukan.
- **Zoom dan geser peta:** Peta berukuran 22 × 18 petak; pada 100 % kamu melihat 16 × 12 petak dan harus bergerak melintasi peta. Gunakan roda mouse, gerakan dua jari, atau tombol `+` dan `−` untuk memperbesar dan memperkecil peta (hingga 300 %). Seret peta dengan tombol kiri, kanan, atau tengah mouse (atau satu jari) untuk menggeser tampilan, juga pada 100 %. Tombol panah transparan di atas, bawah, kiri, dan kanan tepi peta menggeser peta satu petak masing-masing. Tombol di kanan bawah peta menampilkan tingkat zoom dan mengatur ulangnya ke 100 % dengan satu klik (tombol `0`).

## 5. Urutan satu ronde

Ronde berjalan dalam urutan tetap begitu kamu menekan "Ronde berikutnya" atau mengetik `N`:

1. Bangunan memproduksi dan mengonsumsi bahan mentah, energi, dan air.
2. Makanan dan oksigen dikonsumsi; kekurangan menurunkan kepuasan dan kesehatan. Obat dikonsumsi hanya saat infeksi.
3. Peristiwa bisa terjadi (serangan hewan, infeksi, rezeki nomplok).
4. Kelahiran dan pendewasaan: anak menjadi dewasa setelah 3 ronde lalu membentuk keluarga.
5. Pemeliharaan: setiap bangunan membayar 1 logam setiap dua ronde, bergiliran: separuh bangunan membayar ronde ini, separuh lagi ronde berikutnya. Tanpa logam, bangunan aus dan menjadi reruntuhan pada 0 %.
6. Ronde bertambah satu.

**Prakiraan** dan **neraca** di sebelah kanan menunjukkan apa yang akan terjadi sebelum ronde. Baris petunjuk di bawah peta menjelaskan kesalahan dan akibatnya.

## 6. Bahan mentah dan tampilan

**Mode permainan (permainan bebas dan multipemain):** mode mengatur skala sumber daya awal dan konsumsi per orang. Jumlah ronde hanya berlaku di multipemain; permainan bebas tanpa batas ronde. Kampanye memakai nilai tetap.

| Mode | Ronde (multipemain) | Sumber daya awal | Konsumsi per orang |
| --- | --- | --- | --- |
| Cepat | 8 | ×1.5 (270 O₂, 390 makanan, 360 air, 120 energi, 90 logam, 12 semikonduktor) | ×1.0 |
| Standar | 16 | ×1.0 (180 O₂, 260 makanan, 240 air, 80 energi, 60 logam, 8 semikonduktor) | ×0.6 |
| Sulit | 24 | ×0.8 (144 O₂, 208 makanan, 192 air, 64 energi, 48 logam, 6 semikonduktor) | ×0.6 |

Faktor sumber daya awal juga berlaku untuk obat, bijih, silikon, dan es (Standar: 4 / 2 / 2 / 2). Konsumsi per orang berlaku untuk makanan, air, dan oksigen serta dibulatkan ke atas; biaya operasional bangunan dan konsumsi habitat tidak berubah. Kampanye memakai ×1.0.

- **O₂ (oksigen):** setiap penduduk menghirup 1 O₂ per ronde (dikali faktor mode), dan setiap habitat butuh 1 O₂ tambahan. Jika stok turun ke 0, seorang penduduk meninggal.
- **Makanan:** orang dewasa makan 2, anak 1 makanan per ronde (dikali faktor mode). Kekurangan menurunkan kepuasan dan kesehatan.
- **Air:** orang dewasa butuh 2, anak 1 air per ronde (dikali faktor mode). Air hanya sampai ke penduduk di pangkalan dan habitat tersambung. Setiap habitat butuh 1 air, dan rumah kaca serta klinik juga memakai air. Jika air tidak cukup, orang dipasok lebih dulu, lalu tempat tinggal, lalu rumah kaca dan klinik.
- **Energi:** pangkalan memasok 20 energi per ronde. Saat kekurangan energi, fasilitas bekerja setengah daya.
- **Obat dan kesehatan:** klinik memproduksi obat dan meningkatkan kesehatan. Obat melindungi dari infeksi.
- **Bijih, silikon, es:** ditambang di tambang dan pengekstrak es lalu diolah di pelebur, pabrik semikonduktor, dan instalasi air.
- **Logam dan semikonduktor:** bahan bangunan untuk hampir semua bangunan dan untuk perbaikan.
- **Air limbah dan sampah:** air limbah berasal dari orang dan rumah, sampah dari orang dan fasilitas yang berjalan. Air limbah terlalu banyak menaikkan risiko infeksi, sampah terlalu banyak menurunkan kebersihan.

## 7. Bangunan

Bangunan terbuka dengan bermain: awalnya hanya habitat oksigen yang tersedia (plus ubin sambungan). Pembangunan pertama membuka bangunan berikutnya; reruntuhan tidak mengunci kembali. Habitat Oksigen → Habitat, Rumah Kaca, Pagar Pengaman, Panel Surya, Instalasi Air, Pengekstrak Es/Pompa Sumur Dalam/Pompa Kolam; Panel Surya → Turbin Angin; Habitat → Tambang Bijih; Tambang Bijih → Tambang Silikon, Pelebur; Tambang Silikon + Pelebur → Pabrik Semikonduktor; Habitat + Rumah Kaca → Klinik & Lab; Instalasi Air + Habitat → Instalasi Air Limbah; Rumah Kaca + Instalasi Air → Stasiun Daur Ulang; Pabrik Semikonduktor + Klinik & Lab → Research Lab.

Semua bangunan butuh sambungan ke pangkalan, kecuali pangkalan itu sendiri. Bangunan yang langsung di samping pangkalan atau di samping bangunan tersambung langsung tersambung otomatis. Untuk celah, kamu memasang **petak sambungan** (2 logam). Petak sambungan membawa jalan, kabel listrik, dan pipa air sekaligus. Bangunan meneruskan sambungan. Bangunan tidak pernah dibongkar; pada kondisi 0 % bangunan menjadi reruntuhan dan bisa diperbaiki.

Nilai berlaku per ronde. "Kekurangan" berarti kekurangan energi (setengah daya).

| Bangunan | Biaya | Pekerja | Efek | Konsumsi | Medan |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 logam, 1 semikonduktor | 0 | +15 energi, +10 tempat tinggal, +2 kepuasan | 1 O₂, 1 air | batu, regolit |
| Habitat Oksigen | 6 logam, 2 semikonduktor | 2 | +40 O₂ (kekurangan: +20) | 6 energi | batu |
| Rumah Kaca | 5 logam, 1 semikonduktor | 2 | +40 makanan, +3 O₂ (kekurangan: +20, +0) | 10 air, 6 energi | regolit, pasir |
| Klinik & Lab | 8 logam, 2 semikonduktor | 2 | +2 obat, +3 kesehatan (kekurangan: +0) | 4 air, 4 energi | batu, regolit |
| Panel Surya | 4 logam, 2 semikonduktor | 1 | +25 energi | – | pasir, regolit |
| Turbin Angin | 5 logam, 1 semikonduktor | 1 | +20 energi (hanya dengan atmosfer) | – | batu, regolit |
| Tambang Bijih | 6 logam | 2 | +8 bijih (kekurangan: +4) | 6 energi | batu, regolit dengan bijih |
| Tambang Silikon | 6 logam | 2 | +3 silikon (kekurangan: +2) | 6 energi | pasir, regolit dengan silikon |
| Pengekstrak Es | 5 logam | 2 | +4 es (kekurangan: +2) | 6 energi | batu, regolit dengan es |
| Pelebur | 6 logam | 2 | hingga 5 proses: 4 bijih → 6 logam (kekurangan: 2 bijih → 3 logam) | 6 energi | batu, regolit |
| Pabrik Semikonduktor | 8 logam | 2 | hingga 5 proses: 4 silikon → 1 semikonduktor | 6 energi | batu, regolit |
| Instalasi Air | 6 logam, 1 semikonduktor | 2 | hingga 5 proses: +20 air per proses (kekurangan: +10); es: 2 es per proses; planet berair cair: 1 proses per pompa | 6 energi | batu, regolit |
| Pompa Sumur Dalam | 5 logam | 2 | memasok 1 proses air mentah untuk Instalasi Air | 6 energi | batu, regolit, pasir (Erebus-9) |
| Pompa Kolam | 5 logam | 2 | memasok 1 proses air mentah untuk Instalasi Air | 6 energi | hanya petak kolam (Gaia-7) |
| Instalasi Air Limbah | 8 logam, 1 semikonduktor | 2 | membersihkan 120 air limbah → 80 air (kekurangan: 60 → 40) | 6 energi | batu |
| Stasiun Daur Ulang | 8 logam, 1 semikonduktor | 2 | membersihkan 60 sampah → 2 logam (kekurangan: 30 sampah → 0 logam) | 6 energi | batu, regolit |
| Sambungan | 2 logam | 0 | jalan, kabel, dan pipa dalam satu petak | – | bukan kawah, bukan kolam |
| Pagar Pengaman | 4 logam | 0 | menutup koloni dengan petak pagar, bangunan, dan tepi lapangan | – | petak kosong (bukan kawah, bukan kolam) atau bangunan (juga di kolam) |

Pemeliharaan: setiap bangunan yang beroperasi membayar 1 logam setiap dua ronde. Tanpa logam, keausan bertambah. Perbaikan berbiaya 1 logam per 20 % kondisi yang hilang (yang sudah dimulai), paling banyak 5 logam.

### Aturan pagar

- Petak pagar menyambung ke petak pagar tetangga dan ke bangunan.
- Pagar di atas bangunan dan bangunan di atas petak pagar diizinkan. Keduanya dihitung sebagai dinding.
- Pagar yang berakhir di tepi lapangan dianggap tertutup di sana.
- Koloni aman bila pangkalan dan semua bangunan berada di dalam area tertutup dan masih ada lahan bebas di luar. Satu pagar di sudut tidak menutup apa pun.
- Di planet tanpa hewan (Erebus-9, Nyx-4), pagar tidak diperlukan.

## 8. Penduduk dan pekerja

- **Tempat tinggal:** pangkalan menyediakan 50 tempat, setiap habitat +10. Tampilan menunjukkan keterisian dan kebersihan. 80–100 % dari kapasitas terpasok dihitung optimal dan memberi kepuasan. Di atas itu terjadi kepenuhan berlebih yang menurunkan kepuasan, kesehatan, dan kebersihan.
- **Air dan tempat tinggal:** habitat yang tidak tersambung tidak dihitung terpasok. Kebutuhan air penduduk bergantung pada orang yang terpasok.
- **Anak, usia, dan kelahiran:** orang dewasa bertambah usia 1 per ronde dan meninggal karena usia tua setelah 30 ronde (populasi awal tersebar merata). Kelahiran tetap berlanjut meski tempat tinggal penuh dan menyebabkan kepadatan berlebih: itu mengurangi kepuasan, kesehatan, dan kebersihan. Kebijakan seperti Kontrol Kelahiran membantu melawan ledakan penduduk. Anak menjadi dewasa setelah 3 ronde.
- **Pekerja:** setiap bangunan butuh pekerja (lihat tabel). Jika orang dewasa tidak cukup untuk semua pekerjaan, semua fasilitas bekerja sebanding lebih lemah (efisiensi = orang dewasa ÷ pekerjaan). Info bangunan menunjukkan hasil nyata dan persentasenya.
- **Sampah dan kebersihan:** orang dan fasilitas yang berjalan menghasilkan sampah. Stasiun daur ulang membersihkannya. Di atas 100 sampah, kebersihan turun; dengan sampah sangat banyak, kesehatan juga turun.

## 9. Politik

Kamu memilih satu kebijakan kapan saja. Kebijakan berlaku langsung untuk ronde berikutnya.

| Kebijakan | Efek |
| --- | --- |
| Seimbang | Tanpa keuntungan atau kerugian |
| Pasokan | +2 makanan, +2 air, +1 O₂ per ronde |
| Ekspansi | +25 % bijih, silikon, es, logam, dan semikonduktor (dibulatkan ke atas) |
| Keamanan | +2 kesehatan, serangan hewan 2 tingkat lebih lemah, infeksi butuh 1 obat lebih sedikit (minimal 1) |
| Keluarga | +50 % kemajuan kelahiran, +1 kepuasan per ronde |
| Pemisahan Gender | −50 % kemajuan kelahiran, −2 kepuasan per ronde (pasangan dari Keluarga) |
| Kontrol Kelahiran | −75 % kelahiran · −3 kepuasan |
| Karantina | −55 % hasil, −4 kepuasan; memperlambat pandemi dan memperpendek wabah |

## 10. Peristiwa

Di planet berhewan, hewan bisa menyerang. Pagar yang tertutup menjauhkan mereka. Infeksi memakan obat dan kesehatan; klinik dan kebersihan membantu. Misi punya peristiwa tetap di ronde tertentu; prakiraan menunjukkan apa yang mengancam di ronde saat ini.

Cerita kecil dapat menimpa koloni kapan saja: kecelakaan kerja, permainan berbahaya, pembunuh, bangunan yang meledak, atau kebocoran oksigen. Sebagian menewaskan penduduk. Kebijakan Keamanan menurunkan risiko insiden, dan penjaga menangkap pembunuh. Pandemi mewabah tanpa vaksin dan berlangsung beberapa ronde. Tanpa isolasi, pandemi menewaskan penduduk setiap ronde. Kebijakan Karantina memperlambat penyebaran, memperpendek wabah, dan menekan kematian menjadi sebagian kecil – tetapi semua fasilitas hanya bekerja dengan 45 % hasil (−55 % produktivitas) dan kepuasan turun 4 per ronde. Kelahiran berhenti selama pandemi.

Tabrakan komet menggelapkan langit selama 3 ronde: Panel Surya tidak menghasilkan daya dan hanya Turbin Angin serta Habitat yang masih memasok energi (di planet tanpa atmosfer hanya basis dan Habitat). Gempa bumi merusak banyak bangunan sekaligus; sebagian menjadi reruntuhan dan harus diperbaiki. Kebijakan Keamanan menurunkan risiko keduanya.

Keberuntungan adalah peristiwa positif, kebalikan dari insiden. Paling banyak satu keberuntungan per ronde, dan tidak pernah pada ronde yang sama dengan insiden, serangan hewan, infeksi, atau pandemi. Kapal kargo dari Bumi membawa makanan, air, dan permen – kepuasan naik. Berkah panen membawa lebih banyak makanan. Hujan meteor menghasilkan logam dan semikonduktor. Lonjakan pernikahan menaikkan kepuasan dan kemajuan kelahiran. Festival mendadak menaikkan kepuasan dan memakai sedikit makanan. Tim medis dari Bumi membawa obat dan meningkatkan kesehatan. Panel ancaman menunjukkan peluangnya di baris tersendiri; di tutorial tidak ada keberuntungan.

## 11. Multipemain

1. Buka situs web resmi <https://exo-manager.freebuff.site>. Server multipemain sudah tersedia di sana. Secara lokal, jalankan dengan `node server.js` lalu buka permainan melalui alamat server (mis. `http://localhost:3000`).
2. Di halaman awal bagian "Multipemain", isi namamu, pilih planet, jumlah pemain (2–4), dan mode permainan, lalu tekan "Buat ruang". Kamu mendapat kode ruang 5 karakter.
3. Pemain lain bergabung dengan kode ruang.
4. Tuan rumah memulai permainan.

Aturan di multipemain:

- Semua bermain di planet yang sama. Setiap petak dan setiap endapan hanya bisa dipakai satu pemain. Endapan punya stok bersama dan ditambang semua pemain bersama.
- Setiap pemain punya pangkalan dan kondisi permainan sendiri. Kamu membangun di area sendiri; server memeriksa setiap aksi.
- **Berdagang:** tawarkan bahan mentah atau terima tawaran. Hingga 5 tawaran terbuka per pemain. Tukar yang adil memberi +3 kepuasan kepada kedua pihak; tawaran sepihak mengurangi 5 kepuasan pengirimnya.
- **Ronde:** bila selesai, tekan "Siap untuk ronde berikutnya". Ronde dimulai begitu semua pemain siap. Pemain yang tidak memberi tanda hidup lebih dari 15 detik (mis. karena browser ditutup) dihitung siap dan tidak menahan ronde. Jika semua pemain pergi, ronde tidak berlanjut.
- Jumlah ronde ditentukan mode permainan: Cepat 8, Standar 16, Sulit 24. Setelah ronde terakhir para koloni dinilai bersama; tidak ada satu pemenang.
- Tidak perlu akun: multipemain mengingat kursimu di browser. Setelah memuat ulang (F5) kamu kembali otomatis ke ruang yang sama dan kursimu selama permainan berjalan.
- **Tautan sesi:** di lobi dan selama permainan, "Salin tautan sesi" menyalin tautan yang berisi kode ruang dan akses pribadimu. Buka di browser yang sama atau lain (mis. tab atau perangkat lain) untuk melanjutkan sebagai pemain yang sama. Akses berada di fragmen URL setelah `#` dan tidak dikirim ke server sebagai bagian alamat; permainan mengirimnya hanya di header `Authorization` atau isi permintaan. Jangan bagikan tautan ini kepada pemain lain, karena mereka akan mengambil alih kursimu.

## 12. Menyimpan dan akun

- Permainan disimpan otomatis di browser setelah setiap aksi.
- Dengan "Simpan" kamu juga membuat simpanan sendiri (hingga 10).
- Akun terikat secara lokal pada browser: nama pengguna dan kode 8 karakter (format `XXXX-XXXX`). Kode diperlakukan sebagai kata sandi dan ditampilkan hanya sekali.
- Ruang multipemain dan kondisi permainan disimpan di server (secara lokal di folder `data/`, di situs web di basis data D1); browser hanya mengingat kursi dan sesimu.

## 13. Tips untuk memulai

1. Bangun habitat lebih dulu untuk menambah tempat tinggal dan kepuasan.
2. Sediakan daya (panel surya atau turbin angin) dan sumber air dengan instalasi air.
3. Bangun rumah kaca untuk makanan dan habitat oksigen sebelum stok menipis.
4. Sambungkan bangunan dalam satu rantai atau letakkan langsung bersebelahan.
5. Simpan logam untuk pemeliharaan dan perbaikan.
6. Di planet berhewan, bangun pagar tertutup di sekeliling pangkalan dan semua bangunan sebelum serangan hewan pertama datang.
7. Periksa prakiraan dan baris petunjuk sebelum setiap ronde.

## 14. Struktur teknis (untuk pengembang)

- `js/logic.js` berisi aturan dan perhitungan dan juga berjalan di Node (untuk server dan pengujian).
- `js/render.js` menggambar peta. Animasi lambat berjalan lewat timer, bukan setiap frame.
- `js/main.js` menghubungkan antarmuka, masukan, kondisi permainan, dan multipemain.
- `server.js` hanya memakai bawaan Node (`http`, `fs`, `path`, `crypto`, `zlib`) dan mengirim header keamanan termasuk Content Security Policy. Ditujukan untuk permainan lokal dan pengujian.
- `worker.js` membawa permainan yang sama dan API multipemain yang sama ke Freebuff Sites (Cloudflare Worker). Ruang disimpan di sana di basis data D1 `DB`.
- Titik akhir multipemain: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Pesan untuk pembaruan langsung berjalan lewat Server-Sent Events (stream), token dikirim di header `Authorization`.
- Lokasi penyimpanan data multipemain lokal: `data/multiplayer.json` (bisa diubah lewat `EXO_DATA_DIR`).
- `scripts/build.js` menggabungkan skrip dari `js/` menjadi `js/app.bundle.js` tanpa dependensi. Berkas bahasa di `js/lang/` tidak ikut digabungkan, melainkan dimuat satu per satu saat mulai dan saat bahasa diganti. Setelah setiap perubahan pada skrip atau teks, jalankan `node scripts/build.js`.
- Panduan di dalam permainan dan tombol "Baca panduan permainan" di halaman awal (di antara pilihan bahasa dan opsi bermain) memuat berkas Markdown dari `docs/` (di situs web di bawah `/docs/`); perender kecil di `js/main.js` mengubahnya menjadi HTML yang aman.
- Versi: `VERSION`, `CHANGELOG.md`, dan tag Git `vMAJOR.MINOR.PATCH` (lihat README).

## 15. Lisensi

Exo-Manager – Hak Cipta © 2026 Digiseb. Perangkat lunak bebas di bawah GNU General Public License, versi 3 (`GPL-3.0-only`). Lihat [`LICENSE`](../LICENSE).
