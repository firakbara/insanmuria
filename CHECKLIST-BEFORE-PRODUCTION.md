# ✅ Checklist Sebelum Production

**Project**: YIMBP Landing Page
**Last Updated**: November 16, 2025

---

## 🎯 YANG HARUS DILENGKAPI SEBELUM GO LIVE

### 1. **IMAGES** 📸

- [ ] **Logo yayasan** (`logo-yimbp.png`) - 200x200px
- [ ] **Hero background** (`hero-yimbp.jpg`) - 1920x1080px
- [ ] **Program Pendidikan** (`program-pendidikan.jpg`) - 800x600px
- [ ] **Program Sosial** (`program-sosial.jpg`) - 800x600px
- [ ] **Program Kemanusiaan** (`program-kemanusiaan.jpg`) - 800x600px
- [ ] **Program Ramadan** (`program-ramadan.jpg`) - 800x600px
- [ ] **Program Lainnya** (`program-lainnya.jpg`) - 800x600px
- [ ] **Gallery** (6 images optional) - 800x600px each

**Lihat detail**: `IMAGE-REQUIREMENTS.md`

---

### 2. **DATA BANK** 🏦

Update di file: `frontend/components/sections/Donation.tsx`

#### **Bank BRI:**
- [ ] Nama Rekening: Yayasan Insan Muria Bakti Pertiwi ✅
- [ ] Nomor Rekening: `0000-0000-0000-0000` ❌ **PERLU DIUPDATE!**

**Line 105-106:**
```tsx
<code className="...">
  0000-0000-0000-0000  {/* GANTI INI */}
</code>
```

#### **Bank Mandiri:**
- [ ] Nama Rekening: Yayasan Insan Muria Bakti Pertiwi ✅
- [ ] Nomor Rekening: `0000-0000-0000-0000` ❌ **PERLU DIUPDATE!**

**Line 136-137:**
```tsx
<code className="...">
  0000-0000-0000-0000  {/* GANTI INI */}
</code>
```

---

### 3. **GOOGLE MAPS** 🗺️

Update di file: `frontend/components/sections/Contact.tsx`

- [ ] Koordinat Google Maps yang tepat
- [ ] Embed URL yang benar

**Current**: Placeholder koordinat
**Line 92**: Update iframe src dengan embed URL yang benar

**Cara dapat embed URL:**
1. Buka Google Maps
2. Cari alamat: "Jl. Raya Besito, Grogol RT 02 RW 04 No. 483, Bakalankrapyak, Kaliwungu, Kudus"
3. Klik "Share" → "Embed a map"
4. Copy iframe code
5. Paste ke Contact.tsx

---

### 4. **GOOGLE ANALYTICS** 📊

Update di file: `frontend/.env.local`

- [ ] GA4 Measurement ID

**Current:**
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

**Update dengan:**
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX  {/* GA4 ID yang asli */}
```

**Cara dapat GA ID:**
1. Buat akun Google Analytics 4
2. Create property untuk YIMBP
3. Copy Measurement ID (format: G-XXXXXXXXXX)
4. Update .env.local

---

### 5. **DOMAIN & HOSTING** 🌐

- [ ] Beli domain (misal: yimbp.org, yimbp.id, yimbp.com)
- [ ] Setup hosting untuk:
  - Frontend (Vercel - GRATIS)
  - Backend (Railway/Render - GRATIS tier available)
  - Database (Supabase/Railway - GRATIS tier available)

**Recommended:**
- Domain: Niaga.com, Namecheap (.org = $12/tahun)
- Frontend: Vercel (gratis unlimited)
- Backend: Railway (gratis $5 credit/bulan)
- Database: Supabase (gratis 500MB)

---

### 6. **SSL CERTIFICATE** 🔒

- [ ] HTTPS enabled
- [ ] SSL certificate active

**Note**: Vercel provides free SSL automatically

---

### 7. **CONTENT REVIEW** ✍️

- [ ] Review semua copywriting
- [ ] Cek typo di semua section
- [ ] Pastikan nomor telepon benar:
  - WhatsApp 1: 0813-2858-8004
  - WhatsApp 2: 0852-2810-9222
  - Telepon: 0291-2918473
- [ ] Pastikan email benar: insanmuria@gmail.com
- [ ] Review alamat lengkap

---

### 8. **TESTING** 🧪

#### **Desktop Testing:**
- [ ] Chrome
- [ ] Firefox
- [ ] Edge
- [ ] Safari (jika ada Mac)

#### **Mobile Testing:**
- [ ] Android (Chrome)
- [ ] iPhone (Safari)
- [ ] iPad

#### **Functional Testing:**
- [ ] Semua link WhatsApp berfungsi
- [ ] Copy nomor rekening berfungsi
- [ ] Smooth scroll navigation berfungsi
- [ ] Mobile menu berfungsi
- [ ] FAQ accordion berfungsi
- [ ] Google Maps berfungsi
- [ ] Email link berfungsi (mailto:)
- [ ] Phone link berfungsi (tel:)

#### **Performance Testing:**
- [ ] Lighthouse score > 90
- [ ] Page load < 3 seconds
- [ ] Images optimized (WebP)
- [ ] No console errors

---

### 9. **SEO** 🔍

File: `frontend/app/layout.tsx`

- [ ] Meta title ✅
- [ ] Meta description ✅
- [ ] Meta keywords ✅
- [ ] Open Graph tags ✅
- [ ] Favicon (convert logo to .ico)
- [ ] Sitemap.xml (generate)
- [ ] Robots.txt (create)

**To generate sitemap:**
```bash
npm install next-sitemap
```

**Create robots.txt:**
```
User-agent: *
Allow: /
Sitemap: https://yourdomain.com/sitemap.xml
```

---

### 10. **ANALYTICS EVENTS** 📈

- [ ] Test WhatsApp click tracking
- [ ] Test scroll depth tracking
- [ ] Test phone click tracking
- [ ] Test email click tracking
- [ ] Verify events appear in GA4

---

## 📋 QUICK CHECKLIST

**Before Launch:**
```
[❌] Images uploaded (7 minimum)
[❌] Bank account numbers updated
[❌] Google Maps embed updated
[❌] Google Analytics ID updated
[❌] Domain purchased
[❌] SSL certificate active
[❌] Content reviewed
[❌] Mobile tested
[❌] Desktop tested
[❌] All links working
[❌] Performance optimized
```

**After Launch:**
```
[ ] Monitor analytics
[ ] Test from different locations
[ ] Get feedback from users
[ ] Fix any bugs found
[ ] Regular backups
```

---

## 🚀 DEPLOYMENT STEPS

### **Step 1: Prepare**
1. Complete all checklist above
2. Test everything locally
3. Get approval from yayasan leadership

### **Step 2: Deploy Database**
1. Create PostgreSQL on Supabase/Railway
2. Run migrations
3. Insert seed data
4. Test connection

### **Step 3: Deploy Backend**
1. Push code to GitHub
2. Connect to Railway/Render
3. Set environment variables
4. Deploy
5. Test API endpoints

### **Step 4: Deploy Frontend**
1. Update API URL in .env
2. Push to GitHub
3. Connect to Vercel
4. Set environment variables
5. Deploy
6. Test full site

### **Step 5: Connect Domain**
1. Add domain in Vercel
2. Update DNS records
3. Wait for propagation (up to 24h)
4. Verify HTTPS works

### **Step 6: Go Live**
1. Final testing
2. Announce to team
3. Share link on social media
4. Monitor analytics

---

## ⚠️ IMPORTANT NOTES

### **Jangan Lupa:**
1. Backup database before making changes
2. Test di incognito mode
3. Clear cache sebelum test
4. Screenshot sebelum dan sesudah changes
5. Document semua password/credentials
6. Setup email notifications untuk errors

### **Security:**
1. Never commit .env files to git
2. Use strong passwords
3. Enable 2FA on hosting accounts
4. Regular security updates
5. Monitor for unusual activity

---

## 📞 SUPPORT

**Jika ada masalah:**
1. Check console for errors (F12)
2. Test di browser lain
3. Clear cache & cookies
4. Restart servers
5. Check error logs

**Get Help:**
- Vercel documentation
- Railway documentation
- Stack Overflow
- Contact developer

---

## ✨ BONUS FEATURES (Future)

**Phase 2** (setelah launch):
- [ ] Blog section untuk news & updates
- [ ] Donation tracking dashboard
- [ ] Online payment gateway
- [ ] Member login area
- [ ] Photo gallery dengan lightbox
- [ ] Video testimonials
- [ ] Multi-language (English)
- [ ] WhatsApp chatbot integration

---

**Status**: ⏳ Waiting for completion
**Timeline**: 1-2 days after all requirements met
**Go Live**: Segera setelah testing selesai

---

Generated: November 16, 2025
Almost ready for production! 🎉
