import * as readline from "readline-sync";

// ==================== BAGIAN 1: TIPE DATA ====================
// interface = "cetakan" yang menentukan properti apa saja yang dimiliki sebuah data Mainan
interface Mainan {
    idMainan: string;   // kode unik mainan, contoh: "M-001"
    namaMainan: string; // nama mainan, contoh: "Lego Batman"
    harga: number;      // harga satuan dalam rupiah
    promo: boolean;     // true = mainan promo (otomatis diskon 10%)
}

//BRANCH: feature/transaksi
// Cetakan untuk satu baris barang di keranjang belanja saat transaksi
interface ItemKeranjang {
    idMainan: string;     // kode mainan yang dibeli
    namaMainan: string;   // nama mainan (diambil dari daftar mainan)
    hargaSatuan: number;  // harga satuan (diambil dari daftar mainan)
    jumlahBarang: number; // jumlah yang dibeli
    subTotal: number;     // hargaSatuan x jumlahBarang
    promo: boolean;       // true jika mainan ini termasuk promo
}

// ==================== BAGIAN 2: DATA AWAL (SEED) ====================
// [BRANCH: feature/struktur-data]
// const dipakai karena "kotak" array-nya tidak diganti, hanya isinya yang akan bertambah/berkurang
const daftarMainan: Mainan[] = [
    { idMainan: "M-001", namaMainan: "Lego Batman", harga: 80000, promo: false },
    { idMainan: "M-002", namaMainan: "Lego Star Wars", harga: 140000, promo: false },
    { idMainan: "M-003", namaMainan: "Lego Marvel", harga: 120000, promo: false },
    { idMainan: "M-004", namaMainan: "Lego Indiana Jones", harga: 90000, promo: false },
    { idMainan: "M-005", namaMainan: "Lego Ninja Go", harga: 50000, promo: false },
    { idMainan: "M-006", namaMainan: "Madara", harga: 95000, promo: false },
    { idMainan: "M-007", namaMainan: "Naruto", harga: 85000, promo: false },
    { idMainan: "M-008", namaMainan: "Itachi", harga: 90000, promo: false },
    { idMainan: "M-009", namaMainan: "Sasuke", harga: 85000, promo: false },
    { idMainan: "M-010", namaMainan: "Darth Father", harga: 150000, promo: false },
    { idMainan: "M-011", namaMainan: "Yoda", harga: 120000, promo: true },
    { idMainan: "M-012", namaMainan: "Spider Man", harga: 155000, promo: false },
    { idMainan: "M-013", namaMainan: "Iron Man", harga: 145000, promo: false },
    { idMainan: "M-014", namaMainan: "Batman", harga: 120000, promo: false },
    { idMainan: "M-015", namaMainan: "Mobil", harga: 75000, promo: false },
    { idMainan: "M-016", namaMainan: "Helikopter", harga: 150000, promo: false },
];

// let dipakai karena nilainya akan terus bertambah setiap ada mainan baru
// (pakai penghitung sendiri supaya ID tidak kembar walaupun ada mainan yang dihapus)
let nomorIdBerikutnya: number = 17;

// [BRANCH: feature/transaksi]
// Nilai-nilai tetap aturan transaksi (const karena tidak pernah berubah)
const BIAYA_BUNGKUS_KADO: number = 10000;     // biaya bungkus kado (Rp)
const BATAS_SUBTOTAL_DISKON: number = 120000; // subtotal di atas ini mendapat diskon 10%
const DISKON_BESAR: number = 0.1;             // diskon 10% (subtotal > 120.000 atau ada mainan promo)
const DISKON_MEMBER: number = 0.07;           // diskon 7% khusus Member

// [BRANCH: feature/struktur-data]
// Fungsi dengan parameter dan return: mencari posisi (indeks) mainan di array berdasarkan ID
// Mengembalikan -1 jika ID tidak ditemukan
function cariIndeksById(id: string): number {
    const idCari: string = id.trim().toUpperCase(); // rapikan input: buang spasi dan jadikan huruf besar
    // findIndex: menelusuri array sampai menemukan mainan dengan ID yang sama
    return daftarMainan.findIndex((mainan) => mainan.idMainan === idCari);
}

// Fungsi dengan parameter dan return: membuat teks ID dari sebuah nomor, contoh 17 -> "M-017"
function buatIdMainan(nomor: number): string {
    return "M-" + String(nomor).padStart(3, "0"); // padStart melengkapi angka dengan 0 di depan
}
// Format Rupiah
// ==================== BAGIAN 3: FUNGSI TAMPIL ====================
// [BRANCH: feature/format-rupiah]
// Fungsi dengan parameter dan return: mengubah angka 80000 menjadi teks "Rp80.000"
function formatRupiah(angka: number): string {
    return "Rp" + angka.toLocaleString("id-ID"); // toLocaleString("id-ID") memberi titik pemisah ribuan
}

// Fungsi void: menampilkan SATU baris mainan (dipakai oleh daftar mainan dan hasil pencarian)
function tampilBarisMainan(mainan: Mainan): void {
    let tandaPromo: string = "";
    // jika mainan promo, tambahkan label PROMO di belakang harga
    if (mainan.promo) {
        tandaPromo = " (PROMO)";
    }
    console.log(
        `${mainan.idMainan} | ${mainan.namaMainan.padEnd(20)} | ${formatRupiah(mainan.harga)}${tandaPromo}`
    );
}

// Fungsi void: hanya menampilkan ke layar, tidak mengembalikan nilai
function tampilDaftarMainan(): void {
    console.log("\n========== DAFTAR MAINAN ==========");

    // jika array kosong, beri tahu pengguna lalu hentikan fungsi
    if (daftarMainan.length === 0) {
        console.log("Daftar mainan kosong.");
        return;
    }

    let nomorBaris: number = 0; // penghitung baris yang sudah ditampilkan
    // for...of: ulangi sekali untuk setiap mainan di dalam array
    for (const mainan of daftarMainan) {
        tampilBarisMainan(mainan);
        nomorBaris += 1; // compound: tambah 1 setiap selesai menampilkan satu baris
        // % (sisa bagi): setiap kelipatan 5 baris diberi garis pemisah agar daftar mudah dibaca
        if (nomorBaris % 5 === 0 && nomorBaris < daftarMainan.length) {
            console.log("-".repeat(45));
        }
    }
    console.log(`Total: ${daftarMainan.length} mainan`);
}
// Menu

// ==================== BAGIAN 4: ALAT BANTU INPUT & VALIDASI ====================
// [BRANCH: feature/menu]
// Fungsi dengan parameter dan return: menampilkan pertanyaan, lalu mengembalikan jawaban (string)
function tanya(pertanyaan: string): string {
    const jawaban: string = readline.question(pertanyaan); // program berhenti di sini sampai pengguna menekan Enter
    return jawaban.trim(); // trim() membuang spasi di awal dan akhir jawaban
}
// [BRANCH: feature/create]
// Fungsi dengan parameter dan return: true jika teks berupa angka valid dan lebih dari 0
function cekAngkaValid(teks: string): boolean {
    const angka: number = Number(teks); // Number("abc") menghasilkan NaN, Number("") menghasilkan 0
    // semua syarat harus terpenuhi: tidak kosong, angka yang sah (bukan NaN/Infinity), dan lebih dari 0
    return teks !== "" && Number.isFinite(angka) && angka > 0;
}

// Fungsi dengan parameter dan return: bertanya y/n berulang sampai jawabannya benar
// Mengembalikan true jika jawabannya "y", false jika "n"
function tanyaYaTidak(pertanyaan: string): boolean {
    let jawaban: string = "";
    // do...while: pertanyaan pasti ditampilkan minimal sekali, lalu diulang selama jawaban salah
    do {
        jawaban = tanya(pertanyaan + " (y/n): ").toLowerCase(); // toLowerCase: "Y" dan "y" dianggap sama
        if (jawaban !== "y" && jawaban !== "n") {
            console.log("Input tidak valid! Ketik y atau n.");
        }
    } while (jawaban !== "y" && jawaban !== "n");
    return jawaban === "y";
}

// [BRANCH: feature/create]  (Ranu)
function tambahMainan(): void {
    console.log("\n========== TAMBAH MAINAN ==========");

    // 1) Input nama: diulang sampai tidak kosong
    let namaMainan: string = "";
    do {
        namaMainan = tanya("Nama mainan: ");
        if (namaMainan === "") {
            console.log("Nama mainan tidak boleh kosong!");
        }
    } while (namaMainan === "");

    // 2) Input harga: diulang sampai berupa angka lebih dari 0
    let hargaTeks: string = tanya("Harga mainan (Rp): ");
    while (!cekAngkaValid(hargaTeks)) {
        console.log("Harga harus berupa angka lebih dari 0!");
        hargaTeks = tanya("Harga mainan (Rp): ");
    }

    // 3) Input status promo (y/n)
    const promo: boolean = tanyaYaTidak("Apakah mainan ini promo (diskon 10%)?");

    // 4) Bentuk objek mainan baru dengan ID otomatis dari penghitung
    const mainanBaru: Mainan = {
        idMainan: buatIdMainan(nomorIdBerikutnya),
        namaMainan: namaMainan,
        harga: Number(hargaTeks), // ubah teks menjadi angka
        promo: promo,
    };

    // 5) Simpan ke array dengan push, lalu naikkan penghitung ID
    daftarMainan.push(mainanBaru);
    nomorIdBerikutnya += 1;

    console.log(`Mainan berhasil ditambahkan! (ID: ${mainanBaru.idMainan})`);
}
// ==================== BAGIAN 6: READ, UPDATE, DELETE, SEARCH ====================

// [BRANCH: feature/read]
// Fungsi void: menampilkan detail lengkap SATU mainan
function tampilDetailMainan(mainan: Mainan): void {
    console.log("\n========== DETAIL MAINAN ==========");
    console.log(`ID       : ${mainan.idMainan}`);
    console.log(`Nama     : ${mainan.namaMainan}`);
    console.log(`Harga    : ${formatRupiah(mainan.harga)}`);
    // jika promo, jelaskan bahwa diskon 10% berlaku saat transaksi
    if (mainan.promo) {
        console.log("Promo    : Ya (diskon 10% saat transaksi)");
    } else {
        console.log("Promo    : Tidak");
    }
}
// Fungsi tanpa parameter dan return: meminta ID dari pengguna, lalu mengembalikan posisinya di array
// Mengembalikan -1 (dan menampilkan pesan kesalahan) jika kosong atau ID tidak ditemukan
// Dipakai bersama oleh Read, Update, dan Delete supaya kode tidak berulang
function tanyaIndeksMainan(): number {
    const id: string = tanya("Masukkan ID mainan (contoh: M-001): ");
    // validasi: input tidak boleh kosong
    if (id === "") {
        console.log("Input tidak boleh kosong!");
        return -1;
    }
    const indeks: number = cariIndeksById(id);
    // validasi: ID harus ada di daftar
    if (indeks === -1) {
        console.log("ID mainan tidak ditemukan!");
    }
    return indeks;
}
function lihatMainan(): void {
    // jika array kosong, tidak ada yang bisa dilihat
    if (daftarMainan.length === 0) {
        console.log("\nDaftar mainan kosong.");
        return;
    }

    console.log("\n========== LIHAT MAINAN ==========");
    console.log("1. Tampilkan semua mainan");
    console.log("2. Lihat detail berdasarkan ID");
    const pilihan: string = tanya("Pilih: ");

    if (pilihan === "1") {
        tampilDaftarMainan();
    } else if (pilihan === "2") {
        const indeks: number = tanyaIndeksMainan();
        // bisa undefined jika indeks -1 (pesan kesalahan sudah ditampilkan oleh tanyaIndeksMainan)
        const mainan: Mainan | undefined = daftarMainan[indeks];
        if (mainan !== undefined) {
            tampilDetailMainan(mainan);
        }
    } else {
        console.log("Pilihan tidak valid! Masukkan angka 1-2.");
    }
}

// FITUR UPDATE!!!
// [BRANCH: feature/update]
function ubahMainan(): void {
    console.log("\n========== UBAH MAINAN ==========");

    // jika array kosong, tidak ada yang bisa diubah
    if (daftarMainan.length === 0) {
        console.log("Daftar mainan kosong.");
        return;
    }

    // 1) Cari mainan berdasarkan ID; hentikan jika tidak ditemukan
    const indeks: number = tanyaIndeksMainan();
    if (indeks === -1) {
        return;
    }
    const mainan: Mainan | undefined = daftarMainan[indeks]; // objek asli di dalam array (bukan salinan)
    // pengaman: TypeScript mewajibkan kita memastikan data benar-benar ada
    if (mainan === undefined) {
        return;
    }

    // 2) Tampilkan data lama
    console.log("Data saat ini:");
    tampilDetailMainan(mainan);
    console.log("\n(Tekan Enter untuk melewati kolom yang tidak ingin diubah)");

    // 3) Input nama baru: kosong = dilewati
    const namaBaru: string = tanya(`Nama baru [${mainan.namaMainan}]: `);

    // 4) Input harga baru: kosong = dilewati, selain itu harus angka lebih dari 0
    let hargaBaruTeks: string = tanya(`Harga baru [${formatRupiah(mainan.harga)}]: `);
    while (hargaBaruTeks !== "" && !cekAngkaValid(hargaBaruTeks)) {
        console.log("Harga harus berupa angka lebih dari 0!");
        hargaBaruTeks = tanya(`Harga baru [${formatRupiah(mainan.harga)}]: `);
    }

    // 5) Input status promo baru: kosong = dilewati, selain itu harus y atau n
    let promoBaruTeks: string = tanya("Status promo baru (y/n): ").toLowerCase();
    while (promoBaruTeks !== "" && promoBaruTeks !== "y" && promoBaruTeks !== "n") {
        console.log("Input tidak valid! Ketik y, n, atau Enter untuk melewati.");
        promoBaruTeks = tanya("Status promo baru (y/n): ").toLowerCase();
    }
        // 6) Simpan perubahan hanya untuk kolom yang diisi
    let adaPerubahan: boolean = false;
    if (namaBaru !== "") {
        mainan.namaMainan = namaBaru;
        adaPerubahan = true;
    }
    if (hargaBaruTeks !== "") {
        mainan.harga = Number(hargaBaruTeks);
        adaPerubahan = true;
    }
    if (promoBaruTeks !== "") {
        mainan.promo = promoBaruTeks === "y"; // true jika "y", false jika "n"
        adaPerubahan = true;
    }

    // 7) Tampilkan pesan hasil
    if (adaPerubahan) {
        console.log("Mainan berhasil diubah!");
    } else {
        console.log("Tidak ada data yang diubah.");
    }
}
// ---------- Delete Mainan (Margareth) ----------
// [BRANCH: feature/delete]
function hapusMainan(): void {
    console.log("\n========== HAPUS MAINAN ==========");

    // jika array kosong, tidak ada yang bisa dihapus
    if (daftarMainan.length === 0) {
        console.log("Daftar mainan kosong.");
        return;
    }

    // 1) Cari mainan berdasarkan ID; hentikan jika tidak ditemukan
    const indeks: number = tanyaIndeksMainan();
    if (indeks === -1) {
        return;
    }

    const mainan: Mainan | undefined = daftarMainan[indeks];
    // pengaman: TypeScript mewajibkan kita memastikan data benar-benar ada
    if (mainan === undefined) {
        return;
    }

    // 2) Tampilkan data lalu minta konfirmasi
    tampilDetailMainan(mainan);
    const yakin: boolean = tanyaYaTidak("Yakin ingin menghapus mainan ini?");

    // 3) Jika yakin, hapus dari array dengan splice; jika tidak, batalkan
    if (yakin) {
        // splice(posisi, jumlah) menghapus sejumlah elemen mulai dari posisi tertentu
        daftarMainan.splice(indeks, 1);
        console.log(`Mainan "${mainan.namaMainan}" berhasil dihapus.`);
    } else {
        console.log("Penghapusan dibatalkan.");
    }
}
// ---------- Search Mainan (Iqbal) ----------
// [BRANCH: feature/search]
function cariMainan(): void {
    console.log("\n========== CARI MAINAN ==========");

    // jika array kosong, tidak ada yang bisa dicari
    if (daftarMainan.length === 0) {
        console.log("Daftar mainan kosong.");
        return;
    }

    // 1) Input kata kunci: toLowerCase agar pencarian tidak sensitif huruf besar/kecil
    const kataKunci: string = tanya("Kata kunci nama mainan (Enter = semua): ").toLowerCase();

    // 2) Input filter rentang harga: kosong = dilewati, selain itu harus angka lebih dari 0
    let minTeks: string = tanya("Harga minimum (Enter = lewati): ");
    while (minTeks !== "" && !cekAngkaValid(minTeks)) {
        console.log("Harga harus berupa angka lebih dari 0!");
        minTeks = tanya("Harga minimum (Enter = lewati): ");
    }
    let maxTeks: string = tanya("Harga maksimum (Enter = lewati): ");
    while (maxTeks !== "" && !cekAngkaValid(maxTeks)) {
        console.log("Harga harus berupa angka lebih dari 0!");
        maxTeks = tanya("Harga maksimum (Enter = lewati): ");
    }

    // 3) Tentukan batas harga: bila dilewati, pakai batas terlebar supaya semua harga lolos
    let hargaMin: number = 0;
    let hargaMax: number = Number.MAX_SAFE_INTEGER;
    if (minTeks !== "") {
        hargaMin = Number(minTeks);
    }
    if (maxTeks !== "") {
        hargaMax = Number(maxTeks);
    }
    if (hargaMin > hargaMax) {
        console.log("Harga minimum tidak boleh lebih besar dari harga maksimum!");
        return;
    }

    // 4) Saring array: nama mengandung kata kunci DAN harga berada dalam rentang
    const hasil: Mainan[] = daftarMainan.filter(
        (mainan) =>
            mainan.namaMainan.toLowerCase().includes(kataKunci) &&
            mainan.harga >= hargaMin &&
            mainan.harga <= hargaMax
    );

    // 5) Jika tidak ada yang cocok, beri tahu pengguna
    if (hasil.length === 0) {
        console.log("Data tidak ditemukan.");
        return;
    }

    // 6) Tampilkan hasil dengan forEach sambil menjumlahkan harga untuk rata-rata
    console.log("\n---------- HASIL PENCARIAN ----------");
    let totalHarga: number = 0;
    hasil.forEach((mainan) => {
        tampilBarisMainan(mainan);
        totalHarga += mainan.harga; // compound: kumpulkan seluruh harga hasil
    });
    let rataRata: number = totalHarga;
    rataRata /= hasil.length; // compound: bagi total dengan jumlah data = rata-rata
    console.log(`Ditemukan: ${hasil.length} mainan`);
    console.log(`Rata-rata harga: ${formatRupiah(Math.round(rataRata))}`);
}
// ==================== BAGIAN 7: TRANSAKSI ====================
// ---------- Transaksi (Iqbal) ----------
// [BRANCH: feature/transaksi]

// Fungsi tanpa parameter dan return: bertanya status pembeli sampai jawabannya valid
// Mengembalikan "Member" atau "Non-Member"
function tanyaStatusPembeli(): string {
    let status: string = "";
    // ulangi selama status belum terisi (belum ada jawaban yang valid)
    while (status === "") {
        const jawaban: string = tanya("Status pembeli (Member / Non-Member): ").toLowerCase();
        if (jawaban === "member") {
            status = "Member";
        } else if (jawaban === "non-member" || jawaban === "non member" || jawaban === "nonmember") {
            status = "Non-Member";
        } else {
            console.log("Status pembeli harus Member atau Non-Member!");
        }
    }
    return status;
}

// Fungsi void: memasukkan mainan ke keranjang
// Jika mainan yang sama sudah ada di keranjang, jumlahnya ditambah (tidak dibuat baris baru)
function tambahKeKeranjang(keranjang: ItemKeranjang[], mainan: Mainan, jumlah: number): void {
    // find: cari item di keranjang dengan ID yang sama (hasilnya undefined jika belum ada)
    const itemAda: ItemKeranjang | undefined = keranjang.find((item) => item.idMainan === mainan.idMainan);

    if (itemAda !== undefined) {
        // sudah ada: tambah jumlah lalu hitung ulang subtotal item
        itemAda.jumlahBarang += jumlah;
        itemAda.subTotal = itemAda.hargaSatuan * itemAda.jumlahBarang;
    } else {
        // belum ada: tambahkan item baru dengan push
        keranjang.push({
            idMainan: mainan.idMainan,
            namaMainan: mainan.namaMainan,
            hargaSatuan: mainan.harga,
            jumlahBarang: jumlah,
            subTotal: mainan.harga * jumlah,
            promo: mainan.promo,
        });
    }
}

// Fungsi dengan parameter dan return (hasil hitung): menentukan persen diskon
// Prioritas: 10% jika subtotal > Rp120.000 ATAU ada mainan promo; jika tidak, 7% untuk Member; selain itu 0
function hitungPersenDiskon(subTotal: number, adaPromo: boolean, statusPembeli: string): number {
    if (subTotal > BATAS_SUBTOTAL_DISKON || adaPromo) {
        return DISKON_BESAR;
    } else if (statusPembeli === "Member") {
        return DISKON_MEMBER;
    } else {
        return 0;
    }
}
// Fungsi void: mencetak struk belanja ke layar
function cetakStruk(
    namaPembeli: string,
    statusPembeli: string,
    keranjang: ItemKeranjang[],
    subTotal: number,
    persenDiskon: number,
    nilaiDiskon: number,
    biayaKado: number,
    totalBayar: number
): void {
    console.log("\n========== STRUK TOY STOREY ==========");
    console.log(`Pembeli : ${namaPembeli}`);
    console.log(`Status  : ${statusPembeli}`);
    console.log("--------------------------------------");

    // forEach: cetak satu baris untuk setiap barang di keranjang (nomor = urutan mulai dari 0)
    keranjang.forEach((item, nomor) => {
        console.log(`${nomor + 1}. ${item.namaMainan}`);
        console.log(
            `   ${formatRupiah(item.hargaSatuan)} x ${item.jumlahBarang} = ${formatRupiah(item.subTotal)}`
        );
    });

    console.log("--------------------------------------");
    console.log(`Subtotal      : ${formatRupiah(subTotal)}`);
    // Math.round dipakai agar 0.07 * 100 tidak menghasilkan 7.000000000000001
    const labelDiskon: string = `Diskon (${Math.round(persenDiskon * 100)}%)`;
    console.log(`${labelDiskon.padEnd(14)}: -${formatRupiah(nilaiDiskon)}`); // padEnd agar titik dua sejajar
    console.log(`Biaya kado    : ${formatRupiah(biayaKado)}`);
    console.log("--------------------------------------");
    console.log(`TOTAL BAYAR   : ${formatRupiah(totalBayar)}`);
    console.log("======================================");
}

function prosesTransaksi(): void {
    console.log("\n========== TRANSAKSI ==========");

    // 1) Cek daftar mainan; jika kosong, transaksi tidak bisa dilakukan
    if (daftarMainan.length === 0) {
        console.log("Daftar mainan kosong.");
        return;
    }

    // 2) Input nama pembeli: diulang sampai tidak kosong
    let namaPembeli: string = "";
    do {
        namaPembeli = tanya("Nama pembeli: ");
        if (namaPembeli === "") {
            console.log("Nama pembeli tidak boleh kosong!");
        }
    } while (namaPembeli === "");

    // 3) Input status pembeli, lalu tampilkan daftar mainan sebagai acuan
    const statusPembeli: string = tanyaStatusPembeli();
    tampilDaftarMainan();

    // 4) Isi keranjang: ulangi sampai pengguna tidak ingin menambah mainan lagi
    const keranjang: ItemKeranjang[] = [];
    let tambahLagi: boolean = true;
    while (tambahLagi) {
        const idInput: string = tanya("\nMasukkan ID mainan (0 = batal): ");

        // jalan keluar: pengguna membatalkan seluruh transaksi
        if (idInput === "0") {
            console.log("Transaksi dibatalkan.");
            return;
        }

        const indeks: number = cariIndeksById(idInput);
        const mainan: Mainan | undefined = daftarMainan[indeks]; // undefined jika indeks -1 (ID tidak ada)
        if (mainan === undefined) {
            // tingkat 1: ID tidak ada di daftar
            console.log("ID mainan tidak ditemukan!");
        } else {
            const jumlahTeks: string = tanya(`Jumlah ${mainan.namaMainan}: `);
            if (cekAngkaValid(jumlahTeks)) {
                // tingkat 2: jumlah berupa angka lebih dari 0
                const jumlah: number = Number(jumlahTeks);
                if (Number.isInteger(jumlah)) {
                    // tingkat 3: jumlah harus bilangan bulat, baru boleh masuk keranjang
                    tambahKeKeranjang(keranjang, mainan, jumlah);
                    console.log(`${mainan.namaMainan} x${jumlah} masuk keranjang.`);
                    tambahLagi = tanyaYaTidak("Tambah mainan lain?");
                } else {
                    console.log("Jumlah barang harus berupa bilangan bulat!");
                }
            } else {
                console.log("Jumlah barang harus berupa angka lebih dari 0!");
            }
        }
    }

    // 5) Tanya bungkus kado, lalu tentukan biayanya
    const bungkusKado: boolean = tanyaYaTidak("Bungkus kado (+Rp10.000)?");
    let biayaKado: number = 0;
    if (bungkusKado) {
        biayaKado = BIAYA_BUNGKUS_KADO;
    }

    // 6) Hitung subtotal keseluruhan dengan for biasa sambil mengecek adakah mainan promo
    let subTotal: number = 0;
    let adaPromo: boolean = false;
    for (let i = 0; i < keranjang.length; i++) {
        const item: ItemKeranjang | undefined = keranjang[i];
        // pengaman: pastikan item ada sebelum dipakai
        if (item !== undefined) {
            subTotal += item.subTotal;
            if (item.promo) {
                adaPromo = true;
            }
        }
    }

    // 7) Hitung diskon dan total bayar: totalBayar = subTotal - nilaiDiskon + biayaKado
    const persenDiskon: number = hitungPersenDiskon(subTotal, adaPromo, statusPembeli);
    let nilaiDiskon: number = subTotal;
    nilaiDiskon *= persenDiskon;              // compound: subTotal x persenDiskon
    nilaiDiskon = Math.round(nilaiDiskon);    // bulatkan ke rupiah penuh
    let totalBayar: number = subTotal;
    totalBayar -= nilaiDiskon;                // compound: kurangi diskon
    totalBayar += biayaKado;                  // compound: tambah biaya kado

    // 8) Cetak struk
    cetakStruk(namaPembeli, statusPembeli, keranjang, subTotal, persenDiskon, nilaiDiskon, biayaKado, totalBayar);
}
// ==================== BAGIAN 8: MENU ====================
// [BRANCH: feature/menu]
// Submenu Kelola Daftar Mainan: berulang sampai pengguna memilih 0 (Kembali)
function menuKelolaMainan(): void {
    let kembali: boolean = false; // penanda: true kalau pengguna ingin kembali ke menu utama

    // while: ulangi terus selama kembali masih false
    while (!kembali) {
        console.log("\n========== KELOLA DAFTAR MAINAN ==========");
        console.log("1. Tambah Mainan");
        console.log("2. Lihat Mainan");
        console.log("3. Ubah Mainan");
        console.log("4. Hapus Mainan");
        console.log("5. Cari Mainan");
        console.log("0. Kembali");

        const pilihan: string = tanya("Pilih menu: ");

        // switch: memilih tindakan sesuai angka yang diketik
        switch (pilihan) {
            case "1":
                tambahMainan();
                break;
            case "2":
                lihatMainan()
                break;
            case "3":
                ubahMainan();
                break;
            case "4":
                hapusMainan();
                break;
            case "5":
                cariMainan();
                break;
            case "0":
                kembali = true; // loop berhenti pada putaran berikutnya
                break;
            default:
                // pilihan di luar angka 0-5 (atau kosong/huruf)
                console.log("Pilihan tidak valid! Masukkan angka 0-5.");
        }
    }
}

// Menu utama: berulang sampai pengguna memilih 0 (Keluar)
function menuUtama(): void {
    let selesai: boolean = false; // penanda: true kalau pengguna ingin keluar dari aplikasi

    while (!selesai) {
        console.log("\n========== MENU UTAMA TOY STOREY ==========");
        console.log("1. Transaksi");
        console.log("2. Kelola Daftar Mainan");
        console.log("0. Keluar");

        const pilihan: string = tanya("Pilih menu: ");

        switch (pilihan) {
            case "1":
                console.log("Contoh Proses Transaksi");
                break;
            case "2":
                menuKelolaMainan();
                break;
            case "0":
                selesai = true;
                break;
            default:
                console.log("Pilihan tidak valid! Masukkan angka 0-2.");
        }
    }
}

function main(): void {
    console.log("Selamat Datang di TOY STOREY!");
    menuUtama();
    console.log("\nTerima kasih telah berbelanja di TOY STOREY. Sampai jumpa!");
}

main();

//Ini untuk fitur Create
