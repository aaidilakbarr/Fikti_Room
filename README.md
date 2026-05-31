# FIKTI Room — UMSU Room Monitoring System

Aplikasi monitoring status ruangan berbasis web/mobile hybrid menggunakan **Apache Cordova**. Aplikasi ini dirancang khusus untuk memantau status kehadiran dosen di 12 ruang kelas yang tersebar di Lantai 6 dan Lantai 7 Gedung Kuliah FIKTI Universitas Muhammadiyah Sumatera Utara (UMSU).

Aplikasi ini menggunakan penyimpanan lokal (`localStorage`) sehingga dapat berjalan sepenuhnya secara mandiri (client-side) tanpa memerlukan infrastruktur server tambahan.

---

## 🌟 Fitur Utama

1. **Splash Screen Premium**: Menampilkan logo UMSU dengan efek *glassmorphism* modern dan animasi *float* mengambang yang dinamis.
2. **Sistem Peran (Role-Based Access)**:
   - 👨‍🎓 **Mahasiswa**: Akses informasi ruangan bersifat *Read-Only* secara *real-time*.
   - 🔑 **Relator Kelas**: Diberikan otorisasi untuk mengubah status kelas dengan validasi login password `"fikti123"`.
3. **Peta Tata Letak Koridor Fisik**: Ruangan dipetakan secara terstruktur mengikuti tata letak koridor nyata (Sisi Utara/Kiri & Sisi Selatan/Ranan) pada Lantai 6 dan Lantai 7.
4. **Detail Ruangan Pintar**: Menampilkan perbedaan tampilan visual antara kondisi kelas **Belum Dikonfirmasi** (Menunggu) dengan **Sesudah Dikonfirmasi** (Dosen Masuk / Tidak Masuk / Kosong).
5. **Fitur Pelengkap**: Pencarian interaktif, filter status kelas, transisi *Dark Mode* yang mulus, dan notifikasi berupa *Toast* instan setelah melakukan pembaruan status.

---

## 🛠️ Prasyarat Sistem

Sebelum menjalankan atau membangun aplikasi, pastikan komputer Anda telah terinstal:

- [Node.js](https://nodejs.org/) (Sangat direkomendasikan versi LTS)
- Apache Cordova CLI (Instal secara global melalui npm):
  ```bash
  npm install -g cordova
  ```
- Untuk melakukan Build Android APK:
  - Java Development Kit (JDK) 11 atau lebih baru
  - Android Studio beserta Android SDK Build-Tools & Platform-Tools

---

## ⚙️ Panduan Instalasi & Setup Projek

Ikuti langkah-langkah berikut untuk menyiapkan projek di direktori lokal Anda:

1. Masuk ke dalam direktori projek `LMS`:
   ```bash
   cd LMS
   ```
2. Instal dependensi npm yang diperlukan:
   ```bash
   npm install
   ```
3. Tambahkan platform target (opsional, contoh untuk pengembangan Android & Browser):
   ```bash
   cordova platform add browser
   cordova platform add android
   ```

---

## 🚀 Panduan Menjalankan Aplikasi

Aplikasi ini dikembangkan sebagai Single Page Application (SPA). Anda dapat menjalankannya dengan beberapa cara berikut:

### 1. Menjalankan di Peramban Web (Browser)
Ini adalah metode paling cepat dan direkomendasikan untuk tahap pengembangan atau pengujian antarmuka:
```bash
cordova run browser
```
*Aplikasi akan otomatis terbuka di peramban bawaan Anda di alamat `http://localhost:8000` (atau port lain jika bentrok).*

### 2. Menggunakan Layanan Server Cordova
Metode alternatif untuk menyajikan aset web secara lokal:
```bash
cordova serve
```
*Buka peramban dan akses alamat `http://localhost:8000`.*

### 3. Menjalankan di Emulator Android
Pastikan emulator Android sudah dibuat dan berjalan di Android Studio:
```bash
cordova emulate android
```

### 4. Menjalankan Langsung di Perangkat HP (USB Debugging)
Sambungkan HP Android Anda melalui kabel USB dengan fitur *USB Debugging* aktif:
```bash
cordova run android
```

---

## 📦 Panduan Build APK Android

Setelah melakukan perubahan kode dan siap untuk didistribusikan:

### 1. Build APK Versi Debug
Digunakan untuk pengujian internal:
```bash
cordova build android
```
Lokasi APK hasil build:  
`platforms/android/app/build/outputs/apk/debug/app-debug.apk`

### 2. Build APK Versi Release
Digunakan untuk rilis produksi (belum ditandatangani):
```bash
cordova build android --release
```
Lokasi APK hasil build:  
`platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk`

---

## 📂 Struktur Arsitektur Kode

Sistem ini dikembangkan secara modular agar mudah dipahami dan dikembangkan lebih lanjut:

| Lokasi Berkas | Deskripsi & Peran Kode |
| :--- | :--- |
| `config.xml` | Berkas konfigurasi utama Cordova (Nama aplikasi, paket ID, ikon, preferensi) |
| `www/index.html` | Entry point tunggal HTML (Single Page Application) |
| `www/css/index.css` | Sistem desain global, palet warna, layout koridor, modal, dan dark mode |
| `www/js/index.js` | Inisialisasi awal Cordova pada event `deviceready` |
| `www/js/data.js` | Daftar data awal ruangan, mata kuliah, dosen, dan skema warna status |
| `www/js/store.js` | Manajemen state lokal aplikasi yang terhubung ke `localStorage` |
| `www/js/router.js` | SPA Router sederhana berbasis URL Hash (`#dashboard`, `#room`, dll.) |
| `www/js/pages/splash.js` | Tampilan splash screen UMSU |
| `www/js/pages/roleSelect.js` | Logika dan visual halaman pemilihan peran (Mahasiswa & Relator dengan password) |
| `www/js/pages/dashboard.js` | Logika dashboard interaktif, sistem pencarian, filter, dan layout koridor kelas |
| `www/js/pages/roomDetail.js` | Logika halaman detail ruangan (terpisah antara kondisi Belum vs Sesudah Dikonfirmasi) |


## 🧹 Cara Reset Data Simulasi

Karena aplikasi ini menggunakan penyimpanan lokal `localStorage` pada peramban/perangkat:
- **Di Browser (Chrome/Edge)**: Tekan `F12` → Buka tab **Application** → Pilih **Local Storage** di menu kiri → Klik kanan alamat web aplikasi dan pilih **Clear** atau hapus key bernama `fikti_rooms` dan `fikti_role`.
- **Di Perangkat Android**: Buka **Pengaturan Perangkat** → **Aplikasi** → Cari **FIKTI Room** → Pilih **Penyimpanan** → Klik **Hapus Data**.
