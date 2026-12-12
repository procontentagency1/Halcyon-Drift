# Rakit Kakek · lab kebun dan ternak

Buka `lab/raft.html` di peramban. Ketiga berkas HTML, raft.js dan kettle.js perlu berada di direktori yang sama. Muat ulang untuk kembali ke pagi pertama. Tas sekadar penghitung hasil selama halaman terbuka.

## Mencoba satu pagi

1. Tahan **Siram** sampai ujung, lalu tahan **Panen** untuk kembali. Pilih **Benih** sekali untuk menanam sepanjang baris yang kosong. Ketuk satu tanaman untuk merawatnya sesuai kondisi. Ada lobak, wortel dan tomat. Tanah gelap dengan tetes biru berarti basah, kilau berarti matang.
2. Ketuk tengah Shell Coop untuk mendekati dan mengelus Puffhen. Palung ada di kiri dan sarang di kanan. Tiga tombol di dekat kandang membantu saat jari menutupi sasaran. Pakan cukup sekali. Setelah mengambil telur, coba **Hari berikutnya**.
3. Ketuk pot di permukaan air untuk mengumpulkan herba dari dek. Ketuk keranjang di bawahnya lalu tahan **Tarik**. Setelah sampai di posisi tarik, perlu 1,45 detik untuk mengangkatnya. Melepas lebih awal mengembalikan keranjang. Tiram perlu dua malam sampai siap lagi.
4. **Peta** memperlihatkan seluruh rangkaian. Ketuk tujuan untuk kembali mendekat. **Grow** menambah bagian baru di kiri dan membuka **Tata**. Pilih bagian, ketuk bingkai, pilih isi dan tekan **Kembali**. Kunjungi juga ruangan Kettle dari peta. Untuk mengubah rumah, gunakan lab Kettle tersendiri.
5. Di PC, panah kiri dan kanan berjalan, atas dan bawah pindah tingkat. E berinteraksi, Shift+E untuk garis air. Tahan spasi untuk menyiram atau menarik tiram, Shift+spasi untuk panen. Panah mendatar saat menyiram bisa mengubah arah. M membuka peta, T menata, G menambah bagian, N memajukan hari. Saat menata, panah memilih bingkai, Tab dan Enter memilih tombol. Esc menutup. Roda, + dan − untuk zoom, 0 mengembalikan jarak otomatis.

## Ruang dan keterbacaan

- Sambungan papan dari buritan ke x −194 sejajar dek y −28. Tiap bagian selebar 336 punya tiga kolom 112, masing-masing dengan tiga bingkai vertikal. Penambahan hanya menggeser batas kiri. Kandang setinggi 84 untuk tokoh sekitar 42. Atap berhenti di y −128. Satu tingkat saja menjaga rumah Kettle tetap paling tinggi.
- Garis air y 0 memisahkan ponton dan jaring. Tiga pilihan di permukaan ialah tambak garam, pot terapung dan jaring ikan. Pembatas hijau kebiruan, cahaya miring, gelembung dan kilau hasil menjaga lapisan bawah terbaca tanpa menumpuk pantulan rumah di atas jaring.
- Tangga per bagian turun ke jalur aman y 108. Tudung gelembung muncul otomatis. Tidak ada kendali renang, batas napas atau bahaya. Penghubung antartingkat lewat dek, termasuk dari lantai atas Kettle. Kecepatan lokal 58 satuan/detik, perjalanan jauh sampai 154 dan tangga 52. Alternatif untuk kapal 4–5 bagian adalah satu titik pengambilan dari dek per bagian jika perjalanan terlalu lama.
- Kamera berjalan membidik lebar sekitar 224 satuan di HP tegak. Saat turun, kamera masih menyisakan dek sebagai acuan. Waktu mendekati hewan di dalam bangunan, fasad memudar dan kamera merapat. Bukaan besar memperlihatkan hewan dari luar. Fokus bertahan saat berpindah antara palung dan sarang. Di layar pendek kontrol pindah ke kanan. Peta dipakai untuk perjalanan jauh, Tata memperbesar satu bagian agar sembilan sasaran tetap mudah dipilih.
- Cubit dan geser memakai pengendali Kettle. Dua jari atau geseran minimal 8 piksel membatalkan ketukan. Tombol tahan menangkap pointer sendiri. Karakter otomatis menyusuri bedeng lima titik berjarak 20, sehingga satu ibu jari cukup. Reduce motion memindahkan kamera langsung, menghentikan ayunan hewan dan menampilkan hasil di tempat.

## Siklus dan isi

`RAFT_data` memisahkan katalog dan tiga susunan awal. `world.parts` berisi sembilan sel per bagian, urut per lapisan dari kiri. Setiap sel menyimpan keadaan per pilihan dalam `states`. Jika isi diganti sementara, keadaan lama dibekukan sampai dipasang lagi. `pending` menyimpan tujuan dan aksi sesudah tiba, `held` untuk aksi berkelanjutan. Hanya sel terpasang yang berganti hari.

- Tanaman basah naik satu tahap per malam dari benih ke tunas ke matang. Tanaman kering menunggu. Sea peach, Lantern plum, Sea lime dan Pearl fig sengaja berbuah setiap pagi agar semua dapat dibandingkan dalam satu sesi. Hasil permukaan dan tirai kelp tersedia lagi esok pagi. Malam hanya mengubah cahaya dan pose istirahat. Kalender musim belum berjalan.
- Satu hewan per kandang atau kolam. Puffhen memberi telur, Milk snail di Kelp Barn memberi susu, Wool ray memberi bulu, Truffle seal memberi truffle laut atau mutiara setiap hari ketiga saat diambil. Moon manatee tersedia sebagai pratinjau penghasil krim laut. Reaksi meliputi kepakan sayap, gelembung siput, sirip pari, goyangan anjing laut dan cahaya bulan. Keranjang tiram menghasilkan mutiara secara terpisah.
- Hasil awal langsung tersedia. Elus dan pakan hari ini mengisi kembali satu tempat hasil esok hari. Hasil yang belum diambil tetap ada. Melewatkan hari tidak menyakiti hewan. Belum ada konsumsi stok pakan, harga, save, cuaca, dekorasi loteng atau pembukaan bertahap hewan.

## Kinerja dan uji

`kettle.js` memasang pengendali tambahan hanya bila `RAFT_create` tersedia sebelum inisialisasi. Rakit menggunakan tokoh, jalur, kamera, langit dan gambar kapal yang sama. Cache per sel memisahkan dinding, fasad dan tempat hasil. Tangga, jembatan dan lapisan laut memakai kanvas bersama. Sel di luar lebar kamera dilewati saat menggambar. Pose hewan, karakter, efek, penarikan dan perubahan isi merupakan pekerjaan dinamis.

Chromium headless 390 × 844, DPR 2, CPU 4× lebih lambat melalui CDP. Sampel sekitar 6 detik setelah pemanasan. Waktu callback mengukur JavaScript dan pengiriman perintah gambar, tidak mencakup semua biaya GPU.

| Adegan | fps dari interval RAF | Callback rata-rata | Persentil 95 |
| --- | ---: | ---: | ---: |
| Siram, panen dan siram lagi | 58,3 | 4,12 ms | 6,3 ms |
| Peta malam, tiga bagian, 9 kandang dan 9 kolam | 59,5 | 2,04 ms | 3,0 ms |

Uji Chromium mencakup sentuhan, cubit, geser, roda, keyboard, Tata dan rute dari bawah air ke lantai atas lalu kembali pada 390 × 844, 360 × 640, 844 × 390 dan 1366 × 768. Siklus perawatan diuji di 390 × 844. Uji ulang Kettle serta gerak berjalan tanpa kesalahan konsol yang teramati. Angka ini belum mengukur panas, memori atau latensi sentuh di HP fisik.

## Saat masuk game

Pisahkan pengendali lab dari renderer dan rute bersama. Beri ID persisten untuk bagian, isi dan hewan. Simpan data murni tanpa kanvas. Kaitkan pertumbuhan, musim buah, peluang mutiara, pakan kelp dan hasil ke satu pergantian hari game. Ganti pratinjau manatee dengan pembukaan tahap lanjut. Tambahkan templat keempat dan kelima setelah uji memori cache dan waktu jalan. Uji khusus di HP tegak apakah ketukan dekat batas permukaan tepat sasaran dan apakah peta panjang masih cukup jelas. Jika terlalu kecil, coba pilih bagian dahulu di peta sebelum memilih tujuan.
