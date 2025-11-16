# 🔄 Cara Restart Server

## Error 500 atau Image Tidak Muncul?

### Quick Fix:

1. **Stop semua server yang running:**
   - Tekan `Ctrl+C` di terminal backend
   - Tekan `Ctrl+C` di terminal frontend
   - Atau tutup semua terminal windows

2. **Clear Next.js cache:**
   ```bash
   cd frontend
   rmdir /s /q .next
   ```

3. **Restart Backend:**
   ```bash
   cd backend
   npm run dev
   ```

4. **Restart Frontend (terminal baru):**
   ```bash
   cd frontend
   npm run dev
   ```

5. **Open browser:**
   - Clear cache: `Ctrl+Shift+R` (hard refresh)
   - Open: http://localhost:3000

---

## Jika Masih Error:

### Check Port Usage:
```bash
# Check port 3000
netstat -ano | findstr :3000

# Check port 3002  
netstat -ano | findstr :3002

# Kill if needed
taskkill /PID <PID_NUMBER> /F
```

### Reinstall Dependencies:
```bash
# Frontend
cd frontend
rmdir /s /q node_modules
npm install

# Backend
cd backend
rmdir /s /q node_modules
npm install
```

---

## Image Issues:

### Check images exist:
```bash
dir frontend\public\images
```

### Should see:
- logo-yimbp.png
- hero-yimbp.jpg
- kegiatan*.jpg files

---

**Generated**: November 16, 2025
