# 🛒 Panduan Pembelian Stok - DagangCerdas

## ✅ Fitur Pembelian dari Distributor

### 🎉 Fitur Utama

#### 1. **Pencatatan Pembelian** ✅
- ✅ Catat pembelian dari supplier/distributor
- ✅ Auto-update stok produk
- ✅ Tracking harga beli
- ✅ Catatan supplier

#### 2. **Statistik Pembelian** 📊
- ✅ Pembelian hari ini
- ✅ Total pembelian
- ✅ Nilai total pembelian
- ✅ Jumlah supplier aktif

#### 3. **Riwayat Pembelian** 📝
- ✅ Filter per periode (Hari/Minggu/Bulan)
- ✅ Detail lengkap setiap transaksi
- ✅ Informasi supplier
- ✅ Catatan pembelian

#### 4. **Analisis Margin** 💰
- ✅ Hitung margin per unit
- ✅ Persentase keuntungan
- ✅ Preview stok setelah pembelian
- ✅ Total biaya pembelian

---

## 📊 Dashboard Pembelian

### 4 Cards Statistik:

#### 1. **Pembelian Hari Ini**
- Jumlah transaksi hari ini
- Total nilai pembelian hari ini
- Icon: 🛒

#### 2. **Total Pembelian**
- Jumlah transaksi (sesuai filter)
- Total unit dibeli
- Icon: 📦

#### 3. **Nilai Pembelian**
- Total investasi stok
- Calculated: Σ(harga beli × jumlah)
- Icon: 💵

#### 4. **Supplier Aktif**
- Jumlah supplier berbeda
- Tracking distributor
- Icon: 🚚

---

## 🔄 Cara Menggunakan

### 1. **Tambah Pembelian Baru**

```
Langkah-langkah:
1. Klik tombol "Tambah Pembelian"
2. Pilih produk yang dibeli
3. Masukkan nama supplier/distributor
4. Input jumlah yang dibeli
5. Input harga beli per unit
6. (Opsional) Tambahkan catatan
7. Review ringkasan pembelian
8. Klik "Simpan Pembelian"
```

**Hasil:**
- ✅ Stok produk otomatis bertambah
- ✅ Pembelian tercatat di riwayat
- ✅ Activity log terupdate
- ✅ Statistik terupdate

### 2. **Lihat Riwayat Pembelian**

```
Filter tersedia:
- Semua: Semua pembelian
- Hari Ini: Pembelian hari ini saja
- Minggu Ini: 7 hari terakhir
- Bulan Ini: Bulan berjalan
```

**Informasi yang ditampilkan:**
- Nama produk
- Tanggal & waktu pembelian
- Nama supplier
- Jumlah unit
- Harga beli per unit
- Total biaya
- Catatan (jika ada)

### 3. **Analisis Supplier**

```
Ringkasan per supplier:
- Nama supplier
- Jumlah transaksi
- Total pembelian (Rp)
```

**Use Case:**
- Identifikasi supplier utama
- Tracking pengeluaran per supplier
- Evaluasi kerjasama supplier

---

## 💡 Form Pembelian

### Field yang Tersedia:

#### 1. **Pilih Produk** (Required)
```
Dropdown list semua produk
Menampilkan:
- Nama produk
- Stok saat ini
```

#### 2. **Info Produk** (Auto-display)
```
Setelah pilih produk, tampil:
- Harga jual saat ini
- Stok saat ini
```

#### 3. **Nama Supplier** (Required)
```
Input text
Contoh: 
- PT Sumber Makmur
- Toko Grosir Jaya
- CV Maju Bersama
```

#### 4. **Jumlah Beli** (Required)
```
Input number
Minimum: 1
Contoh: 50, 100, 200
```

#### 5. **Harga Beli per Unit** (Required)
```
Input number
Format: Rupiah
Contoh: 2000, 5000, 10000
```

#### 6. **Catatan** (Optional)
```
Textarea
Contoh catatan:
- Nomor invoice: INV-2024-001
- Jatuh tempo: 30 hari
- Diskon 5% untuk pembelian > 100 unit
- Gratis ongkir
```

---

## 📈 Ringkasan Pembelian

### Auto-calculated saat input:

#### 1. **Total Biaya**
```
Formula: Jumlah × Harga Beli
Contoh: 50 × Rp 2.000 = Rp 100.000
```

#### 2. **Stok Setelah Pembelian**
```
Preview: Stok Lama → Stok Baru
Contoh: 20 → 70 unit
```

#### 3. **Margin per Unit**
```
Formula: Harga Jual - Harga Beli
Persentase: ((Harga Jual - Harga Beli) / Harga Beli) × 100%

Contoh:
Harga Jual: Rp 2.500
Harga Beli: Rp 2.000
Margin: Rp 500 (25%)
```

---

## 🎯 Use Cases

### 1. **Restok Rutin**
```
Scenario: Restok produk fast-moving
1. Buka menu Pembelian
2. Tambah pembelian baru
3. Pilih produk yang habis/menipis
4. Input data supplier
5. Simpan
→ Stok otomatis bertambah
```

### 2. **Pembelian Bulk**
```
Scenario: Beli banyak untuk diskon
1. Negosiasi harga dengan supplier
2. Catat pembelian dengan harga diskon
3. Lihat margin keuntungan
4. Simpan transaksi
→ Tracking harga beli terbaik
```

### 3. **Evaluasi Supplier**
```
Scenario: Review performa supplier
1. Buka menu Pembelian
2. Scroll ke "Ringkasan Supplier"
3. Lihat total pembelian per supplier
4. Evaluasi supplier mana yang paling sering
→ Decision making untuk supplier utama
```

### 4. **Analisis Margin**
```
Scenario: Cek profitabilitas produk
1. Saat input pembelian
2. Lihat ringkasan margin
3. Evaluasi apakah margin cukup
4. Adjust harga jual jika perlu
→ Optimasi profit margin
```

---

## 🔄 Auto-Update Features

### Sinkronisasi Otomatis:

**Setelah Tambah Pembelian:**
- ✅ Stok produk otomatis bertambah
- ✅ Riwayat pembelian terupdate
- ✅ Statistik refresh
- ✅ Activity log tercatat
- ✅ Supplier list update

**Update di Stok Management:**
- ✅ Stok produk langsung naik
- ✅ Status produk update (dari kritis → aman)
- ✅ Nilai inventory bertambah
- ✅ Alert low stock hilang

**Update di Dashboard:**
- ✅ Activity log menampilkan pembelian
- ✅ Nilai inventory terupdate
- ✅ Stats refresh

---

## 💰 Tracking Keuangan

### Informasi yang Tercatat:

#### 1. **Harga Beli**
```
Setiap pembelian mencatat:
- Harga beli per unit
- Total biaya pembelian
- Supplier yang memberikan harga
```

**Benefit:**
- Tracking harga terbaik
- Negosiasi dengan data
- Evaluasi supplier

#### 2. **Margin Profit**
```
Auto-calculate:
- Margin per unit (Rp)
- Margin percentage (%)
```

**Benefit:**
- Tahu profitabilitas produk
- Decision pricing
- Identifikasi produk high-margin

#### 3. **Total Investasi**
```
Dashboard menampilkan:
- Total nilai pembelian
- Per periode
- Per supplier
```

**Benefit:**
- Cash flow monitoring
- Budget planning
- ROI calculation

---

## 📱 Responsive Design

### Mobile View:
- ✅ Form full-screen modal
- ✅ Cards stack vertical
- ✅ Touch-friendly buttons
- ✅ Easy input

### Tablet View:
- ✅ 2-column stats
- ✅ Comfortable form
- ✅ Easy navigation

### Desktop View:
- ✅ 4-column stats
- ✅ Wide modal
- ✅ All features visible

---

## 🎨 Visual Design

### Color Coding:

```
Indigo/Blue Gradient:
- Header background
- Primary buttons
- Active states

Green:
- Success indicators
- Completed status
- Positive margins

Gray:
- Neutral information
- Borders
- Backgrounds
```

---

## 🔮 Best Practices

### 1. **Catat Setiap Pembelian**
```
✅ Jangan skip pencatatan
✅ Input segera setelah beli
✅ Lengkapi semua field
✅ Tambahkan catatan penting
```

### 2. **Gunakan Catatan**
```
✅ Nomor invoice
✅ Tanggal jatuh tempo
✅ Syarat pembayaran
✅ Diskon yang didapat
✅ Kondisi khusus
```

### 3. **Review Margin**
```
✅ Cek margin sebelum simpan
✅ Pastikan margin cukup
✅ Adjust harga jual jika perlu
✅ Target margin minimal 20-30%
```

### 4. **Evaluasi Supplier**
```
✅ Review rutin per bulan
✅ Bandingkan harga antar supplier
✅ Evaluasi kualitas & service
✅ Maintain hubungan baik
```

---

## 📊 Workflow Recommended

### Daily Routine:

**Pagi (Terima Barang):**
```
1. Terima barang dari supplier
2. Cek fisik barang
3. Buka menu Pembelian
4. Input pembelian baru
5. Stok otomatis update
```

**Siang (Operasional):**
```
1. Jual produk via Asisten Penjualan
2. Monitor stok
3. Identifikasi produk yang perlu restok
```

**Sore (Review):**
```
1. Cek pembelian hari ini
2. Review margin produk
3. Plan pembelian besok
4. Hubungi supplier jika perlu
```

**Mingguan:**
```
1. Review riwayat pembelian minggu ini
2. Analisis supplier performance
3. Evaluasi margin per produk
4. Plan pembelian minggu depan
```

**Bulanan:**
```
1. Total pembelian bulan ini
2. Supplier evaluation
3. Margin analysis
4. Budget planning bulan depan
```

---

## 🎯 Integration dengan Fitur Lain

### 1. **Stock Management**
```
Pembelian → Auto-update stok
- Stok bertambah otomatis
- Status update (kritis → aman)
- Alert hilang jika sudah cukup
```

### 2. **Dashboard Activity**
```
Pembelian → Activity log
- Tercatat di aktivitas terbaru
- Notifikasi pembelian
- Tracking timeline
```

### 3. **Laporan Penjualan**
```
Pembelian + Penjualan → Profit
- Hitung profit real
- ROI calculation
- Margin analysis
```

---

## 🚀 Tips & Tricks

### 1. **Negosiasi Harga**
```
💡 Gunakan data pembelian sebelumnya
💡 Tunjukkan loyalitas (jumlah transaksi)
💡 Bulk buying untuk diskon
💡 Bandingkan harga antar supplier
```

### 2. **Optimasi Margin**
```
💡 Beli dengan harga terbaik
💡 Set harga jual kompetitif
💡 Target margin 25-30%
💡 Review margin rutin
```

### 3. **Cash Flow Management**
```
💡 Catat jatuh tempo pembayaran
💡 Plan pembelian sesuai budget
💡 Prioritas produk fast-moving
💡 Avoid overstock
```

### 4. **Supplier Relationship**
```
💡 Bayar tepat waktu
💡 Komunikasi rutin
💡 Feedback kualitas produk
💡 Build long-term partnership
```

---

## 📝 Contoh Penggunaan

### Scenario 1: Restok Mie Instan
```
1. Produk: Mie Instan Goreng
2. Supplier: PT Sumber Makmur
3. Jumlah: 100 dus
4. Harga Beli: Rp 2.000/dus
5. Total: Rp 200.000
6. Catatan: "Invoice #INV-2024-001, Jatuh tempo 30 hari"

Hasil:
- Stok: 20 → 120 dus
- Margin: Rp 500/dus (25%)
- Status: Kritis → Baik
```

### Scenario 2: Pembelian Bulk Susu
```
1. Produk: Susu UHT 1L
2. Supplier: CV Maju Bersama
3. Jumlah: 200 kotak
4. Harga Beli: Rp 8.000/kotak (diskon 10%)
5. Total: Rp 1.600.000
6. Catatan: "Diskon bulk, gratis ongkir"

Hasil:
- Stok: 30 → 230 kotak
- Margin: Rp 2.000/kotak (25%)
- Hemat: Rp 200.000 dari diskon
```

---

## ✅ Summary

**Fitur Pembelian Sekarang:**
- ✅ **Easy Input** - Form sederhana & lengkap
- ✅ **Auto-Update** - Stok otomatis bertambah
- ✅ **Margin Analysis** - Hitung profit otomatis
- ✅ **Supplier Tracking** - Monitor semua supplier
- ✅ **History** - Riwayat lengkap
- ✅ **Filter** - Per periode
- ✅ **Responsive** - Mobile to desktop

**Benefits:**
- 📊 Data pembelian terorganisir
- 💰 Tracking margin & profit
- 🤝 Evaluasi supplier
- 📈 Better decision making
- 💵 Cash flow monitoring
- 🎯 Optimasi inventory

**Mulai gunakan fitur Pembelian untuk tracking yang lebih baik!** 🛒✨
