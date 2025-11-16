# YIMBP Landing Page

Yayasan Insan Muria Bakti Pertiwi - Landing Page Resmi

## Tech Stack
- **Frontend**: Next.js 15, React 18, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL
- **Deployment**: Vercel (Frontend), Railway/Render (Backend)

## Project Structure
```
.
├── frontend/       # Next.js application
├── backend/        # Express API server
├── migrations/     # Database migrations
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- Git

### Installation

1. Clone repository
```bash
git clone <repo-url>
cd insanmuria
```

2. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

3. Setup Backend
```bash
cd backend
npm install
npm run dev
```

4. Setup Database
```bash
docker-compose up -d
```

## Development

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Database: postgresql://localhost:5432/yimbp_db

## License

© 2025 Yayasan Insan Muria Bakti Pertiwi
