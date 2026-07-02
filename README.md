# Jadwal Kuliah App

Aplikasi React Native (Expo) untuk Tugas Praktikum Pemrograman Mobile —
topik **Handling Lists & Data Rendering**. Menampilkan jadwal kuliah
menggunakan tiga teknik rendering list: `.map()`, `FlatList`, dan `SectionList`,
semuanya dengan data statis (hardcode).

## Struktur Proyek

```
jadwal-kuliah-app/
├── App.js                          # Entry point + Bottom Tab Navigator
├── data.js                         # Seluruh data statis (courses, meetings, scheduleByDay)
├── screens/
│   ├── RingkasanMatkulScreen.js    # Halaman A — menggunakan .map()
│   ├── DaftarPertemuanScreen.js    # Halaman B — menggunakan FlatList
│   └── JadwalPerHariScreen.js      # Halaman C — menggunakan SectionList
├── app.json
├── babel.config.js
└── package.json
```

## Fitur Sesuai Ketentuan Tugas

### A. Halaman Ringkasan Mata Kuliah (`.map()`)
- Menampilkan seluruh mata kuliah semester ini dari array statis `courses`.
- Setiap item menampilkan: nama mata kuliah, kode matkul, jumlah SKS, dan dosen pengampu.
- Menggunakan `key={item.id}` yang unik pada setiap item hasil `.map()`.

### B. Halaman Daftar Pertemuan (`FlatList`)
- Menampilkan 12 item pertemuan (memenuhi syarat minimal 10) dari array statis `meetings`.
- Setiap item menampilkan: nama mata kuliah, pertemuan ke-, topik, dan tanggal.
- Mengimplementasikan keempat props wajib:
  - `keyExtractor` → `item.id` sebagai key unik.
  - `ItemSeparatorComponent` → garis pemisah antar item.
  - `ListHeaderComponent` → judul & ringkasan total pertemuan di atas daftar.
  - `ListEmptyComponent` → tampilan pesan saat data kosong (ubah `DATA` menjadi `[]` di file screen untuk mengujinya).

### C. Halaman Jadwal per Hari (`SectionList`)
- Data `scheduleByDay` dikelompokkan berdasarkan hari (Senin–Jumat).
- Setiap item menampilkan: nama mata kuliah, ruangan, dan jam mulai–selesai.
- `renderSectionHeader` diberi gaya kontras (background gelap, huruf kapital, bold)
  agar nama hari terlihat jelas berbeda dari item biasa.

## Cara Menjalankan

1. Pastikan Node.js dan Expo CLI sudah terpasang.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Jalankan proyek:
   ```bash
   npx expo start
   ```
4. Scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan `a`
   untuk Android emulator / `i` untuk iOS simulator / `w` untuk web.

## Navigasi

Aplikasi menggunakan **Bottom Tab Navigator** (`@react-navigation/bottom-tabs`)
dengan 3 tab: **Ringkasan**, **Pertemuan**, dan **Jadwal**, sesuai tiga halaman
yang diminta pada tugas.
