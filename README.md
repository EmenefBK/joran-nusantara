# Joran Nusantara

Permainan memancing 3D untuk seorang pemain. Buka menggunakan pelayar dengan sokongan WebGL.

## GitHub Pages

Letakkan kandungan folder ini terus di akar repositori pada cabang `main`. Pastikan `index.html`, `favicon.ico`, `css/`, `js/` dan `assets/` berada pada aras yang sama. Kekalkan nama fail dan penggunaan huruf besar atau kecil.

Dalam **Settings → Pages**, pilih **Deploy from a branch**, kemudian **main → / (root) → Save**. Buka pautan yang dipaparkan oleh GitHub selepas penerbitan selesai.

## Ujian tempatan

Jalankan arahan ini dari folder yang mengandungi `index.html` dengan Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Buka [permainan tempatan](http://127.0.0.1:8000/). Tekan Ctrl+C untuk menghentikan pelayan. Gunakan pelayan HTTP kerana pelayar boleh menyekat pemuatan tekstur melalui fail tempatan.

## Kawalan

- Tahan dan lepaskan klik kanan untuk membaling. Klik kiri untuk sentap dan tahan untuk karau.
- WASD untuk berjalan. Tetikus untuk menoleh. R untuk pusatkan pandangan.
- B untuk umpan, P untuk pelampung dan M untuk lokasi.
- F untuk fokus automatik, Z untuk zum dan H untuk paparan tanpa antara muka.

## Fail

- `css/game.css` mengawal paparan dan susun atur.
- `js/game.js` mengandungi logik, data dan animasi permainan.
- `js/three.min.js` ialah pustaka Three.js. Lihat [lesen Three.js](js/THREE-LICENSE.txt).
- `assets/` menyimpan audio, lokasi, tekstur dan helaian imej ikan, umpan, joran dan kekili. Kedudukan gambar dalam setiap helaian digunakan oleh permainan.

Kemajuan Kerjaya disimpan dalam localStorage pelayar mengikut alamat asal laman. Simpanan daripada fail HTML tempatan tidak berpindah secara automatik ke GitHub Pages. Mod Bebas menggunakan rekod sementara.

## Pancing udang

Tekan **Pancing udang** di bawah lokasi dan beli Joran Udang Buluh dengan RM20. Tekan M untuk memilih Lubuk Jenggo di Teluk Intan. Kesemua lapan udang biasa boleh dipancing di sini dengan cacing tanah. Pilih umpan lain melalui B.

Tahan klik kanan dan lepaskan untuk membaling. Tunggu getuan pertama berlalu. Apabila arahan **Angkat perlahan** muncul, tekan dan tahan klik kiri. Lepaskan seketika apabila tegangan tinggi. Tekan semula sebelum tali kendur. Untuk memancing ikan semula, pilih **Tukar ke ikan** dan pasang set ikan.

Buka **Kedai Pak Mat → Catalog Si Pemancing → Udang Lagenda** dan tekan gambar untuk melihat lokasi, umpan dan waktu. Enam udang lagenda ialah rekaan permainan. Peluang setiap satu ialah 10% bagi setiap sambaran jika semua syarat dipenuhi.

Joran udang menggunakan batu ladung secara automatik. Tunggu umpan sampai ke dasar dan perhatikan getuan halus di hujung joran. Lenturan bertambah semasa mengarau dan berkurang apabila tali dikendurkan. Tetapan pelampung untuk ikan dikekalkan.
