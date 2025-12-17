# 🏥 ระบบจัดการ KPI โรงพยาบาล

ระบบจัดการและติดตามตัวชี้วัดประสิทธิภาพ (KPI) สำหรับโรงพยาบาล พัฒนาด้วย Next.js 16, Prisma และ SQLite

## ✨ Features

- 📊 **Dashboard** - แสดงผล KPI ด้วยกราฟ (Line, Bar, Pie Charts)
- 📝 **CRUD Operations** - เพิ่ม/แก้ไข/ลบ Dashboard
- 🌓 **Dark/Light Mode** - รองรับธีมสว่างและมืด
- 📱 **Responsive Design** - ใช้งานได้ทุกขนาดหน้าจอ
- 🐳 **Docker Ready** - พร้อม deploy ด้วย Docker + Nginx

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4, DaisyUI 5 |
| Charts | Recharts |
| Database | SQLite (better-sqlite3) |
| ORM | Prisma 7 |
| Deployment | Docker, Nginx |

## 📁 Project Structure

```
kpi/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   └── kpiDashboard/  # Dashboard API endpoints
│   ├── about/             # About page
│   ├── addKpiDashboard/   # Add Dashboard page
│   ├── kpiDashboard/      # Dashboard list page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React Components
│   ├── charts/           # Chart components (Line, Bar, Pie)
│   └── Header.tsx        # Header with navigation
├── docs/                  # Documentation
│   ├── architecture.md   # System architecture
│   └── database-structure.md  # Database schema
├── generated/prisma/      # Generated Prisma Client
├── lib/                   # Utility libraries
│   └── prisma.ts         # Prisma client instance
├── nginx/                 # Nginx configuration
├── prisma/               # Prisma schema & migrations
├── docker-compose.yml    # Docker Compose config
├── Dockerfile            # Docker build config
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 22+
- npm หรือ yarn

### Installation

```bash
# Clone repository
git clone <repository-url>
cd kpi

# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Seed database (optional)
npm run seed

# Start development server
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000) ใน browser

### Production Build

```bash
# Build application
npm run build

# Start production server
npm run start
```

## 🐳 Docker Deployment

```bash
# Build และเริ่ม containers
docker-compose up -d --build

# ดู logs
docker-compose logs -f

# หยุด containers
docker-compose down
```

**Access:**
- Website: http://localhost (ผ่าน Nginx port 80)
- Health check: http://localhost/health

## 📖 Documentation

- [Architecture](docs/architecture.md) - โครงสร้างระบบและการออกแบบ
- [Database Structure](docs/database-structure.md) - โครงสร้างฐานข้อมูล

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/kpiDashboard` | ดึงรายการ Dashboard ทั้งหมด |
| POST | `/api/kpiDashboard` | สร้าง Dashboard ใหม่ |
| GET | `/api/kpiDashboard/[id]` | ดึงข้อมูล Dashboard ตาม ID |
| PUT | `/api/kpiDashboard/[id]` | แก้ไข Dashboard |
| DELETE | `/api/kpiDashboard/[id]` | ลบ Dashboard |
| GET | `/api/kpiDashboard/charts` | ดึงข้อมูลสำหรับแสดงกราฟ |

## 📄 License

MIT License

