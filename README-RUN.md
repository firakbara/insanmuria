# 🚀 Cara Menjalankan YIMBP Landing Page

## Quick Start

### Opsi 1: Menggunakan Script (Termudah)
```bash
# Windows
start-dev.bat
```

### Opsi 2: Manual (3 Terminal)

**Terminal 1 - Database (jika belum jalan):**
```bash
docker-compose up -d
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```
Backend akan jalan di: http://localhost:3002

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend akan jalan di: http://localhost:3000

## 🔍 Verifikasi

### Cek Database
```bash
docker ps | findstr yimbp
```
Harus ada container `yimbp_db` yang running

### Cek Backend API
Buka browser: http://localhost:3002/api/health
Harus return: `{"status":"ok","timestamp":"...","service":"YIMBP Backend API"}`

### Cek Frontend
Buka browser: http://localhost:3000
Landing page YIMBP harus muncul

## 🛠️ Troubleshooting

### Error: Port already in use
**Backend (3002):**
```bash
# Cari process yang pakai port 3002
netstat -ano | findstr :3002

# Kill process (ganti PID dengan hasil di atas)
taskkill /PID <PID> /F
```

**Frontend (3000):**
```bash
# Cari process
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID> /F
```

### Error: Database connection
```bash
# Restart Docker
docker-compose down
docker-compose up -d

# Cek logs
docker logs yimbp_db
```

### Error: npm not found
Install Node.js dari: https://nodejs.org/

### Error: docker not found
Install Docker Desktop dari: https://www.docker.com/products/docker-desktop/

## 📝 First Time Setup

Jika baru pertama kali clone:

```bash
# 1. Install dependencies
cd backend
npm install

cd ../frontend
npm install

# 2. Start database
cd ..
docker-compose up -d

# 3. Run migrations (sudah auto saat docker start)

# 4. Start servers
start-dev.bat
```

## 🌐 URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3002
- **Health Check**: http://localhost:3002/api/health
- **Programs API**: http://localhost:3002/api/programs
- **Testimonials API**: http://localhost:3002/api/testimonials

## 🎯 Features to Test

1. ✅ **Header** - Mobile menu, navigation
2. ✅ **Hero** - WhatsApp button click
3. ✅ **Tentang** - Visi, Misi, Stats
4. ✅ **Legalitas** - 5 credential cards
5. ✅ **Sejarah** - Timeline
6. ✅ **Program** - Should load 5 programs from API
7. ✅ **Donasi** - Copy nomor rekening
8. ✅ **Testimonials** - Should load 3 testimonials from API
9. ✅ **FAQ** - Accordion expand/collapse
10. ✅ **CTA Final** - All 3 buttons
11. ✅ **Contact** - Maps, contact info
12. ✅ **Footer** - All links

## 📊 Check Analytics

Open browser console (F12) dan cek:
- Session ID di localStorage
- Events logged saat klik WhatsApp
- Scroll depth tracking

## 🛑 Stop Servers

**Cara 1**: Close terminal windows

**Cara 2**: Press `Ctrl+C` di masing-masing terminal

**Cara 3**: Kill all processes
```bash
# Kill all node processes
taskkill /F /IM node.exe
```

**Stop Database**:
```bash
docker-compose down
```

## 📞 Need Help?

Jika ada masalah, cek:
1. Docker Desktop harus running
2. Port 3000 dan 3002 tidak dipakai app lain
3. Node.js version >= 18
4. npm dependencies terinstall

---

**Happy Coding! 🚀**
