# 🚂 Railway Deployment Guide - YIMBP Landing Page

Complete guide to deploy your fullstack Next.js + Express + PostgreSQL app to Railway.app

---

## 📋 Prerequisites

1. ✅ GitHub account with repository: `https://github.com/firakbara/insanmuria`
2. ✅ Railway account (sign up at https://railway.app)
3. ✅ $5 free credits (given on signup)

---

## 🚀 Deployment Steps

### **Step 1: Create Railway Project**

1. Go to https://railway.app/dashboard
2. Click **"New Project"**
3. Select **"Deploy from GitHub repo"**
4. Authorize Railway to access your GitHub
5. Select repository: `firakbara/insanmuria`

### **Step 2: Add PostgreSQL Database**

1. In your Railway project dashboard
2. Click **"+ New"** → **"Database"** → **"Add PostgreSQL"**
3. Railway will create a PostgreSQL instance
4. It will auto-generate: `DATABASE_URL`

### **Step 3: Deploy Backend (Express API)**

1. Click **"+ New"** → **"GitHub Repo"** → Select `insanmuria`
2. Railway will ask for **Root Directory**
3. Set **Root Directory**: `backend`
4. Railway will auto-detect Node.js and deploy

**Environment Variables for Backend:**
```env
NODE_ENV=production
PORT=3001
ALLOWED_ORIGINS=https://your-frontend-url.railway.app
DATABASE_URL=${{Postgres.DATABASE_URL}}
```

**How to add:**
- Go to Backend service → **Variables** tab
- Add each variable
- For `DATABASE_URL`: Click **"+ New Variable"** → **"Reference"** → Select PostgreSQL database

### **Step 4: Deploy Frontend (Next.js)**

1. Click **"+ New"** → **"GitHub Repo"** → Select `insanmuria` again
2. Set **Root Directory**: `frontend`
3. Railway will auto-detect Next.js and deploy

**Environment Variables for Frontend:**
```env
NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app/api
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_NAME=Yayasan Insan Muria Bakti Pertiwi
NEXT_PUBLIC_SITE_URL=https://your-frontend-url.railway.app
NEXT_PUBLIC_WA_NUMBER_1=6281328588004
NEXT_PUBLIC_WA_NUMBER_2=6285228109222
```

**How to add:**
- Go to Frontend service → **Variables** tab
- Add each variable

### **Step 5: Setup Database Tables**

Railway doesn't auto-run migrations, so you need to run them manually:

**Option A: Using Railway CLI**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Link to your project
railway link

# Run migrations
railway run psql $DATABASE_URL < migrations/001_initial_schema.sql
railway run psql $DATABASE_URL < migrations/002_seed_data.sql
```

**Option B: Using Railway Dashboard**
1. Go to PostgreSQL service → **Data** tab
2. Click **"Query"**
3. Copy-paste content from `migrations/001_initial_schema.sql`
4. Click **"Execute"**
5. Repeat for `migrations/002_seed_data.sql`

---

## 🔗 Get Your URLs

After deployment completes:

### **Backend URL:**
1. Go to Backend service → **Settings** tab
2. Click **"Generate Domain"**
3. You'll get: `https://insanmuria-backend-production.up.railway.app`

### **Frontend URL:**
1. Go to Frontend service → **Settings** tab
2. Click **"Generate Domain"**
3. You'll get: `https://insanmuria-frontend-production.up.railway.app`

### **Custom Domain (Optional):**
1. Go to Frontend service → **Settings** → **Domains**
2. Click **"Custom Domain"**
3. Add your domain (e.g., `yimbp.org`)
4. Follow DNS configuration instructions

---

## 🔄 Update Environment Variables with URLs

After getting URLs, update these variables:

**Backend Service:**
```env
ALLOWED_ORIGINS=https://insanmuria-frontend-production.up.railway.app
```

**Frontend Service:**
```env
NEXT_PUBLIC_API_URL=https://insanmuria-backend-production.up.railway.app/api
NEXT_PUBLIC_SITE_URL=https://insanmuria-frontend-production.up.railway.app
```

**How to update:**
- Go to each service → **Variables** tab
- Edit the variables
- Service will auto-redeploy

---

## ✅ Verify Deployment

### **1. Check Backend:**
```bash
curl https://insanmuria-backend-production.up.railway.app/api/health
# Should return: {"status":"ok","timestamp":"..."}
```

### **2. Check Frontend:**
Open browser: `https://insanmuria-frontend-production.up.railway.app`

### **3. Check Database Connection:**
```bash
curl https://insanmuria-backend-production.up.railway.app/api/programs
# Should return JSON array of programs
```

---

## 📊 Railway Dashboard Overview

Your project will have **3 services**:

1. **PostgreSQL** (Database)
   - Auto-managed by Railway
   - Automatic backups
   - Connection pooling

2. **Backend** (Express API)
   - Root: `backend/`
   - Port: 3001
   - Connects to PostgreSQL

3. **Frontend** (Next.js)
   - Root: `frontend/`
   - Port: 3000
   - Connects to Backend API

---

## 🔍 Troubleshooting

### **Backend not connecting to database:**
```bash
# Check DATABASE_URL is set
railway variables --service backend

# Test connection
railway run --service backend npm run dev
```

### **Frontend can't reach backend:**
- Make sure `NEXT_PUBLIC_API_URL` is correct
- Check CORS settings in backend
- Verify backend is running

### **Build fails:**
```bash
# Check build logs
railway logs --service backend
railway logs --service frontend

# Common issues:
# - Missing dependencies: npm install missing-package
# - TypeScript errors: Fix in local dev first
# - Environment variables: Add in Railway dashboard
```

### **Database migrations not running:**
```bash
# Manual migration
railway run psql $DATABASE_URL < migrations/001_initial_schema.sql
```

---

## 💰 Cost Estimation

**Free Tier ($5 credits/month):**
- Covers ~500 hours of compute
- Sufficient for small-medium traffic
- 1GB PostgreSQL storage included

**If you exceed free tier:**
- $0.01/minute compute time
- $0.25/GB storage/month
- Typically $5-10/month for small apps

---

## 🔄 Auto-Deploy from GitHub

Railway auto-deploys when you push to `main` branch:

```bash
# Make changes locally
git add .
git commit -m "Update feature"
git push origin main

# Railway will:
# 1. Detect push
# 2. Build backend + frontend
# 3. Deploy new versions
# 4. Zero-downtime deployment
```

---

## 📝 Environment Variables Summary

### **Backend:**
| Variable | Example | Required |
|----------|---------|----------|
| `NODE_ENV` | `production` | ✅ |
| `PORT` | `3001` | ✅ |
| `DATABASE_URL` | `postgresql://...` | ✅ (Auto-set) |
| `ALLOWED_ORIGINS` | `https://your-frontend.railway.app` | ✅ |

### **Frontend:**
| Variable | Example | Required |
|----------|---------|----------|
| `NEXT_PUBLIC_API_URL` | `https://your-backend.railway.app/api` | ✅ |
| `NEXT_PUBLIC_SITE_NAME` | `Yayasan Insan Muria Bakti Pertiwi` | ✅ |
| `NEXT_PUBLIC_SITE_URL` | `https://your-frontend.railway.app` | ✅ |
| `NEXT_PUBLIC_WA_NUMBER_1` | `6281328588004` | ✅ |
| `NEXT_PUBLIC_WA_NUMBER_2` | `6285228109222` | ✅ |
| `NEXT_PUBLIC_GA_ID` | `G-XXXXXXXXXX` | ❌ (Optional) |

---

## 🎯 Next Steps After Deployment

1. ✅ Test all features on production
2. ✅ Setup custom domain (optional)
3. ✅ Configure Google Analytics
4. ✅ Setup monitoring/alerts
5. ✅ Add SSL certificate (auto by Railway)
6. ✅ Test WhatsApp integration
7. ✅ Load test with realistic traffic

---

## 📞 Support

**Railway Support:**
- Docs: https://docs.railway.app
- Discord: https://discord.gg/railway
- Status: https://status.railway.app

**Project Issues:**
- GitHub: https://github.com/firakbara/insanmuria/issues

---

**Generated**: November 16, 2025
**Railway Version**: v2
**Node Version**: 18.x (auto-detected)
