# YIMBP Landing Page - Technical Specification

**Project**: Yayasan Insan Muria Bakti Pertiwi Landing Page
**Generated**: November 16, 2025
**Complexity**: STANDARD (5-7 days)
**Tech Stack**: React 18+ | Next.js 15+ | Tailwind CSS | shadcn/ui | Node.js | Express | PostgreSQL | Docker

---

## 1. TECH STACK OVERVIEW

### Frontend
```
Framework:       Next.js 15+ (App Router)
UI Library:      React 18+
Styling:         Tailwind CSS 3+
Components:      shadcn/ui
Icons:           lucide-react
Language:        TypeScript
Package Manager: npm
```

### Backend
```
Runtime:         Node.js 20+
Framework:       Express.js
Language:        TypeScript
API Style:       RESTful
```

### Database
```
Database:        PostgreSQL 15+
ORM:             pg (node-postgres) or Prisma
Migrations:      SQL files or Prisma Migrate
```

### DevOps
```
Containerization: Docker + Docker Compose
Deployment:       Vercel (frontend) / Railway or Render (backend)
CI/CD:            GitHub Actions (basic)
SSL:              Let's Encrypt (auto via hosting)
```

### Analytics
```
Primary:         Google Analytics 4
Tracking:        Custom events via gtag.js
Session:         Database + GA4
```

### Development
```
Version Control: Git + GitHub
Code Quality:    ESLint + Prettier
Testing:         Jest + React Testing Library
```

---

## 2. COMPONENT BREAKDOWN

### 2.1 Layout Components

#### **Header** (`components/layout/Header.tsx`)
```typescript
Components Used:
- Custom Logo component
- Navigation links (desktop)
- Sheet (mobile menu from shadcn/ui)
- Button (CTA "Donasi Sekarang")

Props:
- None (static content)

Features:
- Sticky header on scroll
- Mobile hamburger menu
- Active link highlighting
- Smooth scroll to sections
```

#### **Footer** (`components/layout/Footer.tsx`)
```typescript
Components Used:
- Separator (divider line from shadcn/ui)
- Links (navigation)
- Text blocks

Structure:
- 4 columns (Tentang, Quick Links, Program, Kontak)
- Bottom row (copyright, legal links)

Features:
- Responsive grid (1 col mobile, 4 cols desktop)
- External link icons
- Social media icons (if available)
```

---

### 2.2 Section Components

#### **Section 1: Hero** (`components/sections/Hero.tsx`)
```typescript
Components Used:
- Button (2x CTAs from shadcn/ui)
- Badge ("Resmi Kemenkumham" badge from shadcn/ui)
- Image (Next.js Image component)

Structure:
<section className="relative h-screen">
  <Image src="hero-yimbp.jpg" /> {/* Background */}
  <div className="absolute inset-0 bg-gradient-to-r from-green-900/80">
    <Badge>Resmi Kemenkumham</Badge>
    <h1>Bersama Membangun Generasi Berkualitas</h1>
    <p>Yayasan resmi berizin Kemenkumham sejak 2019...</p>
    <Button>💚 Salurkan Donasi via WhatsApp</Button>
    <Button variant="outline">📖 Pelajari Lebih Lanjut</Button>
  </div>
</section>

Features:
- Full viewport height
- Background image with overlay
- Responsive text sizes
- WhatsApp tracking on button click
```

#### **Section 2: Tentang Yayasan** (`components/sections/About.tsx`)
```typescript
Components Used:
- Card (for stats display from shadcn/ui)
- Text blocks

Structure:
<section>
  <h2>Yayasan Terpercaya Sejak 2019</h2>
  <p>{introduction}</p>
  
  {/* Visi & Misi */}
  <div className="grid md:grid-cols-2 gap-8">
    <div>
      <h3>Visi</h3>
      <p>{visi}</p>
    </div>
    <div>
      <h3>Misi</h3>
      <ul>{misi items}</ul>
    </div>
  </div>
  
  {/* Stats */}
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    <Card>
      <h4>2019</h4>
      <p>Tahun Didirikan</p>
    </Card>
    {/* ...3 more stat cards */}
  </div>
</section>

Features:
- Grid layout (responsive)
- Stat cards with icons
- Clean typography
```

#### **Section 3: Legalitas** (`components/sections/Legality.tsx`)
```typescript
Components Used:
- Card (credential cards from shadcn/ui)
- Badge (checkmarks from shadcn/ui)
- CheckCircle2 icon (from lucide-react)

Structure:
<section>
  <h2>Yayasan Resmi & Terpercaya</h2>
  <p>{intro}</p>
  
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
    <Card>
      <CheckCircle2 className="text-green-600" />
      <h4>Akta Notaris</h4>
      <p>No. 09, 30 Oktober 2019</p>
    </Card>
    {/* ...4 more credential cards */}
  </div>
</section>

Features:
- Credential display with icons
- Trust badges
- Responsive grid
```

#### **Section 4: Program** (`components/sections/Programs.tsx`)
```typescript
Components Used:
- Card (program cards from shadcn/ui)
- Image (Next.js Image)
- Badge (optional tags)

Structure:
<section>
  <h2>Program yang Berdampak Nyata</h2>
  
  {/* Main Programs */}
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
    {programs.map(program => (
      <Card key={program.id}>
        <Image src={program.image} />
        <h3>{program.title}</h3>
        <p>{program.description}</p>
        <Badge>{program.impact}</Badge>
      </Card>
    ))}
  </div>
  
  {/* Gallery */}
  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
    {galleryImages.map(img => (
      <Image key={img.id} src={img.url} />
    ))}
  </div>
</section>

Features:
- Responsive grid (1 col mobile, 2 tablet, 3 desktop)
- Image lazy loading
- Hover effects on cards
- Gallery lightbox (optional)

Data Structure:
const programs = [
  {
    id: 1,
    title: "Program Pendidikan",
    description: "...",
    image: "program-pendidikan.jpg",
    impact: "39 anak mendapat akses pendidikan"
  },
  // ...4 more programs
];
```

#### **Section 5: Cara Donasi** (`components/sections/Donation.tsx`)
```typescript
Components Used:
- Card (method cards from shadcn/ui)
- Button (WhatsApp CTAs from shadcn/ui)
- Input (for copy rekening - from shadcn/ui)
- Toast (copy confirmation - from shadcn/ui)

Structure:
<section>
  <h2>Salurkan Kebaikan Anda</h2>
  
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
    {/* WhatsApp */}
    <Card>
      <PhoneIcon />
      <h3>WhatsApp (Tercepat)</h3>
      <p>0813-2858-8004</p>
      <p>0852-2810-9222</p>
      <Button onClick={handleWhatsAppClick}>
        Chat via WhatsApp
      </Button>
    </Card>
    
    {/* Bank Transfer */}
    <Card>
      <Building2Icon />
      <h3>Transfer Bank</h3>
      <p>BRI - YIMBP</p>
      <Input value={rekening} readOnly />
      <Button onClick={copyRekening}>Salin Nomor</Button>
    </Card>
    
    {/* ...3 more methods */}
  </div>
</section>

Features:
- Copy to clipboard functionality
- WhatsApp link generation
- Toast notification on copy
- Event tracking on all buttons
```

#### **Section 6: FAQ** (`components/sections/FAQ.tsx`)
```typescript
Components Used:
- Accordion (from shadcn/ui)

Structure:
<section>
  <h2>Pertanyaan yang Sering Diajukan</h2>
  
  <Accordion type="single" collapsible>
    {faqs.map((faq, index) => (
      <AccordionItem key={index} value={`item-${index}`}>
        <AccordionTrigger>{faq.question}</AccordionTrigger>
        <AccordionContent>{faq.answer}</AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
</section>

Features:
- Collapsible Q&A
- Single open at a time
- Smooth animations
- SEO-friendly (FAQ schema)

Data:
const faqs = [
  {
    question: "Apakah YIMBP benar-benar resmi?",
    answer: "Ya, YIMBP terdaftar resmi..."
  },
  // ...7 more FAQs
];
```

#### **Section 7: Kontak** (`components/sections/Contact.tsx`)
```typescript
Components Used:
- Card (contact info cards from shadcn/ui)
- Button (call-to-action buttons)
- Map embed (Google Maps iframe)

Structure:
<section>
  <h2>Hubungi Kami</h2>
  
  <div className="grid md:grid-cols-2 gap-8">
    {/* Contact Cards */}
    <div className="space-y-4">
      <Card>
        <PhoneIcon />
        <h4>WhatsApp</h4>
        <a href="https://wa.me/6281328588004">0813-2858-8004</a>
      </Card>
      {/* ...more contact methods */}
    </div>
    
    {/* Map */}
    <div>
      <iframe 
        src="https://www.google.com/maps/embed?pb=..."
        className="w-full h-96 rounded-lg"
      />
    </div>
  </div>
</section>

Features:
- Click-to-call links (tel:)
- Click-to-email (mailto:)
- Interactive map
- Copy address button
```

---

### 2.3 Common Components

#### **CTAButton** (`components/common/CTAButton.tsx`)
```typescript
import { Button } from "@/components/ui/button";

interface CTAButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "default" | "outline";
  icon?: React.ReactNode;
  trackingLabel?: string;
}

export const CTAButton: React.FC<CTAButtonProps> = ({
  children,
  href,
  onClick,
  variant = "default",
  icon,
  trackingLabel
}) => {
  const handleClick = () => {
    if (trackingLabel) {
      trackEvent('button_click', trackingLabel);
    }
    onClick?.();
  };
  
  if (href) {
    return (
      <Button asChild variant={variant} onClick={handleClick}>
        <a href={href}>
          {icon} {children}
        </a>
      </Button>
    );
  }
  
  return (
    <Button variant={variant} onClick={handleClick}>
      {icon} {children}
    </Button>
  );
};
```

#### **SectionContainer** (`components/common/SectionContainer.tsx`)
```typescript
interface SectionContainerProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: "white" | "gray" | "green";
}

export const SectionContainer: React.FC<SectionContainerProps> = ({
  children,
  id,
  className = "",
  background = "white"
}) => {
  const bgClass = {
    white: "bg-white",
    gray: "bg-gray-50",
    green: "bg-green-50"
  }[background];
  
  return (
    <section 
      id={id}
      className={`py-16 md:py-24 ${bgClass} ${className}`}
    >
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        {children}
      </div>
    </section>
  );
};
```

---

## 3. DATABASE IMPLEMENTATION

### 3.1 Connection Setup

**Using `pg` (node-postgres)**:

```typescript
// lib/db.ts
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

export const query = (text: string, params?: any[]) => {
  return pool.query(text, params);
};

export default pool;
```

**Environment Variable**:
```
DATABASE_URL=postgresql://user:password@localhost:5432/yimbp_db
```

### 3.2 Migration Files

**001_initial_schema.sql**:
```sql
-- Site Settings
CREATE TABLE site_settings (
  id SERIAL PRIMARY KEY,
  site_name VARCHAR(255) DEFAULT 'Yayasan Insan Muria Bakti Pertiwi',
  whatsapp_1 VARCHAR(20) DEFAULT '081328588004',
  whatsapp_2 VARCHAR(20) DEFAULT '085228109222',
  phone VARCHAR(20) DEFAULT '02912918473',
  email VARCHAR(255) DEFAULT 'insanmuria@gmail.com',
  address TEXT,
  bank_account_number VARCHAR(50),
  primary_color VARCHAR(7) DEFAULT '#2D6A4F',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Analytics Events
CREATE TABLE page_events (
  id SERIAL PRIMARY KEY,
  event_type VARCHAR(100), -- 'page_view', 'button_click', 'scroll'
  event_name VARCHAR(255), -- 'whatsapp_click_hero', etc.
  user_id VARCHAR(100),
  session_id VARCHAR(100),
  page_url VARCHAR(500),
  referrer VARCHAR(500),
  device_type VARCHAR(50),
  browser VARCHAR(100),
  os VARCHAR(100),
  data JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Sessions
CREATE TABLE user_sessions (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(100) UNIQUE NOT NULL,
  user_id VARCHAR(100),
  device_type VARCHAR(50),
  browser VARCHAR(100),
  os VARCHAR(100),
  ip_address VARCHAR(45),
  whatsapp_clicked BOOLEAN DEFAULT false,
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ended_at TIMESTAMP
);

-- Programs
CREATE TABLE programs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  image_url VARCHAR(500),
  is_featured BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Gallery
CREATE TABLE gallery_images (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  image_url VARCHAR(500),
  category VARCHAR(100),
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Testimonials
CREATE TABLE testimonials (
  id SERIAL PRIMARY KEY,
  author_name VARCHAR(255),
  author_title VARCHAR(255),
  testimonial_text TEXT,
  is_featured BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_page_events_session ON page_events(session_id);
CREATE INDEX idx_page_events_type ON page_events(event_type);
CREATE INDEX idx_page_events_created ON page_events(created_at DESC);
CREATE INDEX idx_sessions_id ON user_sessions(session_id);
CREATE INDEX idx_programs_category ON programs(category);
CREATE INDEX idx_programs_featured ON programs(is_featured);
```

**002_seed_data.sql**:
```sql
-- Insert site settings
INSERT INTO site_settings (
  site_name,
  whatsapp_1,
  whatsapp_2,
  phone,
  email,
  address,
  bank_account_number
) VALUES (
  'Yayasan Insan Muria Bakti Pertiwi',
  '081328588004',
  '085228109222',
  '02912918473',
  'insanmuria@gmail.com',
  'Jl. Raya Besito, Grogol RT 02 RW 04 No. 483, Bakalankrapyak, Kec. Kaliwungu, Kab. Kudus, Jawa Tengah, 59332',
  '1234567890123456' -- EDIT THIS
);

-- Insert programs
INSERT INTO programs (title, description, category, image_url, display_order) VALUES
('Program Pendidikan', 'Bantuan biaya sekolah, buku, dan perlengkapan belajar untuk anak-anak kurang mampu', 'pendidikan', '/images/program-pendidikan.jpg', 1),
('Program Sosial', 'Kegiatan pembinaan karakter, mentoring, dan pengembangan soft skills', 'sosial', '/images/program-sosial.jpg', 2),
('Program Kemanusiaan', 'Bantuan sembako, kesehatan, dan kebutuhan dasar untuk keluarga dhuafa', 'kemanusiaan', '/images/program-kemanusiaan.jpg', 3),
('Kegiatan Ramadan', 'Buka puasa bersama, santunan yatim, dan bagi-bagi paket sembako', 'ramadan', '/images/program-ramadan.jpg', 4),
('Kegiatan Sosial Lainnya', 'Bakti sosial, donor darah, dan kegiatan peduli lingkungan', 'lainnya', '/images/program-lainnya.jpg', 5);

-- Insert testimonials
INSERT INTO testimonials (author_name, author_title, testimonial_text, display_order) VALUES
('Dinas Sosial Kabupaten Kudus', 'Instansi Pemerintah', 'YIMBP adalah mitra terpercaya dalam program pemberdayaan masyarakat', 1),
('Bapak Susanto', 'Petinggi Desa Bakalankrapyak', 'Kehadiran YIMBP sangat membantu anak-anak kurang mampu di desa kami', 2),
('Tokoh Masyarakat', 'Ulama Setempat', 'Program pendidikan YIMBP memberikan harapan baru bagi generasi muda', 3);
```

### 3.3 Database Queries (Examples)

**Get Programs**:
```typescript
// lib/queries/programs.ts
import { query } from '@/lib/db';

export async function getPrograms(category?: string) {
  let sql = 'SELECT * FROM programs WHERE 1=1';
  const params: any[] = [];
  
  if (category) {
    sql += ' AND category = $1';
    params.push(category);
  }
  
  sql += ' ORDER BY display_order ASC';
  
  const result = await query(sql, params);
  return result.rows;
}
```

**Track Event**:
```typescript
// lib/queries/analytics.ts
export async function trackEvent(event: {
  eventType: string;
  eventName: string;
  sessionId: string;
  userId?: string;
  pageUrl?: string;
  data?: any;
}) {
  const sql = `
    INSERT INTO page_events 
    (event_type, event_name, session_id, user_id, page_url, data)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING id
  `;
  
  const result = await query(sql, [
    event.eventType,
    event.eventName,
    event.sessionId,
    event.userId || null,
    event.pageUrl || null,
    JSON.stringify(event.data || {})
  ]);
  
  return result.rows[0];
}
```

---

## 4. API ENDPOINTS

### 4.1 Health Check

**GET `/api/health`**

```typescript
// app/api/health/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
}
```

### 4.2 Analytics Event

**POST `/api/analytics/event`**

```typescript
// app/api/analytics/event/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { trackEvent } from '@/lib/queries/analytics';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validation
    if (!body.eventType || !body.eventName || !body.sessionId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Track event
    const event = await trackEvent({
      eventType: body.eventType,
      eventName: body.eventName,
      sessionId: body.sessionId,
      userId: body.userId,
      pageUrl: body.pageUrl,
      data: body.data
    });
    
    return NextResponse.json({
      success: true,
      eventId: event.id
    });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

### 4.3 Get Programs

**GET `/api/programs`**

```typescript
// app/api/programs/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getPrograms } from '@/lib/queries/programs';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category');
    
    const programs = await getPrograms(category || undefined);
    
    return NextResponse.json({
      success: true,
      programs
    });
  } catch (error) {
    console.error('Programs error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

### 4.4 Get Settings

**GET `/api/settings`**

```typescript
// app/api/settings/route.ts
import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const result = await query('SELECT * FROM site_settings LIMIT 1');
    const settings = result.rows[0];
    
    return NextResponse.json({
      success: true,
      settings
    });
  } catch (error) {
    console.error('Settings error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

---

## 5. ANALYTICS IMPLEMENTATION

### 5.1 Google Analytics 4 Setup

**Install gtag**:

```typescript
// app/layout.tsx
import Script from 'next/script';

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

### 5.2 Event Tracking

**Tracking Helper** (`lib/analytics.ts`):

```typescript
export const trackEvent = (
  eventName: string,
  eventParams?: Record<string, any>
) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, eventParams);
  }
  
  // Also track in database
  const sessionId = getSessionId();
  
  fetch('/api/analytics/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventType: 'custom',
      eventName,
      sessionId,
      pageUrl: window.location.href,
      data: eventParams
    })
  }).catch(err => console.error('Analytics DB error:', err));
};

export const trackWhatsAppClick = (source: string) => {
  trackEvent('whatsapp_click', {
    event_category: 'conversion',
    event_label: source, // 'hero', 'donasi', 'cta'
    value: 1
  });
};

export const trackSectionView = (sectionName: string) => {
  trackEvent('section_view', {
    event_category: 'engagement',
    event_label: sectionName
  });
};

// Session ID management
export const getSessionId = (): string => {
  if (typeof window === 'undefined') return '';
  
  let sessionId = localStorage.getItem('session_id');
  if (!sessionId) {
    sessionId = `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('session_id', sessionId);
  }
  return sessionId;
};
```

**Usage in Component**:

```typescript
import { trackWhatsAppClick } from '@/lib/analytics';

const HeroSection = () => {
  const handleWhatsAppClick = () => {
    trackWhatsAppClick('hero');
    window.open('https://wa.me/6281328588004?text=...', '_blank');
  };
  
  return (
    <Button onClick={handleWhatsAppClick}>
      💚 Salurkan Donasi via WhatsApp
    </Button>
  );
};
```

### 5.3 Scroll Tracking

```typescript
// hooks/useScrollTracking.ts
import { useEffect, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

export const useScrollTracking = () => {
  const [tracked, setTracked] = useState({
    '25': false,
    '50': false,
    '75': false,
    '100': false
  });
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const percentage = Math.round((scrolled / scrollHeight) * 100);
      
      if (percentage >= 25 && !tracked['25']) {
        trackEvent('scroll_depth', { depth: 25 });
        setTracked(prev => ({ ...prev, '25': true }));
      }
      // ...similar for 50, 75, 100
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tracked]);
};
```

---

## 6. DOCKER CONFIGURATION

### 6.1 docker-compose.yml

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

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: yimbp_frontend
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:3001/api
      - NEXT_PUBLIC_GA_ID=${GA_ID}
    ports:
      - "3000:3000"
    depends_on:
      - postgres
    volumes:
      - ./frontend:/app
      - /app/node_modules
    networks:
      - yimbp_network

volumes:
  postgres_data:

networks:
  yimbp_network:
    driver: bridge
```

### 6.2 Frontend Dockerfile

```dockerfile
# frontend/Dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:20-alpine AS runner

WORKDIR /app

COPY --from=builder /app/package*.json ./
RUN npm ci --only=production

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

EXPOSE 3000

CMD ["npm", "start"]
```

---

## 7. ENVIRONMENT VARIABLES

### 7.1 Frontend (.env.local)

```bash
# API
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Site Info
NEXT_PUBLIC_SITE_NAME=Yayasan Insan Muria Bakti Pertiwi
NEXT_PUBLIC_SITE_URL=https://yimbp.org

# WhatsApp
NEXT_PUBLIC_WA_NUMBER_1=6281328588004
NEXT_PUBLIC_WA_NUMBER_2=6285228109222
```

### 7.2 Backend (.env)

```bash
# Database
DATABASE_URL=postgresql://yimbp_user:yimbp_password@localhost:5432/yimbp_db

# Node
NODE_ENV=development
PORT=3001

# CORS
ALLOWED_ORIGINS=http://localhost:3000,https://yimbp.org
```

---

## 8. DEPLOYMENT STRATEGY

### 8.1 Frontend (Vercel)

**Steps**:
1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Configure environment variables in Vercel
4. Deploy

**Vercel Config** (`vercel.json`):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "regions": ["sin1"]
}
```

### 8.2 Database (Railway / Supabase)

**Railway**:
- Create PostgreSQL database
- Copy connection string
- Run migrations manually or via script

**Alternative: Supabase**:
- Free PostgreSQL hosting
- Built-in backups
- Dashboard for database management

### 8.3 SSL Certificate

- Vercel: Automatic HTTPS
- Custom domain: Configure DNS (A/CNAME records)
- Let's Encrypt: Auto-renewal

---

## 9. PERFORMANCE OPTIMIZATION

### 9.1 Image Optimization

```typescript
// Use Next.js Image component
import Image from 'next/image';

<Image
  src="/images/hero-yimbp.jpg"
  alt="YIMBP Hero"
  width={1920}
  height={1080}
  quality={85}
  priority // For above-fold images
  placeholder="blur"
  blurDataURL="data:image/..." // Optional
/>
```

**Optimization checklist**:
- ✅ Convert to WebP
- ✅ Use responsive sizes (srcset)
- ✅ Lazy load below-fold images
- ✅ Compress to < 150KB per image

### 9.2 Code Splitting

```typescript
// Dynamic imports for heavy components
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <div>Loading...</div>,
  ssr: false
});
```

### 9.3 Font Loading

```typescript
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
});

export default function RootLayout({ children }) {
  return (
    <html className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

---

## 10. TESTING STRATEGY

### 10.1 Component Tests

```typescript
// __tests__/components/Hero.test.tsx
import { render, screen } from '@testing-library/react';
import Hero from '@/components/sections/Hero';

describe('Hero Component', () => {
  it('renders headline correctly', () => {
    render(<Hero />);
    expect(screen.getByText(/Bersama Membangun Generasi/i)).toBeInTheDocument();
  });
  
  it('has WhatsApp CTA button', () => {
    render(<Hero />);
    const button = screen.getByRole('button', { name: /Salurkan Donasi/i });
    expect(button).toBeInTheDocument();
  });
});
```

### 10.2 API Tests

```typescript
// __tests__/api/health.test.ts
import { GET } from '@/app/api/health/route';

describe('Health API', () => {
  it('returns OK status', async () => {
    const response = await GET();
    const data = await response.json();
    
    expect(data.status).toBe('ok');
    expect(data).toHaveProperty('timestamp');
  });
});
```

---

## 11. SECURITY IMPLEMENTATION

### 11.1 CSP Headers

```typescript
// next.config.js
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: `
      default-src 'self';
      script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com;
      style-src 'self' 'unsafe-inline';
      img-src 'self' data: https:;
      font-src 'self';
      connect-src 'self' https://www.google-analytics.com;
      frame-src https://www.google.com https://maps.google.com;
    `.replace(/\s{2,}/g, ' ').trim()
  }
];

module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};
```

### 11.2 Rate Limiting

```typescript
// lib/rateLimit.ts
import { RateLimiter } from 'limiter';

const limiter = new RateLimiter({
  tokensPerInterval: 100,
  interval: 'minute'
});

export async function checkRateLimit() {
  const allowed = await limiter.removeTokens(1);
  return allowed >= 0;
}

// Usage in API route
export async function POST(request: NextRequest) {
  const allowed = await checkRateLimit();
  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429 }
    );
  }
  // ... handle request
}
```

---

## 12. READY FOR DEVELOPMENT

This technical specification provides:
✅ Complete component breakdown
✅ Database schema & queries
✅ API endpoint specifications
✅ Analytics implementation
✅ Docker configuration
✅ Deployment strategy
✅ Performance optimization
✅ Security considerations
✅ Testing approach

**Next Steps**:
1. Review & approve this spec
2. Set up development environment
3. Follow Milestone 1 tasks (from PRD)
4. Start coding!

---

**Generated**: November 16, 2025
**Status**: Ready for Development
**Estimated Timeline**: 5-7 days
