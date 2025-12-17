# 🏗️ System Architecture - ระบบ KPI โรงพยาบาล

## ภาพรวมระบบ

ระบบจัดการ KPI โรงพยาบาลเป็นเว็บแอปพลิเคชันแบบ Full-stack ที่พัฒนาด้วย Next.js 16 โดยใช้ App Router และ Server Components เพื่อประสิทธิภาพสูงสุด

---

## 🏛️ Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client (Browser)                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │   Pages     │  │ Components  │  │    State Management     │  │
│  │  (React)    │  │  (DaisyUI)  │  │   (React State/Hooks)   │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/HTTPS
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         Nginx (Reverse Proxy)                    │
│  • Load Balancing        • SSL Termination                       │
│  • Gzip Compression      • Static File Caching                   │
│  • Security Headers      • Rate Limiting                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Next.js 16 Application                      │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    App Router (app/)                       │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐    │  │
│  │  │   Pages     │  │   Layouts   │  │  Server Actions │    │  │
│  │  │ (RSC/Client)│  │   (RSC)     │  │                 │    │  │
│  │  └─────────────┘  └─────────────┘  └─────────────────┘    │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                   API Routes (app/api/)                    │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐    │  │
│  │  │     GET     │  │    POST     │  │   PUT/DELETE    │    │  │
│  │  │  (Fetch)    │  │  (Create)   │  │ (Update/Delete) │    │  │
│  │  └─────────────┘  └─────────────┘  └─────────────────┘    │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Prisma ORM
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SQLite Database                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │  Hospital   │  │ Department  │  │      KpiDashboard       │  │
│  │  KpiCategory│  │     Kpi     │  │   KpiTarget/KpiResult   │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📂 Directory Structure

```
kpi/
├── app/                          # Next.js App Router
│   ├── api/                      # REST API endpoints
│   │   └── kpiDashboard/
│   │       ├── route.ts          # GET all, POST create
│   │       ├── [id]/route.ts     # GET, PUT, DELETE by ID
│   │       └── charts/route.ts   # Chart data endpoint
│   ├── about/
│   │   └── page.tsx              # About page
│   ├── addKpiDashboard/
│   │   └── page.tsx              # Add Dashboard form
│   ├── kpiDashboard/
│   │   └── page.tsx              # Dashboard list + charts
│   ├── globals.css               # Global styles + themes
│   ├── layout.tsx                # Root layout + Header
│   └── page.tsx                  # Home page
│
├── components/                   # Reusable components
│   ├── charts/
│   │   ├── index.ts              # Chart exports
│   │   ├── KpiBarChart.tsx       # Bar chart component
│   │   ├── KpiLineChart.tsx      # Line chart component
│   │   └── KpiPieChart.tsx       # Pie chart component
│   └── Header.tsx                # Navigation header
│
├── lib/                          # Utilities
│   └── prisma.ts                 # Prisma client singleton
│
├── prisma/                       # Database schema
│   ├── schema.prisma             # Prisma schema
│   ├── seed.ts                   # Database seeder
│   └── migrations/               # Migration files
│
├── generated/prisma/             # Generated Prisma client
│
├── docs/                         # Documentation
│   ├── architecture.md           # This file
│   └── database-structure.md     # DB schema docs
│
├── nginx/
│   └── nginx.conf                # Nginx configuration
│
├── docker-compose.yml            # Docker orchestration
├── Dockerfile                    # Multi-stage Docker build
└── .dockerignore                 # Docker ignore rules
```

---

## 🔧 Technology Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.0.10 | React framework with App Router |
| React | 19.2.1 | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.1.18 | Utility-first CSS |
| DaisyUI | 5.5.14 | UI component library |
| Recharts | 3.6.0 | Chart visualization |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js API Routes | 16.x | REST API endpoints |
| Prisma | 7.1.0 | ORM for database access |
| better-sqlite3 | 12.5.0 | SQLite driver |

### Infrastructure

| Technology | Purpose |
|------------|---------|
| Docker | Containerization |
| Nginx | Reverse proxy, load balancing |
| SQLite | Embedded database |

---

## 🔄 Data Flow

### 1. Page Request Flow

```
Browser → Nginx → Next.js Server → React Server Component → HTML Response
```

### 2. API Request Flow

```
Client Component → fetch() → API Route → Prisma → SQLite → JSON Response
```

### 3. Dashboard Data Flow

```
┌────────────────┐     ┌───────────────┐     ┌──────────────┐
│  kpiDashboard  │────▶│ /api/kpiDash- │────▶│    Prisma    │
│    page.tsx    │     │ board/charts  │     │   Query DB   │
└────────────────┘     └───────────────┘     └──────────────┘
        │                      │                     │
        │                      ▼                     │
        │              ┌───────────────┐             │
        │              │  JSON Data    │◀────────────┘
        │              │ (chart stats) │
        │              └───────────────┘
        │                      │
        ▼                      ▼
┌────────────────────────────────────────┐
│           Chart Components             │
│  ┌──────────┐ ┌──────────┐ ┌────────┐ │
│  │ LineChart│ │ BarChart │ │PieChart│ │
│  └──────────┘ └──────────┘ └────────┘ │
└────────────────────────────────────────┘
```

---

## 🎨 Component Architecture

### Layout Hierarchy

```
RootLayout (app/layout.tsx)
├── Header (components/Header.tsx)
│   ├── Logo & Title
│   ├── Navigation Menu
│   ├── Theme Toggle (Dark/Light)
│   └── User Dropdown
│
└── Page Content
    ├── Home (/)
    ├── KPI Dashboard (/kpiDashboard)
    │   ├── Dashboard Table
    │   └── Charts Section
    │       ├── KpiLineChart
    │       ├── KpiBarChart
    │       └── KpiPieChart
    ├── Add Dashboard (/addKpiDashboard)
    │   └── Form with validation
    └── About (/about)
        └── Hospital Info
```

### Chart Components

```typescript
// components/charts/index.ts
export { KpiLineChart } from './KpiLineChart'
export { KpiBarChart } from './KpiBarChart'
export { KpiPieChart } from './KpiPieChart'
```

**Props Interface:**
```typescript
interface ChartProps {
  data: MonthlyData[]        // For Line/Bar charts
  statusDistribution: StatusData[]  // For Pie chart
}
```

---

## 🔐 Security Considerations

### Application Security

- **Input Validation** - ตรวจสอบ input ทั้งหมดก่อนบันทึก
- **SQL Injection Prevention** - ใช้ Prisma parameterized queries
- **XSS Prevention** - React auto-escapes content

### Infrastructure Security

- **Security Headers** - Nginx เพิ่ม X-Frame-Options, X-Content-Type-Options
- **Non-root Container** - Docker container ทำงานด้วย user ที่ไม่มีสิทธิ์ root
- **Environment Variables** - เก็บ secrets ใน .env (ไม่ commit)

---

## 🚀 Deployment Architecture

### Docker Deployment

```yaml
services:
  nextjs:
    build: .
    environment:
      - NODE_ENV=production
    volumes:
      - sqlite_data:/app/prisma
    healthcheck:
      test: ["CMD", "wget", "-q", "--spider", "http://localhost:3000"]

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    depends_on:
      nextjs:
        condition: service_healthy
```

### Network Topology

```
┌─────────────────────────────────────────────┐
│              Docker Network                  │
│  ┌─────────────┐       ┌─────────────────┐  │
│  │    Nginx    │──────▶│     Next.js     │  │
│  │   (Port 80) │       │   (Port 3000)   │  │
│  └─────────────┘       └─────────────────┘  │
│         │                      │            │
│         │                      ▼            │
│         │              ┌─────────────────┐  │
│         │              │  SQLite Volume  │  │
│         │              │  (Persistent)   │  │
│         │              └─────────────────┘  │
└─────────│───────────────────────────────────┘
          │
          ▼
    External Traffic
     (Port 80/443)
```

---

## 📊 Performance Optimizations

### Frontend

- **React Server Components** - ลด JavaScript bundle size
- **Static Generation** - Pre-render pages ที่ไม่เปลี่ยนบ่อย
- **Image Optimization** - Next.js Image component
- **Code Splitting** - Automatic code splitting

### Backend

- **Prisma Query Optimization** - Select only needed fields
- **Connection Pooling** - SQLite connection reuse
- **Caching Headers** - Static assets cached 1 year

### Infrastructure

- **Gzip Compression** - Nginx compresses responses
- **Static File Caching** - /_next/static cached indefinitely
- **Health Checks** - Auto-restart unhealthy containers

---

## 🔮 Future Improvements

1. **Authentication** - เพิ่มระบบ Login/Register
2. **Authorization** - Role-based access control
3. **Real-time Updates** - WebSocket for live data
4. **Export** - PDF/Excel report generation
5. **Notifications** - Alert when KPI targets not met
6. **API Rate Limiting** - ป้องกัน abuse
7. **Logging & Monitoring** - ELK stack integration
8. **Testing** - Unit, Integration, E2E tests

---

## 📚 Related Documentation

- [Database Structure](database-structure.md) - รายละเอียดโครงสร้างฐานข้อมูล
- [Next.js Docs](https://nextjs.org/docs) - Next.js documentation
- [Prisma Docs](https://www.prisma.io/docs) - Prisma documentation
- [DaisyUI](https://daisyui.com) - Component documentation
