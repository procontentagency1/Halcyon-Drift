# Kettle · putaran kedua

Buka kettle.html bersama kettle.js. Lab berjalan tanpa jaringan, dependensi, biaya atau simpanan. Pemuatan ulang mengembalikan desain awal. Ruang bisa dimasuki, kegiatan produksi belum disimulasikan.

## Mencoba di HP dan PC

- Ketuk ruangan atau dek. Ketuk lagi ruangan yang sedang ditempati untuk keluar. Ketuk Jelajah saat sudah di Jelajah untuk membuka peta seluruh kapal, kemudian pilih tujuan di lantai mana pun. Jelajah sekali lagi menutup peta. Tidak perlu cubit atau menggeser kamera.
- Panah kiri/kanan berjalan, atas/bawah menuju tangga. E memakai pintu terdekat. M beralih ke peta. Esc menutup peta, keluar dari ruang, membatalkan pratinjau atau kembali dari penyuntingan. Tab dan Enter memilih tombol. Di Bangun, kiri/kanan memilih bingkai, E mengonfirmasi tujuan Tukar.
- Tumbuh menampilkan rancangan calon kapal. Bingkai bergaris putus dan penunjuk menandai bagian yang berubah. Pilih posisi, lalu Pasang atau Batal. Lepas juga dipratinjau sebelum dikonfirmasi. Pergantian mode membatalkan pratinjau. Isi tetap diingat kalau bagian dipasang lagi selama sesi yang sama.
- Bangun mengganti isi atau menukar dua ruang di atas air. Kabin Kakek tetap di kiri atas. Cat mengubah palet Senja, Teluk atau Plum serta bentuk atap dan cerobong.

## Kamera dan rasa gerak

Kamera memakai satu transformasi dunia. Bangun, Cat, Tumbuh dan peta menyesuaikan seluruh lambung, termasuk saat kedua ujung memanjang. Jelajah mengikuti kaki dengan pusat 25 unit di atasnya. Langkah, kepala dan napas tidak mengubah sasaran. Karakter sekitar 105 piksel CSS di 390 × 844. Ketika pintu terbuka, titik fokus bergeser ke pusat bingkai. Bagian luar diredupkan dan tetap terlihat.

Pada 390 × 844 lebar bingkai 72 unit menjadi sekitar 350 piksel. Pada 844 × 390, tinggi ruang 54 unit menjadi sekitar 279 piksel. Menu berada di bawah saat tegak dan di kanan saat miring pendek. Kotak ketuk mencakup satu fasad, dengan sasaran minimal 44 piksel CSS. Header hanya menangkap ketukan pada tombol waktu.

Skala dan translasi mendekati sasaran secara eksponensial tanpa pegas. Konstanta 5 per detik saat melihat kapal atau ruang, 6,5 saat mengikuti langkah dan panjat. Reduce motion mengikuti OS termasuk perubahan saat bermain. Perpindahan kamera dan fasad langsung, asap serta riak bergerak dimatikan. Satu tangga tengah cukup untuk 3 lantai. Tidak ada lompat atau tangga kedua pada putaran ini.

## Struktur dan aturan visual

- KET_data memuat katalog dan pilihan per jenis bingkai. KET_lab.model menyimpan parts, types, color, roof, stack dan night. draft adalah salinan parts selama pratinjau. layout() menghasilkan slots, floors serta batas lambung. Mengubah struktur mengakhiri rute sebelumnya.
- ID 0–3 berturut-turut kiri atas, kanan atas, kiri dek, kanan dek. ID 4–6 mengikuti parts haluan, buritan dan palka. Nilai 0 melepas bagian, 1/2 memilih dek/atas atau kiri/kanan untuk kaca palka. Urutan tumbuh bebas. Ruang atas mendapat penyangga otomatis. Modul bertumpuk berbagi garis lantai dan atap bawah dihilangkan.
- Indeks types mengikuti rooms. Beranda kosong, dapur bertenda, rumah kaca berdaun besar, pojok hewan berjendela telinga kucing, kamar berbulan sabit dan bengkel beroda berbagi ukuran, garis tepi, lis, papan, pintu dan lampu. Pip si kepiting lentera, kucing dan anjing ada di dalam pojok hewan. Jam dan tanaman tetap milik Kakek. Tidak ada ternak.
- Palka memperdalam seluruh lambung dengan lunas melengkung. Di balik kaca tersedia akuarium atau gudang. Pantulan memakai masker siluet bawah air. Kilau tipis melintasi kaca. Tangga melewati lubang gelap di tengah sehingga masih terbaca di atas lis dan jendela. Lebar lambung tidak memperlebar ruang aktif. Jika nanti ada ruang ganda, pertahankan fokus satu bingkai di HP tegak dan ikuti pemain ke bingkai berikutnya.
- Rencana rakit memakai sisi kiri buritan. Titik ikat mengikuti batas left setelah penambahan buritan, dengan jalur keluar dekat ujung dek. Tambahkan batas rakit ke peta dan sambungkan simpul jalannya ke dek. Tidak ada rakit atau kolam hewan di lab.

## Integrasi dan kinerja

Saat dipindahkan, satukan rig salinan motion.js dengan rig game. Pertahankan pose, advanceArms, sprite dan sublangkah maksimal 1/120 detik. Gunakan go/visit untuk input dan inside untuk aksi ruang. Koordinat lokal y dunia = 252 + y lokal. Lambung awal −120…140, tiang 110, lantai −28, −88 dan +64. Sesuaikan batas kamera untuk bubungan serta cerobong. Hubungkan calm, waktu, latar dan HUD ke sistem game.

Langit dan air dicache saat ukuran atau waktu berubah. Ambil hanya bagian latar yang terlihat. Kapal, ubin interior dan pantulan dibuat ulang saat desain, ukuran atau waktu berubah. Kamera memakai cache tersebut pada semua skala. Per frame ada satu salinan latar, satu kapal, hingga 12 irisan pantulan, sprite dan bayangannya bila terlihat, kilau air, asap dan lapisan fokus bila aktif. Kepala, badan dan pose diam dicache. Pose bergerak digambar sekali. DPR layar dibatasi 4/3, kapal memakai skala 3 dan interior 5.

Chromium 156 headless, CPU 4× via CDP, 390 × 844, DPR perangkat 2. Kapal penuh malam, rute ke akuarium, pemanasan 750 ms dan sampel 4,8 detik. Pengukuran akhir memperoleh 279 jeda rAF rata-rata 17,08 ms (p95 16,8 ms), sekitar 58,5 fps. Durasi 280 callback rata-rata 2,42 ms (p95 5,5 ms) di luar komposisi akhir. Pengukuran sebelumnya setelah optimasi sekitar 60 fps. Periksa kenyamanan transisi, ukuran karakter dan kelancaran pada HP fisik.

Uji sentuh dan keyboard pada 390 × 844, 360 × 640, 844 × 390 dan 1366 × 768 mencakup masuk, keluar, peta, Bangun, Tukar, Tumbuh, Batal, Cat dan Reduce motion. Tidak ada error konsol. Lab gerak diuji terpisah dengan panah kiri. Simulasi 162 kunjungan mencapai semua ID pada 27 bentuk terisi. Chromium lingkungan uji memblokir URL file lokal sehingga pengujian menyisipkan skrip yang sama ke HTML.

Lembar luring di luar repo mencakup 6³ × 13² × 5 = 182.520 susunan, masing-masing dengan pilihan waktu, orientasi, palet, atap dan cerobong. Pemeriksaan visual mengambil 27 bentuk struktur pada siang dan malam di dua orientasi. Setiap permutasi isi belum ditinjau satu per satu.
