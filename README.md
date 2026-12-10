# Kalkulator Sederhana

Aplikasi kalkulator berbasis web untuk perhitungan aritmetika dasar. Proyek ini dibuat menggunakan HTML, CSS, dan JavaScript murni tanpa library eksternal.

## Fitur

- Operasi aritmetika dasar: penjumlahan (`+`), pengurangan (`-`), perkalian (`×`), dan pembagian (`÷`).
- Dukungan angka desimal (`.`).
- Tombol `C` untuk mengosongkan layar tampilan.
- Layar tampilan bersifat `readonly` sehingga input hanya berasal dari tombol kalkulator.
- Penanganan kesalahan otomatis yang menampilkan `Error` saat ekspresi matematika tidak valid.
- Pembeda warna antar kategori tombol (angka, operator, hasil, dan reset) dengan efek hover.

## Teknologi

- **HTML5**: Struktur antarmuka layar dan grid tombol.
- **CSS3**: Penataan tata letak dengan Flexbox dan CSS Grid (4 kolom) serta transisi hover.
- **JavaScript (Vanilla)**: Manipulasi DOM, konversi simbol `×`/`÷` ke operator `*`/`/`, dan evaluasi ekspresi matematika.

## Struktur Proyek

```text
simple-calculator/
├── index.html   # Struktur halaman dan tombol kalkulator
├── style.css    # Styling tata letak, warna tombol, dan efek hover
└── script.js    # Logika input, reset layar, dan perhitungan
```

## Cara Menjalankan

Proyek ini berjalan langsung di browser tanpa perlu instalasi dependensi atau proses build.

1. Clone repositori ini:
   ```bash
   git clone https://github.com/RizalShidiq/Simple-Calculator.git
   ```
2. Masuk ke direktori proyek:
   ```bash
   cd Simple-Calculator
   ```
3. Buka berkas `index.html` langsung di browser, atau jalankan lewat ekstensi **Live Server** di VS Code.

## Rencana Pengembangan

Beberapa hal yang bisa ditambahkan pada iterasi berikutnya:

- Mengganti penggunaan `eval()` dengan parser ekspresi matematika sendiri agar lebih aman.
- Menambahkan dukungan input dari keyboard (`0-9`, operator, `Enter`, `Backspace`, `Escape`).
- Menambahkan tombol hapus satu karakter (`DEL`) dan riwayat perhitungan.
