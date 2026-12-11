# Toy Storey — Sistem Kasir Toko Mainan (CLI)

| | |
|---|---|
| **Kelas / Kelompok** | T1-B / Kelompok-6 |
| **Mata Kuliah** | Pemrograman Dasar |
| **Tahun Akademik** | 2026/2027 |
| **Link Repository** | https://github.com/MuhamadIqbal-web/ToyStorey |

---

## A. Daftar Anggota & Pembagian Tugas

| No. | Nama Anggota | NIM | Akun GitHub | Tugas dan Tanggung Jawab |
|---|---|---|---|---|
| 1 | Muhamad Iqbal | 263140700111036 | @MuhamadIqbal-web | Membuat repository dan branch (main, develop, feature/*), menyusun proposal dan pembagian tugas. Struktur data (`interface Mainan`, `daftarMainan`, `nomorIdBerikutnya`, `cariIndeksById`, `buatIdMainan`), flowchart menu utama, kerangka menu, `main()`. `tanyaIndeksMainan`. `cariMainan` (Search: kata kunci, filter rentang harga, jumlah hasil, rata-rata). Draf laporan, README, dan review Pull Request. |
| 2 | Margareth Theresia Rotua Simanungkalit | 263140700111039 | @margarethsimanungkalit983 | Penyusunan proposal/laporan, identifikasi entitas dan properti data. `formatRupiah`. `cekAngkaValid` dan `tanyaYaTidak` (validasi input). `tampilDetailMainan`. `ubahMainan` (Update). `tanyaStatusPembeli`, `tambahKeKeranjang`, `hitungPersenDiskon` (pendukung Transaksi). |
| 3 | Ranu Saputro | 2263140700111040 | @ranusaputro | Penyusunan proposal (data diri, kontribusi tim). `tambahMainan` (Create). `lihatMainan` (Read semua data dan detail ID). `hapusMainan` (Delete dengan konfirmasi y/n). `cetakStruk` dan `prosesTransaksi` (Transaksi). |

---

## B. Deskripsi Aplikasi

**Toy Storey** adalah aplikasi kasir toko mainan berbasis console (terminal) yang dibuat dengan TypeScript. Aplikasi membantu kasir melakukan transaksi penjualan dan mengelola daftar mainan yang dijual.

Catatan desain: stok mainan **tidak dilacak**. Mainan yang sudah habis dihapus secara manual dari daftar lewat fitur Hapus. Daftar mainan berupa satu daftar tanpa kategori.

---

## C. Daftar Fitur

### 1. Transaksi (kegiatan kasir)
- Meminta nama pembeli dan status pembeli (**Member** / **Non-Member**).
- Menampilkan daftar mainan, lalu kasir memilih satu atau beberapa mainan sekaligus (keranjang) beserta jumlahnya. Mainan yang sama otomatis digabung.
- Pilihan **bungkus kado** (+Rp10.000).
- Menghitung diskon dan mencetak **struk** (subtotal, diskon, biaya kado, total bayar). Transaksi tidak disimpan.

**Aturan diskon:**
1. **10%** jika subtotal **lebih dari Rp120.000** atau ada mainan promo di keranjang.
2. Jika tidak, **7%** untuk Member.
3. Selain itu, tanpa diskon.

Biaya kado ditambahkan setelah diskon: `Total = Subtotal - Diskon + Biaya Kado`.

### 2. Kelola Daftar Mainan (CRUD + Search)
| Fitur | Penjelasan |
|---|---|
| **Create** | Menambah mainan baru (nama, harga, status promo) dengan ID otomatis (`M-017`, dst.) dan validasi input. |
| **Read** | Menampilkan semua mainan secara rapi, atau detail satu mainan berdasarkan ID. |
| **Update** | Mengubah data berdasarkan ID. Data lama ditampilkan dulu, kolom boleh dilewati (Enter), input baru divalidasi. |
| **Delete** | Menghapus mainan berdasarkan ID dengan konfirmasi (y/n). |
| **Search** | Mencari berdasarkan kata kunci nama (tidak sensitif huruf besar/kecil), filter rentang harga, menampilkan jumlah hasil dan rata-rata harga. |

### 3. Validasi input
Input kosong, bukan angka, angka negatif atau nol, ID tidak ditemukan, dan pilihan menu di luar daftar ditolak dengan pesan yang jelas tanpa program berhenti.

---

## D. Cara Instal & Menjalankan

**Prasyarat:** [Node.js](https://nodejs.org) (disarankan versi 18 ke atas) dan Git.

```bash
# 1. Salin repository
git clone https://github.com/MuhamadIqbal-web/ToyStorey.git
cd ToyStorey

# 2. Pasang dependensi
npm install

# 3. Jalankan program
npx ts-node src/index.ts
```

**Alternatif (kompilasi dulu):**
```bash
npx tsc
node dist/index.js
```

Untuk keluar dari aplikasi, pilih menu `0` (Keluar).

---

## E. Struktur Proyek

```
ToyStorey/
├── src/
│   └── index.ts        # seluruh kode program
├── docs/               # laporan dan flowchart
├── package.json
├── tsconfig.json
└── README.md
```

---

## F. Alur Menu

```
MENU UTAMA
├── 1. Transaksi
├── 2. Kelola Daftar Mainan
│    ├── 1. Tambah Mainan   (Create)
│    ├── 2. Lihat Mainan    (Read)
│    ├── 3. Ubah Mainan     (Update)
│    ├── 4. Hapus Mainan    (Delete)
│    ├── 5. Cari Mainan     (Search)
│    └── 0. Kembali
└── 0. Keluar
```

---

## G. Proses Pengerjaan

| Progress | Kegiatan |
|---|---|
| **1** | Membuat repository Public, struktur awal project, program "Hello console", commit tiap anggota, README awal, proposal dan draf laporan di `docs/`. |
| **2** | Flowchart menu utama, desain struktur data dan fungsi, kerangka menu (loop dan `switch`). |
| **3** | Fitur **Create** dengan validasi input dan ID unik. |
| **4** | Fitur **Read** (semua data dan detail berdasarkan ID, kasus tepi data kosong dan ID tidak ditemukan). |
| **5** | Fitur **Update** dan **Delete** (konfirmasi y/n). |
| **6** | Fitur **Search** dan **Transaksi**, integrasi seluruh ketentuan materi. |
| **7** | Finalisasi kode, laporan, dan README. |

Alur kerja Git: `main` (rilis) ← `develop` ← `feature/*`. Setiap perubahan digabung lewat Pull Request yang di-review anggota lain.

---

## H. Tabel Kontribusi per Progress

| Progress | Iqbal | Ranu | Margareth |
|---|---|---|---|
| 1 | Repository, branch, proposal, pembagian tugas | Penyusunan proposal | Penyusunan proposal |
| 2 | Struktur data, flowchart, kerangka menu | Fungsi validasi input dasar | `formatRupiah` |
| 3 | `main()` | `tambahMainan` (Create) | `cekAngkaValid`, `tanyaYaTidak` |
| 4 | `tanyaIndeksMainan` | `lihatMainan` (Read) | `tampilDetailMainan` |
| 5 | Draf laporan dan README | `hapusMainan` (Delete) | `ubahMainan` (Update) |
| 6 | `cariMainan` (Search) | `cetakStruk`, `prosesTransaksi` | `tanyaStatusPembeli`, `tambahKeKeranjang`, `hitungPersenDiskon` |
| 7 | Finalisasi laporan dan README | Finalisasi kode | Finalisasi laporan |

Riwayat lengkap dapat dilihat di tab **Commits** dan **Insights → Contributors** pada repository.

---

## I. Screenshot

| No. | Tampilan | Gambar |
|---|---|---|
| 1 | Menu utama | ![Menu utama](docs/screenshots/ss1-menu-utama.png) |
| 2 | Create dan validasi input | ![Create](docs/screenshots/ss2-create.png) |
| 3 | Read (semua data, detail ID, data kosong) | ![Read](docs/screenshots/ss3-read.png) |
| 4 | Update | ![Update](docs/screenshots/ss4-update.png) |
| 5 | Delete | ![Delete](docs/screenshots/ss5-delete.png) |
| 6 | Search | ![Search](docs/screenshots/ss6-search.png) |
| 7 | Transaksi dan struk | ![Transaksi](docs/screenshots/ss7-transaksi.png) |
