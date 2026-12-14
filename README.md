# Kalkulator Sederhana

Aplikasi kalkulator berbasis web untuk perhitungan aritmetika dasar yang dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript tanpa library eksternal.

🔗 **[Demo Langsung Aplikasi](https://simple-calculator-eta-peach.vercel.app)**

## Fitur

- Operasi aritmetika dasar (`+`, `-`, `×`, `÷`) dengan prioritas operator yang benar serta dukungan angka negatif dan desimal.
- **Parser Ekspresi Aritmetika Aman (Tanpa `eval()`)**: Evaluasi dilakukan menggunakan *recursive-descent parser* kustom dengan normalisasi presisi *floating-point* (misalnya `0.1 + 0.2 = 0.3`) dan deteksi pembagian dengan nol.
- **Dukungan Penuh Keyboard**: Input angka (`0-9`), desimal (`.`), operator (`+`, `-`, `*`, `/`), hitung (`Enter` / `=`), hapus satu karakter (`Backspace`), dan reset (`Escape` / `Delete`).
- **Tombol Kontrol Lengkap**: Tombol `C` (reset) dan `DEL` (hapus satu karakter terakhir) dengan tata letak grid 4 kolom yang rapi dan indikator fokus aksesibel (`:focus-visible`).
- **Validasi Input Otomatis**: Mencegah duplikasi titik desimal dalam satu angka dan menangani ekspresi tidak valid secara aman dengan menampilkan `Error`.

## Teknologi

- **HTML5**: Struktur semantik dengan atribut `aria-label` dan `data-*` tanpa inline `onclick`.
- **CSS3**: Flexbox, CSS Grid 4 kolom, `box-sizing: border-box`, dan status fokus aksesibel.
- **Vanilla JavaScript (ES6+)**: *Event delegation*, dukungan keyboard, dan *recursive-descent arithmetic parser* tanpa `eval()`.

## Struktur Proyek

```text
Simple-Calculator/
├── index.html   # Struktur halaman, layar tampilan, dan grid tombol
├── style.css    # Styling tata letak, warna kategori tombol, dan fokus aksesibel
├── script.js    # Parser aritmetika aman, validasi input, event delegation, & keyboard handler
└── README.md    # Dokumentasi proyek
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
