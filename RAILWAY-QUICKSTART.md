# 🚀 Railway Quick Start - 5 Minutes Deployment

Fast track deployment guide for YIMBP Landing Page to Railway.

---

## ⚡ Super Quick Deploy (3 Steps)

### **Step 1: Create Project (1 min)**

1. Go to https://railway.app/new
2. Click **"Deploy from GitHub repo"**
3. Select: `firakbara/insanmuria`
4. Railway creates project

### **Step 2: Add Services (2 min)**

**Add PostgreSQL:**
- Click **"+ New"** → **"Database"** → **"PostgreSQL"**

**Add Backend:**
- Click **"+ New"** → **"Empty Service"**
- Click service → **"Settings"** → **"Source"**
- Connect GitHub → Select `insanmuria` → Set root: `backend`

**Add Frontend:**
- Click **"+ New"** → **"Empty Service"**
- Click service → **"Settings"** → **"Source"**
- Connect GitHub → Select `insanmuria` → Set root: `frontend`

### **Step 3: Configure (2 min)**

**Backend Variables:**
```
NODE_ENV=production
PORT=3001
ALLOWED_ORIGINS=https://your-frontend-url.railway.app
DATABASE_URL=${{Postgres.DATABASE_URL}}
```

**Frontend Variables:**
```
NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app/api
NEXT_PUBLIC_SITE_NAME=Yayasan Insan Muria Bakti Pertiwi
NEXT_PUBLIC_SITE_URL=https://your-frontend-url.railway.app
NEXT_PUBLIC_WA_NUMBER_1=6281328588004
NEXT_PUBLIC_WA_NUMBER_2=6285228109222
```

**Generate Domains:**
1. Backend → Settings → Generate Domain
2. Frontend → Settings → Generate Domain
3. Copy URLs and update variables above

**Done!** 🎉

---

## 🔄 Run Database Migrations

After deployment, run migrations to create tables:

**Option 1 - Railway CLI:**
```bash
npm install -g @railway/cli
railway login
railway link
railway run psql $DATABASE_URL < migrations/001_initial_schema.sql
railway run psql $DATABASE_URL < migrations/002_seed_data.sql
```

**Option 2 - Railway Dashboard:**
1. PostgreSQL service → **Data** → **Query**
2. Copy content from `migrations/001_initial_schema.sql`
3. Execute
4. Repeat for `002_seed_data.sql`

---

## ✅ Verify

**Test Backend:**
```
https://your-backend-url.railway.app/api/health
```

**Test Frontend:**
```
https://your-frontend-url.railway.app
```

---

## 📖 Full Guide

For detailed instructions, see: [RAILWAY-DEPLOYMENT.md](./RAILWAY-DEPLOYMENT.md)

---

**Time Required**: 5 minutes
**Cost**: $0 (uses free $5 credits)
**Auto-deploy**: ✅ Push to GitHub = auto deploy
