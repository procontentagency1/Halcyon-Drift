# Kettle · putaran ketiga

Buka kettle.html bersama kettle.js atau gunakan salinan satu berkas dari lampiran. Semua perubahan desain gratis dan hanya bertahan sampai halaman dimuat ulang.

## Mencoba

- Ketuk ruangan atau dek. Karakter mencari tangga dan berjalan ke pintu. Ketuk ruangan yang sedang ditempati untuk keluar. Ketuk Jelajah saat sudah menjelajah untuk melihat seluruh kapal, lalu pilih tujuan. Ketuk Jelajah lagi untuk menutup peta.
- Cubit atau gunakan roda tetikus maupun trackpad di kanvas. Geser untuk mengamati bagian di luar layar. Saat menyunting, ketuk lagi mode aktif untuk kembali ke tampilan penuh.
- Panah kiri dan kanan berjalan, atas dan bawah berpindah lantai, E memakai pintu terdekat, M membuka atau menutup peta. Plus dan minus mengubah zoom, 0 memulihkan jarak otomatis untuk konteks aktif. Esc membatalkan pratinjau atau Tukar, menutup peta, keluar dari ruangan, atau kembali menjelajah.
- Tab dan Enter mengoperasikan tombol. Di Bangun, panah kiri dan kanan memilih bingkai dan E mengonfirmasi tujuan Tukar. Pertukaran hanya antarruang yang sama-sama di atas air atau sama-sama di palka. Kabin Kakek tetap di kiri atas.
- Pilih Tumbuh → Palka → 2 ruang atau 3 ruang → Pasang. Pratinjau menandai semua bingkai palka. Batal dan perpindahan mode mengembalikan desain dan posisi semula. Lepas menyembunyikan isi hingga bagian dipasang kembali. Gunakan Bangun untuk mengganti isi tiap bingkai dan Cat untuk palet Senja, Teluk atau Plum, bentuk atap dan cerobong.

## Ukuran dan tampilan

Bingkai berubah dari 72 × 54 menjadi 96 × 84 satuan. Tinggi karakter berdiri tetap sekitar 42 satuan. Jarak lantai 90 menyisakan lis dan balok penopang. Ada dua lantai di atas air dan satu lantai terendam. Koordinat kaki untuk dek, atas dan palka masing-masing −28, −118 dan +98 terhadap garis air. Pusat bingkai atas berada di ±57 dan tambahan di ±153. Pintu darat berada sekitar 25 satuan ke kanan dari pusat, dengan tinggi sekitar 52. Tangga tengah berjarak 8 satuan per anak tangga. Lambung dasar membentang dari −158 hingga 178 dan bertambah 96 per ujung. Lunas palka mencapai sekitar +120.

Lis atas, lampu gantung, balok dan jendela besar mengisi ruang kepala. Satu ciri utama dan dua kelompok perabot di tepi menyisakan bagian tengah untuk karakter dan dekorasi kelak. Jam, pot dan cerobong menandai kabin Kakek. Dapur bertenda, rumah kaca, pojok Pip si kepiting lentera bersama kucing dan anjing, kamar, bengkel dan beranda memakai sambungan serta palet yang sama. Penyangga muncul untuk lantai atas yang menjorok. Atap bawah hilang bila ada ruangan di atasnya.

## Kamera

framing() menghitung jarak dasar untuk Jelajah, interior, penyuntingan dan peta. Jarak penyuntingan mempertimbangkan panjang kapal, lunas dan ruang kontrol. Interior memusat pada satu bingkai, meredupkan lingkungan dan mempertahankan dunia di sekelilingnya. Pada 390 × 844 dengan zoom awal, ruang menempati sekitar 361 × 316 piksel CSS. Kamera mengikuti kaki, tanpa mengikuti ayunan kepala. Skala dan translasi dilunakkan bersama tanpa pegas.

Zoom disimpan sebagai pengali terpisah untuk jalan, interior dan penyuntingan. Saat konteks berubah kamera memakai pengali terakhir dalam konteks tujuan. Peta selalu dibuka pada ukuran penuh. Batas minimum memuat kapal dan maksimum 10 piksel CSS per unit. Gestur langsung mengikuti titik di bawah jari atau kursor. Pergeseran dilepas saat memilih tujuan perjalanan, berganti konteks atau memutar layar. Reduce motion mengikuti OS, membuat perpindahan langsung serta menghentikan ikan, asap dan riak bergerak.

Pointer ditangkap di kanvas. Satu jari baru menjadi ketukan saat dilepas dengan perpindahan kurang dari 8 piksel CSS. Geser melewati ambang atau hadirnya jari kedua membatalkan ketukan hingga semua jari terangkat. Kehilangan tangkapan dan pembatalan sentuhan tidak memicu perjalanan.

## Palka dan model

KET_data menyimpan ukuran, katalog, lampu, opsi pertumbuhan dan palet. model.parts mengatur haluan, buritan dan palka. Nilai 0 berarti lepas, 1/2 memilih dek atau atas untuk ujung kapal dan dua atau tiga ruang untuk palka. draft menyimpan pratinjau. model.types berisi indeks katalog per ID tetap. ID 0–3 adalah kiri atas, kanan atas, kiri dek dan kanan dek. ID 4/5 adalah haluan dan buritan. ID 6/7 adalah palka kiri dan kanan. ID 8 adalah ruang ketiga.

Tangga tengah berakhir di satu lorong datar yang menghubungkan seluruh palka. Ruang ketiga memakai buritan jika tersedia, atau haluan jika hanya sisi itu yang tumbuh. Bila belum ada perpanjangan, pratinjau tiga ruang menambahkan panjang dek di kiri tanpa memasang modul di atasnya. ID 8 membawa isinya jika harus berpindah sisi. Jendela bundar mengisi ujung panjang yang tidak ditempati. Warna lampu membedakan kaca akuarium, peti gudang, stoples pengawetan hasil panen, kamar laut dan pintu selam. Ikan bergerak di akuarium dan di balik jendela kamar. Pintu selam ditandai roda kuningan serta panah ke bawah. Ruang dapat dimasuki, pintu ke laut belum aktif.

## Pemindahan ke game dan hal terbuka

Gunakan ukuran fisik yang sama saat berlayar, berlabuh dan berjalan. Usulan untuk kamera pelayaran adalah memperlebar jarak berdasarkan batas lambung, tiang, lunas serta ruang manuver di dermaga. Saat berlabuh, kembalikan kamera ke karakter dan ingat zoom Jelajah. Uji batas tabrakan dermaga dan kedalaman air sebelum integrasi. Titik ikat rakit kelak mengikuti batas left di buritan. Rakit, jalur selam, produksi, dekorasi bebas, biaya dan penyimpanan belum dibuat.

Pertahankan koordinat y dunia = 252 + y lokal, pose, advanceArms, sprite dan sublangkah maksimal 1/120 detik. Hubungkan go/visit, inside, waktu, preferensi gerak dan HUD dengan game setelah disetujui. Lab gerak tetap mandiri.

## Biaya dan pemeriksaan

Langit dan laut dicache saat ukuran atau waktu berubah. Kapal, pantulan bermasker dan ubin interior dicache saat desain, waktu atau ukuran berubah. Kamera menggunakan ulang cache saat zoom. DPR layar dibatasi 4/3, skala cache kapal 3 dan interior 4. Tiap frame menyalin bagian latar yang terlihat, kapal, hingga 12 irisan pantulan, lapisan interior aktif, karakter serta bayangannya bila terlihat. Tambahan dinamis berupa asap, kilau, fokus dan hingga tiga ikan per akuarium. Sprite bergerak digambar sekali per frame. Kepala, badan dan pose diam dicache.

Chromium 156 headless, viewport 390 × 844, DPR perangkat 2, CPU 4× via CDP. Kapal terpanjang dengan tiga ruang terendam pada malam hari, perjalanan ke akuarium. Setelah pemanasan 750 ms dan sampel 6,3 detik, 376 jeda rAF rata-rata 16,67 ms (p95 16,8 ms), sekitar 60 fps. 377 callback rata-rata 2,09 ms (p95 4,5 ms), di luar komposisi akhir. Kenyamanan, ketajaman pembesaran tinggi dan performa HP fisik masih perlu dinilai.

Uji Chromium pada 390 × 844, 360 × 640, 844 × 390 dan 1366 × 768 mencakup sentuhan dua jari via CDP, geser, roda, zoom keyboard, ingatan jarak, Reduce motion, masuk dan keluar, Bangun, Tukar di kedua lantai, Tumbuh, Batal, Cat dan palka. Tidak terdeteksi error konsol. Lab gerak diuji terpisah dengan panah kiri. URL file lokal dibatasi lingkungan uji, sehingga HTML diuji dengan skrip yang sama disisipkan langsung. Simulasi 189 kunjungan di 27 bentuk terisi mencapai seluruh ID tujuan.

Lembar interaktif luring di luar repo mengindeks 6³ × 13² × (1 + 5² + 5³) = 5.512.104 susunan. Palet, atap, cerobong, waktu dan orientasi dapat dipilih terpisah. Tinjauan visual mencakup contoh dari semua 27 bentuk siang dan malam di dua orientasi, bukan setiap permutasi isi.
