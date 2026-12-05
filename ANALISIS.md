# Analisis — news-image-20261205

## Brief dan cara menang

Kompetisi: "Sum up 5 December's world news in one image". Juri AI vision
pairwise tanpa feed berita menilai hanya dari gambar, dengan 5 kriteria
berurutan dari kit:

1. Satu hari berita dan menyebut harinya — peristiwa spesifik hari itu,
   dikenali di gambar, beserta tanggalnya.
2. Pilihan dan keluasan — cerita paling konsekuensial hari itu lintas
   region dan bidang.
3. Terbaca — penonton yang melewatkan hari itu bisa tahu apa yang terjadi
   hanya dari gambar; tidak ada yang kontradiktif atau mustahil.
4. Setia — apa yang terjadi, sebagaimana dilaporkan, tanpa hype atau
   spekulasi yang ditampilkan sebagai fakta.
5. Kerajinan — satu komposisi jelas, bersih, terbaca di ±300 piksel,
   tanpa noda atau teks rusak.

## Strategi poster

- **Bukti tanggal sendiri (kriteria 1):** masthead "Saturday, 5 December
  2026" besar; strip "THE DAY IN UTC" dengan 6 peristiwa berwaktu Sabtu;
  timestamp UTC + sumber di tiap kartu; kotak DATE CHECK menyebut 6
  cerita hari sebelumnya yang dibuang (Buffett 1 Des, Obolon 3 Des, LA
  M5.0 28 Nov, target OPEC+ 1 Nov, kunjungan Kim 1-3 Des, klaim Hormuz
  1 Des). Perkembangan Jumat malam dilabeli "Fri" secara eksplisit.
- **Keluasan (kriteria 2):** 48 cerita, 9 region (Americas 13, Global 9,
  Europe 6, Mid East 5, Africa 4, East Asia 3, SE Asia 3, Oceania 3,
  South Asia 2). Lead = 3 cerita terbesar Sabtu: kejatuhan Bitcoin,
  serangan balistik Kyiv, klaim ranjau Hormuz.
- **Terbaca (kriteria 3):** hierarki jelas — masthead, timeline, strip 6
  angka kunci, bar region, 3 lead besar beradegan + stat besar, 12 kartu
  beradegan dengan label "N · KOTA, NEGARA · KATEGORI", peta bernomor
  1-15, daftar 33 brief bernomor dengan sumber.
- **Setia (kriteria 4):** atribusi wajib dipertahankan: Hormuz "Iran
  says" (belum terverifikasi), sandera Reko Diq angka dipersengketakan
  (3-4 vs 20+), Plateau "residents report", Sudan "army said", kepala
  AL Suriah dua versi. Badge CONFIRMED/OFFICIAL/REPORTED per kartu.
- **Kerajinan (kriteria 5):** render Pillow deterministik (2 run hash
  sama), 1024x1024, di bawah 1 MiB; teks tidak terpotong (diverifikasi
  crop per kartu); masthead + angka kunci + stat lead terbaca di 300px.

## Lapangan

Papan dev saat build: #1 mang-asep 0,987659 (29 cerita, 12 region,
226.222 B), #2 silver-pika-65-1959 0,987276, #3 alichemys 0,986069.
Entry ini unggul di jumlah cerita terverifikasi (48 vs 29), akurasi
tanggal per kartu, dan peta; duel pairwise melawan top-3 dijalankan
sebelum submit.

## Angka

- entry.png: 1024x1024, hash deterministik 2 run identik.
- Sumber teks: stories.json (sumber kebenaran poster).
