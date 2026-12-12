# Kettle · lab gerak

Buka motion.html bersama motion.js. Ketuk pot dua kali dengan jeda sampai gerakan selesai untuk panen lalu siram. Ketuk pintu untuk masuk atau keluar, laut untuk tercebur. Panah atas/bawah memilih satu lantai, bawah dari dek menuju laut. Spasi melompat. E memakai pintu terdekat atau memperagakan aksi. Di rumah kaca, dekati pot untuk memakai E.

## State dan skala

- idle ↔ walk. Langkah mengikuti jarak, putar badan dan gerak susulan mengikuti waktu. Ketuk menyusun rute walk → climb → walk, dengan door saat melintasi pintu. Ketukan selama animasi disimpan sampai selesai. Di buritan, cross → climb → board menghubungkan dua lantai.
- prep → air → land → idle. Lantai bisa ditembus saat naik. Dari lantai atas bisa lompat ke atap. Jatuh atau terjun → air → splash → swim → climb → board → shake → idle.
- door, harvest, water kembali ke idle. Saat pintu terbuka, dinding depan memudar. Aksi bergantian tanpa inventaris atau perubahan tanaman.
- Setelan speed 58 u/dtk (lab lebih dekat daripada game, jadi 40 terasa lelet), height 54 u, sway 0,55, lag 0,75. Panjat 52 u/dtk, menyeberang dan naik ke dek 50 u/dtk. Durasi aksi: pintu 0,5 dtk, panen 0,8, siram 1,0, menepis air 0,55. Ketukan atau tombol baru langsung memotong idle, walk, panen, siram, menepis air dan mendarat. Langkah rata-rata sekitar 11,65 u dengan variasi hingga 1,32 u. Kaki menapak selama 40% siklus, lalu tumit naik dan lutut menekuk. Badan condong sekitar 4°, kepala mengimbangi putaran dada. Paha dan betis masing-masing 3,6 satuan gambar. Posisi pergelangan menentukan tekukan lutut dan batas tinggi pinggul. Bahu dan siku memakai pegas teredam dengan kecepatan sudut masing-masing. Kaki depan mengikuti fase langkah atau bergantian saat lompat di tempat. Reduce motion mengikuti preferensi OS saat dibuka, tinggi 48%, tanpa persiapan, deformasi, ayunan atau gerak susulan. Kamera tidak mengikuti busur lompat.
- Ancang-ancang 145 ms dari diam hingga 92 ms saat berlari. Pinggul mundur, tangan terayun ke belakang lalu kaki tumpu melurus. Percepatan naik 1.200 dan turun 2.250 u/dtk². Pada tinggi 54 u, naik 300 ms lalu turun 219 ms ke lantai asal. Kecepatan awal horizontal mengikuti momentum hingga 1,65×. Tangan depan membuka saat meluncur. Kaki menjulur sesuai prediksi perpotongan lintasan dengan lantai. Pendaratan 175 ms menyerap benturan lewat lutut dan meneruskan langkah jika arah ditahan.
- Skala dasar min(lebar/480, tinggi/360). Di layar sempit, ruang ekstra memperlihatkan langit dan laut. Zoom 1× di 390×844 memberi 0,8125 px/u. Awal 1,45× tegak dan 1,15× miring/PC. Karakter sekitar 40 u atau 47 px di HP tegak saat dibuka.

## Badan lentur dan panjat

- Paha dan betis, lengan atas dan lengan bawah memakai tulang yang sama, tapi digambar sebagai satu lengkungan (`hose`, `armHose`): garis tepi dulu, lalu warna, supaya sendi menekuk dan tidak terlihat seperti engsel boneka kayu. Lengan baju berakhir di manset lembut di siku.
- Panjat dilihat dari belakang (`drawClimber`): tangan bergantian memegang rel tangga, kaki di sisi berlawanan naik, syal berayun.
- Langkah rata-rata 13,6 u (dulu 11,65), condong saat jalan 0,115 rad, kepala mengangguk sedikit tiap langkah. Badan meregang saat naik dan memipih saat ancang-ancang dan mendarat (`stretch`, 0,9 sampai 1,1, diskalakan di pinggul dengan volume tetap). Kamera tidak ikut.
- Saat panjat, tangan dan kaki memegang anak tangga (`grip`, jarak 8 u): diam di dunia selama tiga perempat siklus, lalu pindah ke anak tangga berikutnya; kaki bergerak bersama tangan di sisi berlawanan.
- Kaki lebih panjang: tulang paha dan betis 4,3 satuan gambar (dulu 3,6), `LEG` dan `LEG_UP`. Badan atas, kepala dan baju naik 1,4 satuan gambar tanpa berubah bentuk. Karakter jadi sekitar 2 u lebih tinggi. Kalau dipindah ke game, `headTop` dan posisi gelembung ucapan ikut naik.
- Belum diubah: dada dan celana kodok tetap terlihat dari depan saat berjalan.

## Biaya

Chromium 156 headless tanpa GPU, 390×844, DPR 2 dibatasi 1,5 untuk canvas, CPU 4× lebih lambat via CDP. Rute ke pot, 206 frame setelah pemanasan. Durasi callback rata-rata 8,82 ms (p95 17,4 ms). Jeda rAF rata-rata 30,10 ms (p95 50 ms), sekitar 33 fps. Target 60 fps belum tercapai di simulasi ini. Uji lagi di HP fisik.

Hitungan metode Canvas 2D per frame setelah cache hangat, tanpa setter properti. Diam 83 di layar, jalan 83 di layar + 103 pada sprite. Dua drawImage karakter sudah termasuk, masing-masing untuk tubuh penuh dan pantulan. Pembuatan cache, efek aksi dan resize menambah biaya.

## Pemindahan

1. Ambil floors, entrances, pembuat rute dan update(dt). Kaki memakai koordinat lokal Kettle dengan y dunia 252 + y lokal. Ganti tombol lab dengan input game. Jalankan dt dalam detik dengan sublangkah maksimal 1/120 dtk.
2. Panggil pose() sekali. Teruskan ke drawPerson2(c,x,y,dir,pose) atau gunakan sprite(pose) untuk dua lintasan. Titik kaki di (40,52) pada bidang 80×64. Balik sumbu Y dengan skala −0,5 untuk pantulan. Cache pose diam, kepala dan badan harus dibersihkan saat palet atau aksesori berubah.
3. Hubungkan calm ke CALM dan MO, serta doors ke opasitas fasad game. Pertahankan kamera dan seni kapal game.

Asumsi lab memakai palet bawaan personRaw tanpa aksesori opsional, atap bisa dijalani x −86…12, pintu rumah kaca di x −39. Perjalanan pulang dari air otomatis. Panen dan siram juga bisa dicoba jauh dari pintu. Setelan sementara sampai halaman dimuat ulang.
