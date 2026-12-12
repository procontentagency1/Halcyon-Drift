# Kettle · lab rumah perahu

Buka kettle.html bersama kettle.js. Semuanya sementara dan gratis. Ketuk ruangan untuk masuk, ketuk lagi untuk keluar, atau pilih tujuan lain. Panah kiri/kanan berjalan, atas/bawah menuju tangga, E memilih pintu terdekat, Esc kembali menjelajah. Tab dan Enter mengoperasikan tombol. Dalam Bangun, kiri/kanan memilih bingkai dan E mengonfirmasi tujuan Tukar.

## Pilihan desain

- Kabin Kakek di kiri atas mempertahankan jam, tanaman, cerobong dan tempat tidur. Tiga bingkai awal lain bebas diisi. Bingkai kosong menjadi beranda. Bangun mengganti langsung atau menukar dua isi. Belum ada bonus tetangga, biaya, penyimpanan, atau simulasi produksi.
- Tumbuh memberi dua posisi untuk setiap tambahan. Samping memanjang ke kanan, buritan ke kiri. Keduanya bisa di dek atau atas dengan penyangga otomatis. Palka kiri/kanan adalah lantai ketiga. Urutan bebas. Lepas menyembunyikan isi sampai bagian dipasang kembali dalam sesi ini.
- Satu tangga di x 0 menghubungkan dek −28, atas −88 dan palka +64. Mesin rute mengantar ke tangga, lalu ke pintu x pusat +19, kemudian ke tengah ruang. Tujuan baru bisa mengganti tujuan lama saat memanjat atau memakai pintu. Tidak ada lompatan atau berenang di sini. Mode sunting menghentikan rute dan menempatkan kaki di lantai terakhir.
- Kamera menampilkan seluruh kapal, diam selama berjalan. Mode sunting memakai 94% skala jelajah. Navigasi pindah ke kanan pada layar miring pendek. Uji lagi ukuran karakter saat kedua ujung sudah panjang di HP kecil.
- Cat menyediakan Senja, Teluk dan Plum. Atap runcing atau landai dan tutup cerobong berlaku untuk seluruh kapal. Dapur memakai tenda belang, rumah kaca memakai kaca lebar, kandang memakai pagar. Motif papan pintu, lis, garis tepi, lantai dan jarak antartiang sama. Atap bawah hilang jika ada ruangan di atasnya. Warna malam hanya melapisi kapal, cahaya lokal berpusat di kaca dan lentera. Pantulan dipotong di belakang palka.

## Data dan integrasi

KET_data menyimpan katalog, warna dan ikon. KET_lab.model memuat parts (0 lepas, 1/2 posisi), types (0 kosong, 1 dapur, 2 rumah kaca, 3 kandang, 4 kabin tetap), color, roof, stack dan night. ID 0–3 berturut-turut kiri atas, kanan atas, kiri dek, kanan dek. ID 4–6 mengikuti urutan Samping, Buritan, Palka. layout() menghasilkan slot lebar 72, batas lantai dan lambung dari model. Panggil sesudah perubahan struktur saja karena rute direset.

Untuk game, pisahkan rig bersama dari salinan lokal motion.js setelah lab disetujui. Pertahankan pose, advanceArms, sprite dan langkah waktu maksimal 1/120 detik. Hubungkan go/visit ke input game dan inside ke aksi modul. Pakai koordinat lokal dengan y dunia = 252 + y lokal, lambung awal −120…140 dan tiang 110. Puncak kabin dan cerobong sengaja lebih tinggi dari garis atap lama −138. Sesuaikan batas kamera dan area tabrak ketika lambung tumbuh. Ganti scenery, HUD dan jam lab dengan milik game. Hubungkan calm ke preferensi game. Reduce motion saat ini mengikuti OS, meniadakan asap, riak, ayunan dan transisi fasad.

## Verifikasi dan biaya

Lembar HTML terpisah mengindeks 4³ × 9³ = 46.656 susunan. Masing-masing ekstensi memiliki satu kondisi lepas dan dua posisi dengan empat pilihan isi. Pengali tampilan berupa tiga palet, dua atap, dua cerobong, dua waktu dan dua orientasi. Pemeriksaan visual memakai contoh dari 27 bentuk struktur, bukan pemeriksaan manual setiap permutasi. Simulasi 162 kunjungan pada 27 bentuk dengan semua bingkai terisi mencapai ID tujuan. Juga diuji Tukar, tangga keyboard, sentuh dan reduce motion.

Langit dan laut dicache saat kamera atau warna berubah. Kapal, interior per slot dan pantulan dicache saat desain berubah. Saat berjalan, tiap frame memakai satu blit latar, satu kapal, 12 irisan pantulan, sprite dan bila terlihat bayangannya, hingga enam kepul asap dan petunjuk tujuan. Fasad memakai lapisan interior terpisah sehingga fade tidak membangun ulang kapal. Kepala, badan dan pose diam dicache. Pose bergerak digambar sekali per frame. DPR dibatasi 1,5.

Chromium 156 headless, viewport 390 × 844, DPR perangkat 2, CPU 4× via CDP, kapal penuh malam, menuju palka setelah pemanasan 750 ms. Dalam 4,8 detik, 286 jeda rAF rata-rata 16,67 ms (p95 16,8), sekitar 60 fps. Durasi 287 callback rata-rata 2,71 ms (p95 4,2), di luar komposisi akhir browser. Angka ini untuk simulasi desktop, perlu penilaian di HP fisik. Kebijakan Chromium lingkungan uji memblokir file lokal sehingga pengujian memakai HTML dengan skrip yang sama disisipkan langsung. Halaman repo memuat skrip biasa relatif tanpa fetch atau modul.
