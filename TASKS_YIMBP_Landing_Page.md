# YIMBP Landing Page - Development Task Breakdown

**Project**: Yayasan Insan Muria Bakti Pertiwi Landing Page
**Generated**: November 16, 2025
**Complexity**: STANDARD (5-7 days)
**Team**: 1-2 developers

---

## MILESTONE OVERVIEW

| Milestone | Duration | Focus | Deliverables |
|-----------|----------|-------|--------------|
| **M1** | 1-2 days | Setup & Infrastructure | Docker, Database, API boilerplate |
| **M2** | 1 day | Frontend Setup | Tailwind, shadcn/ui, Components |
| **M3** | 2-3 days | Landing Page Development | All 12 sections complete |
| **M4** | 1 day | Integration & Analytics | GA4, WhatsApp, Maps |
| **M5** | 1 day | Testing & Deployment | QA, Optimization, Launch |
| **Total** | **5-7 days** | Full project | Production-ready site |

---

## MILESTONE 1: SETUP & INFRASTRUCTURE

**Duration**: 1-2 days
**Goal**: Set up complete development environment

### Day 1 Tasks

#### Task 1.1: Project Initialization (30 min)
```bash
# Create project structure
mkdir yimbp-landing-page
cd yimbp-landing-page
git init
echo "node_modules/
.env
.env.local
.next/
dist/" > .gitignore

# Create folders
mkdir frontend backend
```

**Deliverable**: ✅ Git repository initialized

---

#### Task 1.2: Frontend Setup (1 hour)
```bash
cd frontend
npx create-next-app@latest . --typescript --tailwind --app --eslint
npm install
```

**Install Dependencies**:
```bash
npm install lucide-react class-variance-authority clsx tailwind-merge
```

**Deliverable**: ✅ Next.js project running on localhost:3000

---

#### Task 1.3: Backend Setup (1 hour)
```bash
cd ../backend
npm init -y
npm install express pg dotenv cors
npm install -D @types/express @types/node @types/pg @types/cors typescript ts-node nodemon
```

**Create tsconfig.json**:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true
  }
}
```

**Create basic server** (`backend/src/server.ts`):
```typescript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

**Update package.json scripts**:
```json
{
  "scripts": {
    "dev": "nodemon src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

**Deliverable**: ✅ Express server running on localhost:3001

---

#### Task 1.4: Docker Setup (1 hour)
**Create docker-compose.yml** (project root):
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: yimbp_db
    environment:
      POSTGRES_DB: yimbp_db
      POSTGRES_USER: yimbp_user
      POSTGRES_PASSWORD: yimbp_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    networks:
      - yimbp_network

volumes:
  postgres_data:

networks:
  yimbp_network:
    driver: bridge
```

**Start Docker**:
```bash
docker-compose up -d
```

**Deliverable**: ✅ PostgreSQL running in Docker

---

### Day 2 Tasks

#### Task 1.5: Database Connection (30 min)
**Create database connection** (`backend/src/lib/db.ts`):
```typescript
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 
    'postgresql://yimbp_user:yimbp_password@localhost:5432/yimbp_db'
});

export const query = (text: string, params?: any[]) => {
  return pool.query(text, params);
};

export default pool;
```

**Test connection**:
```typescript
// backend/src/test-db.ts
import { query } from './lib/db';

async function testConnection() {
  try {
    const result = await query('SELECT NOW()');
    console.log('DB Connected:', result.rows[0]);
  } catch (err) {
    console.error('DB Error:', err);
  }
}

testConnection();
```

**Deliverable**: ✅ Database connection working

---

#### Task 1.6: Database Migrations (1-2 hours)
**Create migration file** (`backend/migrations/001_initial_schema.sql`):
```sql
-- Copy complete schema from Tech Spec
-- (site_settings, page_events, user_sessions, programs, gallery_images, testimonials)
```

**Create seed file** (`backend/migrations/002_seed_data.sql`):
```sql
-- Copy seed data from Tech Spec
-- (site settings, programs, testimonials)
```

**Run migrations**:
```bash
# Manual method
psql postgresql://yimbp_user:yimbp_password@localhost:5432/yimbp_db < migrations/001_initial_schema.sql
psql postgresql://yimbp_user:yimbp_password@localhost:5432/yimbp_db < migrations/002_seed_data.sql
```

**Or create script** (`backend/scripts/migrate.ts`):
```typescript
import { readFileSync } from 'fs';
import { query } from '../src/lib/db';

async function migrate() {
  const schema = readFileSync('./migrations/001_initial_schema.sql', 'utf8');
  const seed = readFileSync('./migrations/002_seed_data.sql', 'utf8');
  
  try {
    await query(schema);
    console.log('✅ Schema created');
    await query(seed);
    console.log('✅ Data seeded');
  } catch (err) {
    console.error('Migration error:', err);
  }
}

migrate();
```

**Deliverable**: ✅ Database tables created & seeded

---

#### Task 1.7: Environment Variables (15 min)
**Create .env.example** (frontend):
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_WA_NUMBER_1=6281328588004
NEXT_PUBLIC_WA_NUMBER_2=6285228109222
```

**Create .env.example** (backend):
```bash
DATABASE_URL=postgresql://yimbp_user:yimbp_password@localhost:5432/yimbp_db
NODE_ENV=development
PORT=3001
ALLOWED_ORIGINS=http://localhost:3000
```

**Copy to .env.local** and fill in actual values

**Deliverable**: ✅ Environment variables configured

---

#### Task 1.8: Basic API Endpoints (1 hour)
**Create health endpoint** (already done in 1.3)

**Create analytics endpoint** (`backend/src/routes/analytics.ts`):
```typescript
import { Router } from 'express';
import { query } from '../lib/db';

const router = Router();

router.post('/event', async (req, res) => {
  try {
    const { eventType, eventName, sessionId, userId, pageUrl, data } = req.body;
    
    if (!eventType || !eventName || !sessionId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const result = await query(
      `INSERT INTO page_events (event_type, event_name, session_id, user_id, page_url, data)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [eventType, eventName, sessionId, userId, pageUrl, JSON.stringify(data)]
    );
    
    res.json({ success: true, eventId: result.rows[0].id });
  } catch (err) {
    console.error('Analytics error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
```

**Mount router** (`backend/src/server.ts`):
```typescript
import analyticsRouter from './routes/analytics';

app.use('/api/analytics', analyticsRouter);
```

**Deliverable**: ✅ API endpoints functional

---

### M1 Acceptance Criteria
- [ ] Docker PostgreSQL running
- [ ] Frontend dev server running (localhost:3000)
- [ ] Backend API server running (localhost:3001)
- [ ] Database tables created
- [ ] Seed data inserted
- [ ] `/api/health` returns 200 OK
- [ ] Environment variables configured
- [ ] No console errors

---

## MILESTONE 2: FRONTEND SETUP & COMPONENTS

**Duration**: 1 day
**Goal**: Set up Tailwind, shadcn/ui, and base components

### Task 2.1: Tailwind Configuration (30 min)
**Update tailwind.config.ts**:
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#2D6A4F',
        'brand-secondary': '#52B788',
        'brand-accent': '#95D5B2',
      },
    },
  },
  plugins: [],
}
export default config
```

**Test Tailwind**: Create a simple component with brand colors

**Deliverable**: ✅ Tailwind configured with brand colors

---

### Task 2.2: shadcn/ui Installation (30 min)
```bash
npx shadcn-ui@latest init
```

**Install needed components**:
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add accordion
npx shadcn-ui@latest add sheet
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add input
npx shadcn-ui@latest add toast
```

**Deliverable**: ✅ shadcn/ui components installed

---

### Task 2.3: Create Layout Components (1 hour)
**Create Header** (`components/layout/Header.tsx`):
```typescript
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export default function Header() {
  const navLinks = [
    { href: '#tentang', label: 'Tentang Kami' },
    { href: '#program', label: 'Program' },
    { href: '#donasi', label: 'Cara Donasi' },
    { href: '#kontak', label: 'Kontak' },
  ];
  
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="font-bold text-xl text-brand-primary">
          YIMBP
        </div>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} className="hover:text-brand-primary">
              {link.label}
            </a>
          ))}
        </nav>
        
        {/* CTA */}
        <Button className="hidden md:block bg-brand-primary">
          💚 Donasi
        </Button>
        
        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <nav className="flex flex-col gap-4 mt-8">
              {navLinks.map(link => (
                <a key={link.href} href={link.href}>{link.label}</a>
              ))}
              <Button className="bg-brand-primary w-full">💚 Donasi</Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
```

**Create Footer** (`components/layout/Footer.tsx`):
```typescript
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        {/* 4 columns grid */}
        <div className="grid md:grid-cols-4 gap-8">
          {/* Column 1: About */}
          <div>
            <h4 className="font-bold mb-4">Tentang</h4>
            <p className="text-sm text-gray-400">
              Yayasan Insan Muria Bakti Pertiwi
            </p>
          </div>
          {/* ...3 more columns */}
        </div>
        
        <Separator className="my-8 bg-gray-700" />
        
        {/* Bottom */}
        <div className="text-center text-sm text-gray-400">
          © 2025 YIMBP. SK Kemenkumham: AHU-0016500.AH.01.04.Tahun 2019
        </div>
      </div>
    </footer>
  );
}
```

**Deliverable**: ✅ Header & Footer components

---

### Task 2.4: Create Common Components (1 hour)
**SectionContainer** (`components/common/SectionContainer.tsx`):
```typescript
interface Props {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: 'white' | 'gray' | 'green';
}

export default function SectionContainer({ 
  children, 
  id, 
  className = '', 
  background = 'white' 
}: Props) {
  const bgClass = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    green: 'bg-green-50'
  }[background];
  
  return (
    <section id={id} className={`py-16 md:py-24 ${bgClass} ${className}`}>
      <div className="container mx-auto px-4 max-w-7xl">
        {children}
      </div>
    </section>
  );
}
```

**CTAButton**, **SectionHeading**, etc.

**Deliverable**: ✅ Reusable components ready

---

### Task 2.5: Set Up Image Optimization (30 min)
**Create image placeholder** (`public/images/placeholder.png`)

**Configure Next.js Image**:
```typescript
// next.config.js
module.exports = {
  images: {
    domains: ['localhost'],
    formats: ['image/webp', 'image/avif'],
  },
};
```

**Deliverable**: ✅ Image optimization ready

---

### M2 Acceptance Criteria
- [ ] Tailwind working with brand colors
- [ ] shadcn/ui components installed
- [ ] Header component responsive
- [ ] Footer component complete
- [ ] Common components created
- [ ] Mobile menu working
- [ ] No style conflicts

---

## MILESTONE 3: LANDING PAGE DEVELOPMENT

**Duration**: 2-3 days
**Goal**: Build all 12 landing page sections

### Day 1 - Core Sections

#### Task 3.1: Hero Section (2 hours)
**Create Hero** (`components/sections/Hero.tsx`):
- Full viewport height background image
- Headline + subheadline
- 2 CTA buttons (WhatsApp + Learn More)
- "Resmi Kemenkumham" badge
- Responsive layout

**Deliverable**: ✅ Hero section complete

---

#### Task 3.2: Tentang Section (1.5 hours)
**Create About** (`components/sections/About.tsx`):
- Introduction paragraph
- Visi & Misi (2-column grid)
- Stats display (4 cards: 2019, 39, 100%, 3)
- Responsive layout

**Deliverable**: ✅ About section complete

---

#### Task 3.3: Legalitas Section (1.5 hours)
**Create Legality** (`components/sections/Legality.tsx`):
- 5 credential cards (Akta, SK, Peresmian, Dukungan, Lokal)
- CheckCircle icons
- Grid layout (2 cols mobile, 3 cols desktop)

**Deliverable**: ✅ Legality section complete

---

#### Task 3.4: Sejarah Section (1 hour)
**Create History** (`components/sections/History.tsx`):
- Timeline component (4 milestones)
- Text content
- Simple, clean layout

**Deliverable**: ✅ History section complete

---

### Day 2 - Content Sections

#### Task 3.5: Program Section (2-3 hours)
**Create Programs** (`components/sections/Programs.tsx`):
- 5 program cards (Pendidikan, Sosial, Kemanusiaan, Ramadan, Lainnya)
- Each card: Image + Title + Description + Impact badge
- 6-image gallery grid below
- Responsive grid (1 col mobile, 2 tablet, 3 desktop)
- Image lazy loading

**Deliverable**: ✅ Program section with gallery

---

#### Task 3.6: Cara Donasi Section (2 hours)
**Create Donation** (`components/sections/Donation.tsx`):
- 5 method cards:
  1. WhatsApp (2 numbers, CTA button)
  2. Bank Transfer (BRI, copy button)
  3. E-Wallet (multiple options)
  4. Kantor Langsung (address, hours, maps link)
  5. Relawan (contact button)
- Copy-to-clipboard functionality
- Toast notifications
- WhatsApp link generation

**Deliverable**: ✅ Donation methods section

---

#### Task 3.7: Testimoni Section (1 hour)
**Create Testimonials** (`components/sections/Testimonials.tsx`):
- 3 testimonial cards
- Avatar placeholders
- Author name + title
- Quote text
- Grid layout

**Deliverable**: ✅ Testimonials section

---

### Day 3 - Final Sections

#### Task 3.8: FAQ Section (1.5 hours)
**Create FAQ** (`components/sections/FAQ.tsx`):
- Accordion component with 8 Q&A
- Smooth expand/collapse
- Single item open at a time
- Mobile-friendly

**Deliverable**: ✅ FAQ section

---

#### Task 3.9: CTA Final Section (1 hour)
**Create CTAFinal** (`components/sections/CTAFinal.tsx`):
- Large headline
- Stats reminder (3 key stats)
- 3 CTA buttons (WhatsApp, Email, Phone)
- Prominent, conversion-focused design

**Deliverable**: ✅ Final CTA section

---

#### Task 3.10: Kontak Section (1.5 hours)
**Create Contact** (`components/sections/Contact.tsx`):
- Contact info cards (WhatsApp, Phone, Email, Address, Hours)
- Google Maps embed
- Click-to-call/email links
- "Open in Maps" button
- 2-column layout (info + map)

**Deliverable**: ✅ Contact section with map

---

#### Task 3.11: Assemble Main Page (30 min)
**Update app/page.tsx**:
```typescript
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
// ...import all sections

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Legality />
        <History />
        <Programs />
        <Donation />
        <Testimonials />
        <FAQ />
        <CTAFinal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
```

**Deliverable**: ✅ Complete landing page assembled

---

### M3 Acceptance Criteria
- [ ] All 12 sections render correctly
- [ ] Mobile responsive (test on 375px width)
- [ ] Tablet responsive (test on 768px)
- [ ] Desktop responsive (test on 1440px)
- [ ] All images display (placeholder OK)
- [ ] Smooth scroll to sections working
- [ ] Mobile menu functional
- [ ] No layout shifts (CLS)
- [ ] No broken styles

---

## MILESTONE 4: INTEGRATION & ANALYTICS

**Duration**: 1 day
**Goal**: Connect analytics, WhatsApp, Google Maps

### Task 4.1: Google Analytics Setup (1 hour)
**Install gtag** (`app/layout.tsx`):
```typescript
import Script from 'next/script';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**Deliverable**: ✅ GA4 tracking active

---

### Task 4.2: Analytics Helper Functions (1 hour)
**Create analytics lib** (`lib/analytics.ts`):
```typescript
export const trackEvent = (name: string, params?: any) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', name, params);
  }
  
  // Also save to database
  const sessionId = getSessionId();
  fetch('/api/analytics/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventType: 'custom',
      eventName: name,
      sessionId,
      pageUrl: window.location.href,
      data: params
    })
  }).catch(console.error);
};

export const trackWhatsAppClick = (source: string) => {
  trackEvent('whatsapp_click', { source, label: source });
};

export const getSessionId = () => {
  if (typeof window === 'undefined') return '';
  let sid = localStorage.getItem('session_id');
  if (!sid) {
    sid = `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('session_id', sid);
  }
  return sid;
};
```

**Deliverable**: ✅ Analytics tracking functions

---

### Task 4.3: Add Event Tracking to CTAs (1 hour)
**Update WhatsApp buttons** in Hero, Donation, CTA sections:
```typescript
import { trackWhatsAppClick } from '@/lib/analytics';

const handleWhatsAppClick = (source: string) => {
  trackWhatsAppClick(source);
  window.open('https://wa.me/6281328588004?text=...', '_blank');
};

<Button onClick={() => handleWhatsAppClick('hero')}>
  💚 Salurkan Donasi
</Button>
```

**Add tracking to**:
- WhatsApp clicks (all locations)
- Phone clicks
- Email clicks
- Copy rekening
- Maps clicks
- FAQ expands

**Deliverable**: ✅ All CTAs tracked

---

### Task 4.4: Scroll Tracking (30 min)
**Create scroll hook** (`hooks/useScrollTracking.ts`):
```typescript
import { useEffect, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

export const useScrollTracking = () => {
  const [tracked, setTracked] = useState<Record<string, boolean>>({});
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const percentage = Math.round((scrolled / scrollHeight) * 100);
      
      [25, 50, 75, 100].forEach(depth => {
        if (percentage >= depth && !tracked[depth.toString()]) {
          trackEvent('scroll_depth', { depth });
          setTracked(prev => ({ ...prev, [depth.toString()]: true }));
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tracked]);
};
```

**Use in page**: `useScrollTracking()` in main page component

**Deliverable**: ✅ Scroll depth tracking

---

### Task 4.5: Google Maps Integration (30 min)
**Get embed code** from Google Maps for yayasan address

**Add to Contact section**:
```typescript
<iframe
  src="https://www.google.com/maps/embed?pb=..." 
  width="100%"
  height="400"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  className="rounded-lg"
/>
```

**Add "Open in Maps" button** with tracking

**Deliverable**: ✅ Google Maps embedded

---

### Task 4.6: Test Analytics (1 hour)
**Testing checklist**:
- [ ] Open GA4 Real-time view
- [ ] Visit landing page
- [ ] Verify page_view event
- [ ] Click WhatsApp button → verify event in GA4
- [ ] Scroll to 50% → verify scroll_depth event
- [ ] Click phone number → verify event
- [ ] Check database for events
- [ ] Test on mobile device

**Deliverable**: ✅ Analytics verified working

---

### M4 Acceptance Criteria
- [ ] Google Analytics 4 tracking active
- [ ] Page views appearing in GA4 real-time
- [ ] WhatsApp clicks tracked (all locations)
- [ ] Scroll depth tracked (25%, 50%, 75%, 100%)
- [ ] All CTA clicks tracked
- [ ] Events saving to database
- [ ] Google Maps embedded & interactive
- [ ] Session ID persisting in localStorage

---

## MILESTONE 5: TESTING, OPTIMIZATION & DEPLOYMENT

**Duration**: 1 day
**Goal**: QA, optimize, launch to production

### Task 5.1: Image Optimization (1-2 hours)
**Prepare images**:
- Convert to WebP format
- Compress (use TinyPNG or similar)
- Create multiple sizes (responsive)
- Add to `/public/images/` folder

**Replace placeholders**:
- hero-yimbp.jpg
- program-*.jpg (5 images)
- kegiatan*.jpg (6 images)
- logo-yimbp.png

**Verify Next.js Image component** on all images

**Deliverable**: ✅ All images optimized

---

### Task 5.2: SEO Meta Tags (30 min)
**Update app/layout.tsx metadata**:
```typescript
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Yayasan Insan Muria Bakti Pertiwi | Yayasan Sosial Kudus',
  description: 'Yayasan resmi SK Kemenkumham sejak 2019. Fokus pemberdayaan anak yatim, piatu & dhuafa di Kudus, Jawa Tengah.',
  keywords: 'yayasan kudus, yayasan insan muria, donasi anak yatim kudus',
  openGraph: {
    title: 'YIMBP - Yayasan Sosial Terpercaya Kudus',
    description: 'Yayasan resmi membina 39 anak yatim, piatu & dhuafa',
    images: ['/images/hero-yimbp.jpg'],
  },
};
```

**Add JSON-LD schema** (Organization, FAQPage)

**Deliverable**: ✅ Meta tags & schema added

---

### Task 5.3: Lighthouse Audit (1 hour)
**Run Lighthouse** (Chrome DevTools):
```
1. Open DevTools
2. Lighthouse tab
3. Generate report (Mobile & Desktop)
4. Target: All scores > 90
```

**Fix issues found**:
- Performance: Optimize images, lazy load
- Accessibility: Add alt text, ARIA labels
- Best Practices: HTTPS, console errors
- SEO: Meta tags, headings

**Deliverable**: ✅ Lighthouse score > 90

---

### Task 5.4: Mobile Device Testing (1 hour)
**Test on real devices**:
- [ ] iPhone (Safari)
- [ ] Android (Chrome)

**Test checklist**:
- [ ] All sections load correctly
- [ ] Images display properly
- [ ] Mobile menu works
- [ ] WhatsApp buttons open correctly
- [ ] Phone/email links work (tel:, mailto:)
- [ ] Maps embed loads
- [ ] Forms/buttons are touch-friendly (44px+)
- [ ] No horizontal scroll
- [ ] Text readable (16px+ minimum)

**Deliverable**: ✅ Mobile tested & working

---

### Task 5.5: Cross-Browser Testing (30 min)
**Test on browsers**:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

**Check**:
- Layout consistency
- Animations work
- No console errors
- Analytics tracking

**Deliverable**: ✅ Cross-browser compatible

---

### Task 5.6: Accessibility Testing (30 min)
**Keyboard navigation**:
- [ ] Tab through all interactive elements
- [ ] Enter activates buttons/links
- [ ] Escape closes modals/menus
- [ ] Focus indicators visible

**Screen reader test** (basic):
- [ ] Use NVDA or VoiceOver
- [ ] Navigate through page
- [ ] Verify announcements make sense
- [ ] All images have alt text

**Deliverable**: ✅ Accessibility verified

---

### Task 5.7: Performance Optimization (1 hour)
**Check**:
- [ ] Images optimized (WebP, lazy load)
- [ ] Unused CSS removed (Tailwind purge)
- [ ] JavaScript minified (Next.js default)
- [ ] Fonts optimized (system fonts or optimized Google Fonts)
- [ ] No render-blocking resources
- [ ] Page size < 2MB

**Run speed test**:
- PageSpeed Insights
- GTmetrix
- WebPageTest

**Deliverable**: ✅ Page loads < 3 seconds

---

### Task 5.8: Create Sitemap & Robots.txt (15 min)
**Create public/sitemap.xml**:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yimbp.org</loc>
    <lastmod>2025-11-16</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
```

**Create public/robots.txt**:
```
User-agent: *
Allow: /
Sitemap: https://yimbp.org/sitemap.xml
```

**Deliverable**: ✅ Sitemap & robots.txt

---

### Task 5.9: Production Deployment (1-2 hours)
**Deploy to Vercel**:
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Production deployment
vercel --prod
```

**Configure environment variables** in Vercel dashboard:
- NEXT_PUBLIC_GA_ID
- NEXT_PUBLIC_WA_NUMBER_1
- NEXT_PUBLIC_WA_NUMBER_2

**Deploy database** to Railway/Supabase:
- Create PostgreSQL instance
- Run migrations
- Update DATABASE_URL in backend

**Configure custom domain** (if applicable):
- Add domain in Vercel
- Update DNS records
- Verify SSL certificate

**Deliverable**: ✅ Production site live

---

### Task 5.10: Post-Deployment Testing (30 min)
**Test production site**:
- [ ] Visit https://yimbp.org (or production URL)
- [ ] All sections load
- [ ] WhatsApp buttons work
- [ ] Phone/email links work
- [ ] Google Maps loads
- [ ] Analytics tracking (check GA4)
- [ ] HTTPS active (SSL)
- [ ] No console errors
- [ ] Mobile works
- [ ] Desktop works

**Deliverable**: ✅ Production tested & verified

---

### Task 5.11: Handover & Documentation (30 min)
**Create README.md**:
```markdown
# YIMBP Landing Page

## Tech Stack
- Next.js 15
- Tailwind CSS
- shadcn/ui
- PostgreSQL
- Vercel (hosting)

## Local Development
1. Clone repo
2. `npm install`
3. Copy `.env.example` to `.env.local`
4. `docker-compose up -d` (PostgreSQL)
5. Run migrations
6. `npm run dev`

## Deployment
- Push to main branch
- Auto-deploy via Vercel

## Analytics
- Google Analytics 4: [GA4 Dashboard Link]

## Contact
- Admin: [email]
```

**Document credentials** (secure location):
- Database credentials
- Vercel account
- GA4 access
- Domain registrar

**Deliverable**: ✅ Documentation complete

---

### M5 Acceptance Criteria
- [ ] Lighthouse score > 90 (all categories)
- [ ] Mobile tested on real devices (iOS & Android)
- [ ] Cross-browser compatible
- [ ] Accessibility tested (keyboard, screen reader basics)
- [ ] Page loads < 3 seconds
- [ ] All images optimized
- [ ] SEO meta tags present
- [ ] Sitemap & robots.txt created
- [ ] Production deployment successful
- [ ] HTTPS active
- [ ] Analytics working in production
- [ ] No console errors
- [ ] Documentation complete

---

## PROJECT COMPLETION CHECKLIST

### Functional Requirements
- [ ] All 12 sections render correctly
- [ ] WhatsApp buttons link correctly
- [ ] Phone/email links work (tel:, mailto:)
- [ ] Google Maps embedded & interactive
- [ ] Navigation smooth scroll working
- [ ] Mobile menu functional
- [ ] FAQ accordions work
- [ ] All images display
- [ ] Analytics tracking all events

### Performance
- [ ] Lighthouse Performance > 90
- [ ] Page loads < 3s on 4G
- [ ] LCP < 2.5s
- [ ] FID < 100ms
- [ ] CLS < 0.1
- [ ] Images optimized (WebP)
- [ ] Total page size < 2MB

### Responsive Design
- [ ] Mobile (320px-640px) works
- [ ] Tablet (640px-1024px) works
- [ ] Desktop (1024px+) works
- [ ] Tested on iOS device
- [ ] Tested on Android device
- [ ] Touch targets 44px minimum

### Accessibility
- [ ] Lighthouse Accessibility > 90
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Alt text on all images
- [ ] Color contrast WCAG AA
- [ ] Heading hierarchy correct
- [ ] Screen reader tested (basic)

### SEO
- [ ] Lighthouse SEO > 90
- [ ] Meta title & description
- [ ] Open Graph tags
- [ ] JSON-LD schema (Organization, FAQ)
- [ ] Sitemap.xml
- [ ] Robots.txt
- [ ] All images have alt text

### Analytics
- [ ] GA4 tracking page views
- [ ] WhatsApp clicks tracked
- [ ] Scroll depth tracked
- [ ] Events in database
- [ ] Real-time analytics verified

### Security
- [ ] HTTPS active
- [ ] No console errors/warnings
- [ ] No exposed secrets
- [ ] CORS configured
- [ ] Rate limiting (if needed)

### Deployment
- [ ] Production site live
- [ ] Custom domain configured (if applicable)
- [ ] Environment variables set
- [ ] Database accessible
- [ ] Error pages work (404, 500)

### Documentation
- [ ] README.md complete
- [ ] Credentials documented
- [ ] Handover completed

---

## TIMELINE SUMMARY

| Day | Milestone | Tasks | Hours |
|-----|-----------|-------|-------|
| **1** | M1 Part 1 | Project init, frontend/backend setup, Docker | 6-8h |
| **2** | M1 Part 2 | Database migrations, API endpoints | 4-6h |
| **3** | M2 | Tailwind, shadcn/ui, layout components | 6-8h |
| **4** | M3 Day 1 | Hero, About, Legalitas, Sejarah sections | 6-8h |
| **5** | M3 Day 2 | Program, Donasi, Testimoni sections | 6-8h |
| **6** | M3 Day 3 | FAQ, CTA, Kontak sections, assembly | 4-6h |
| **7** | M4 | Analytics, WhatsApp, Maps integration | 4-6h |
| **8** | M5 | Testing, optimization, deployment | 6-8h |

**Total**: 5-7 working days (assuming 6-8 hours/day)

**If team of 2**:
- Developer 1: Frontend (M2, M3)
- Developer 2: Backend + Integration (M1, M4)
- Together: M5 (Testing & Deployment)
- **Total**: 4-5 days with parallel work

---

## RISK MITIGATION

**Risk: Images not ready**
- Use placeholders initially
- Launch with placeholders if needed
- Update images post-launch

**Risk: Analytics not tracking**
- Test thoroughly in M4
- Have backup manual tracking
- Monitor GA4 real-time view

**Risk: Timeline extends**
- Prioritize MVP features
- Phase 2 for nice-to-haves
- Clear scope with stakeholders

---

## POST-LAUNCH TASKS

### Week 1
- [ ] Monitor analytics daily
- [ ] Fix any bugs reported
- [ ] Collect user feedback
- [ ] Verify WhatsApp inquiries increasing

### Month 1
- [ ] Analytics review (visitors, CTR)
- [ ] SEO optimization (Search Console)
- [ ] Content updates (new photos)
- [ ] A/B test CTAs if needed

---

**END OF TASK BREAKDOWN**

**Ready to Start Development!** 🚀

Begin with M1 Task 1.1 and follow the tasks in order.
Each milestone builds on the previous one.

Good luck! 💚
