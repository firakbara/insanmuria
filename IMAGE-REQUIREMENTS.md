# 📸 Daftar Image yang Perlu Disiapkan

**Project**: YIMBP Landing Page
**Last Updated**: November 16, 2025

---

## 📋 RINGKASAN

Total image yang dibutuhkan: **13 images**
- **Wajib**: 7 images (untuk fitur utama)
- **Optional**: 6 images (untuk gallery)

---

## 🎯 IMAGES WAJIB (7 images)

### 1. **Logo Yayasan**

#### `logo-yimbp.png`
- **Ukuran**: 200x200 px (atau 400x400 px untuk high-res)
- **Format**: PNG dengan background transparan, atau SVG
- **Lokasi**: `frontend/public/images/logo-yimbp.png`
- **Digunakan di**: 
  - Header (navbar)
  - Footer
  - Favicon (nanti akan di-convert ke .ico)
- **Catatan**: 
  - Logo harus jelas dan rapi
  - Background transparan lebih baik
  - Bisa berbentuk lingkaran atau persegi
  - Jika ada versi horizontal, buat juga: `logo-yimbp-horizontal.png`

---

### 2. **Hero Background**

#### `hero-yimbp.jpg`
- **Ukuran**: 1920x1080 px (Full HD)
- **Format**: JPG (akan dikonversi ke WebP untuk optimasi)
- **Lokasi**: `frontend/public/images/hero-yimbp.jpg`
- **Digunakan di**: Hero section (bagian paling atas landing page)
- **Konten Foto**: 
  - Foto kegiatan yayasan
  - Anak-anak sedang belajar/kegiatan bersama
  - Suasana yang hangat dan positif
  - Bisa juga foto gedung/kantor yayasan
- **Tips**:
  - Hindari foto yang terlalu gelap
  - Resolusi tinggi (tidak blur)
  - Foto landscape (horizontal)
  - Akan ada text overlay di atasnya, jadi pilih foto yang tidak terlalu ramai

---

### 3-7. **Program Images (5 images)**

Semua program images:
- **Ukuran**: 800x600 px
- **Format**: JPG
- **Lokasi**: `frontend/public/images/programs/`

---

#### `program-pendidikan.jpg`
- **Ukuran**: 800x600 px
- **Digunakan di**: Section "Program" - Card Program Pendidikan
- **Konten Foto**:
  - Anak-anak sedang belajar
  - Kegiatan di kelas
  - Pembagian buku/alat tulis
  - Anak-anak membaca/menulis

---

#### `program-sosial.jpg`
- **Ukuran**: 800x600 px
- **Digunakan di**: Section "Program" - Card Program Sosial
- **Konten Foto**:
  - Kegiatan pembinaan karakter
  - Anak-anak bermain/bersosialisasi
  - Kegiatan mentoring
  - Aktivitas kelompok

---

#### `program-kemanusiaan.jpg`
- **Ukuran**: 800x600 px
- **Digunakan di**: Section "Program" - Card Program Kemanusiaan
- **Konten Foto**:
  - Pembagian sembako
  - Bantuan untuk keluarga dhuafa
  - Kegiatan sosial di masyarakat
  - Penyerahan bantuan

---

#### `program-ramadan.jpg`
- **Ukuran**: 800x600 px
- **Digunakan di**: Section "Program" - Card Kegiatan Ramadan
- **Konten Foto**:
  - Buka puasa bersama
  - Santunan anak yatim saat Ramadan
  - Pembagian paket sembako Ramadan
  - Kegiatan Ramadan yayasan

---

#### `program-lainnya.jpg`
- **Ukuran**: 800x600 px
- **Digunakan di**: Section "Program" - Card Kegiatan Sosial Lainnya
- **Konten Foto**:
  - Bakti sosial
  - Donor darah
  - Kegiatan peduli lingkungan
  - Aktivitas sosial umum
  - Bisa foto apa saja dari kegiatan yayasan

---

## 🖼️ IMAGES OPTIONAL (6 images)

**Untuk Gallery / Galeri Kegiatan**

Semua gallery images:
- **Ukuran**: 800x600 px
- **Format**: JPG
- **Lokasi**: `frontend/public/images/gallery/`
- **Catatan**: Jika tidak ada, akan menggunakan placeholder

---

#### `kegiatan1.jpg`
- **Ukuran**: 800x600 px
- **Digunakan di**: Section "Program" - Gallery grid
- **Konten**: Foto kegiatan apapun (belajar bersama, dll)

---

#### `kegiatan2.jpg`
- **Ukuran**: 800x600 px
- **Digunakan di**: Section "Program" - Gallery grid
- **Konten**: Foto kegiatan pembagian sembako

---

#### `kegiatan3.jpg`
- **Ukuran**: 800x600 px
- **Digunakan di**: Section "Program" - Gallery grid
- **Konten**: Foto kegiatan donor darah

---

#### `kegiatan4.jpg`
- **Ukuran**: 800x600 px
- **Digunakan di**: Section "Program" - Gallery grid
- **Konten**: Foto buka puasa bersama

---

#### `kegiatan5.jpg`
- **Ukuran**: 800x600 px
- **Digunakan di**: Section "Program" - Gallery grid
- **Konten**: Foto bakti sosial

---

#### `kegiatan6.jpg`
- **Ukuran**: 800x600 px
- **Digunakan di**: Section "Program" - Gallery grid
- **Konten**: Foto peresmian yayasan / dokumentasi penting

---

## 📁 STRUKTUR FOLDER

```
frontend/public/images/
├── logo-yimbp.png                    # Logo utama (transparan)
├── hero-yimbp.jpg                    # Hero background
├── programs/                         # Folder program images
│   ├── program-pendidikan.jpg        # Program pendidikan
│   ├── program-sosial.jpg            # Program sosial
│   ├── program-kemanusiaan.jpg       # Program kemanusiaan
│   ├── program-ramadan.jpg           # Kegiatan Ramadan
│   └── program-lainnya.jpg           # Kegiatan lainnya
└── gallery/                          # Folder gallery (optional)
    ├── kegiatan1.jpg                 # Gallery 1
    ├── kegiatan2.jpg                 # Gallery 2
    ├── kegiatan3.jpg                 # Gallery 3
    ├── kegiatan4.jpg                 # Gallery 4
    ├── kegiatan5.jpg                 # Gallery 5
    └── kegiatan6.jpg                 # Gallery 6
```

---

## ✅ CHECKLIST PERSIAPAN IMAGE

### **Sebelum Upload:**

- [ ] Semua foto resolusi cukup (tidak blur)
- [ ] Orientasi landscape (horizontal) untuk semua kecuali logo
- [ ] Foto menunjukkan aktivitas yang positif
- [ ] Wajah anak-anak terlihat jelas (jika ada)
- [ ] Pencahayaan bagus (tidak terlalu gelap/terang)
- [ ] Komposisi foto rapi

### **File Requirements:**

- [ ] Format: JPG untuk foto, PNG untuk logo
- [ ] Ukuran sesuai spesifikasi
- [ ] Nama file sesuai (huruf kecil, tanpa spasi)
- [ ] Kualitas: High/Medium (jangan terlalu compress)

---

## 🎨 TIPS FOTOGRAFI

### **Untuk Foto Kegiatan:**
1. **Pencahayaan**: Foto di siang hari atau ruangan terang
2. **Sudut**: Eye level dengan anak-anak (tidak dari atas)
3. **Komposisi**: Fokus pada aktivitas, hindari background berantakan
4. **Ekspresi**: Tangkap momen anak-anak tersenyum/serius belajar
5. **Jarak**: Medium shot (tidak terlalu dekat/jauh)

### **Untuk Hero Image:**
1. Pilih foto yang paling representative
2. Foto yang menunjukkan semangat/harapan
3. Bisa grup anak-anak atau aktivitas utama yayasan
4. Hindari foto yang terlalu ramai detail

### **Untuk Logo:**
1. Jika belum punya logo, bisa gunakan:
   - Inisial "YIMBP" dengan desain simple
   - Icon hati + buku (simbol kemanusiaan & pendidikan)
   - Warna hijau (brand color)

---

## 🔄 JIKA BELUM PUNYA FOTO

### **Opsi 1: Gunakan Placeholder Dulu**
- Landing page sudah jalan dengan placeholder
- Bisa update foto nanti saat sudah ada
- Icon akan ditampilkan sebagai placeholder

### **Opsi 2: Foto dengan Smartphone**
- Smartphone modern sudah cukup bagus (12MP+)
- Pastikan fokus dan pencahayaan baik
- Edit sedikit jika perlu (brightness, crop)

### **Opsi 3: Dokumentasi Kegiatan Lama**
- Cek arsip foto kegiatan yayasan sebelumnya
- Pilih yang terbaik dan masih relevan
- Bisa dari peresmian 2019 atau kegiatan rutin

---

## 📦 CARA MENYERAHKAN IMAGE

### **Format Penyerahan:**

1. **Via Google Drive / Dropbox**:
   - Upload semua foto ke folder
   - Share link ke developer
   - Beri nama file sesuai daftar di atas

2. **Via WhatsApp**:
   - Kirim dengan "Document" (bukan compressed image)
   - Supaya kualitas tetap original
   - Sertakan info: ini foto untuk apa

3. **Via Email**:
   - Zip semua foto
   - Email dengan subject: "Image YIMBP Landing Page"

### **Naming Convention (Penting!):**

✅ **BENAR**:
- `logo-yimbp.png`
- `hero-yimbp.jpg`
- `program-pendidikan.jpg`

❌ **SALAH**:
- `Logo YIMBP Final.png`
- `Hero Background New.jpg`
- `Program 1.jpg`

---

## 🚀 SETELAH IMAGE READY

Developer akan:
1. Optimize semua image (compress, convert to WebP)
2. Upload ke folder yang sesuai
3. Test di semua device (mobile, tablet, desktop)
4. Update alt text untuk SEO
5. Pastikan loading cepat

---

## 📊 PRIORITAS

### **Must Have (Launch Blocker):**
1. Logo yayasan
2. Hero background
3. Minimal 3 program images (pendidikan, sosial, kemanusiaan)

### **Should Have (Bisa menyusul):**
4. Program ramadan image
5. Program lainnya image
6. Gallery images (1-6)

### **Nice to Have:**
7. Foto dokumentasi peresmian
8. Foto pengurus/tim yayasan
9. Sertifikat/penghargaan

---

## 💡 CONTOH PENGGUNAAN

### **Hero Section:**
```
[hero-yimbp.jpg sebagai background]
Overlay text: "Bersama Membangun Generasi Berkualitas"
```

### **Program Section:**
```
┌─────────────────┬─────────────────┬─────────────────┐
│ [pendidikan.jpg]│ [sosial.jpg]    │ [kemanusiaan]   │
│ Program         │ Program         │ Program         │
│ Pendidikan      │ Sosial          │ Kemanusiaan     │
└─────────────────┴─────────────────┴─────────────────┘
```

### **Gallery:**
```
┌────────┬────────┬────────┐
│ [img1] │ [img2] │ [img3] │
├────────┼────────┼────────┤
│ [img4] │ [img5] │ [img6] │
└────────┴────────┴────────┘
```

---

## 📞 KONTAK

Jika ada pertanyaan tentang image requirements:
- Tanya developer untuk spesifikasi lebih detail
- Kirim sample foto dulu sebelum finalisasi semua
- Developer bisa bantu crop/resize jika ukuran tidak pas

---

**Status**: 📝 Waiting for images
**Deadline**: Flexible (tapi semakin cepat semakin baik)
**Priority**: Logo + Hero + 3 Program images (minimum)

---

Generated: November 16, 2025
Ready for production after images uploaded! 🚀
