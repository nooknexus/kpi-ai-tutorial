import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma";
import "dotenv/config";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || "file:./prisma/dev.db",
});
const prisma = new PrismaClient({ adapter } as any);

async function main() {
  console.log("🌱 Starting seed...");

  // Clear existing data
  await prisma.kpiDashboard.deleteMany();
  console.log("✓ Cleared existing KpiDashboard data");

  // Create KpiDashboard samples
  const dashboards = [
    {
      name: "ภาพรวมผลการดำเนินงาน",
      description: "Dashboard แสดงภาพรวม KPI ทั้งหมดของโรงพยาบาล",
      config: JSON.stringify({
        layout: "grid",
        columns: 3,
        widgets: ["summary", "chart", "table"],
      }),
      isDefault: true,
      isActive: true,
    },
    {
      name: "ด้านคุณภาพการรักษา",
      description: "Dashboard สำหรับติดตาม KPI ด้านคุณภาพการรักษาพยาบาล",
      config: JSON.stringify({
        layout: "grid",
        columns: 2,
        filters: ["department", "period"],
      }),
      isDefault: false,
      isActive: true,
    },
    {
      name: "ด้านความปลอดภัยผู้ป่วย",
      description: "Dashboard สำหรับติดตามตัวชี้วัดความปลอดภัยผู้ป่วย",
      config: JSON.stringify({
        layout: "list",
        showAlerts: true,
      }),
      isDefault: false,
      isActive: true,
    },
    {
      name: "ด้านการเงิน",
      description: "Dashboard แสดงผลการดำเนินงานด้านการเงิน",
      config: JSON.stringify({
        layout: "grid",
        columns: 2,
        chartTypes: ["bar", "line", "pie"],
      }),
      isDefault: false,
      isActive: true,
    },
    {
      name: "ด้านทรัพยากรบุคคล",
      description: "Dashboard สำหรับติดตาม KPI ด้าน HR",
      config: JSON.stringify({
        layout: "grid",
        columns: 3,
      }),
      isDefault: false,
      isActive: true,
    },
    {
      name: "ความพึงพอใจผู้รับบริการ",
      description: "Dashboard แสดงผลสำรวจความพึงพอใจ",
      config: JSON.stringify({
        layout: "dashboard",
        widgets: ["nps", "satisfaction", "complaints"],
      }),
      isDefault: false,
      isActive: true,
    },
    {
      name: "OPD Performance",
      description: "Dashboard สำหรับติดตามผลการดำเนินงานแผนกผู้ป่วยนอก",
      config: JSON.stringify({
        layout: "grid",
        department: "OPD",
        metrics: ["waiting_time", "patient_count", "satisfaction"],
      }),
      isDefault: false,
      isActive: true,
    },
    {
      name: "IPD Performance",
      description: "Dashboard สำหรับติดตามผลการดำเนินงานแผนกผู้ป่วยใน",
      config: JSON.stringify({
        layout: "grid",
        department: "IPD",
        metrics: ["bed_occupancy", "los", "readmission"],
      }),
      isDefault: false,
      isActive: true,
    },
    {
      name: "Emergency Dashboard",
      description: "Dashboard สำหรับห้องฉุกเฉิน",
      config: JSON.stringify({
        layout: "realtime",
        refreshInterval: 60,
        alerts: true,
      }),
      isDefault: false,
      isActive: true,
    },
    {
      name: "Executive Summary",
      description: "Dashboard สำหรับผู้บริหาร แสดงข้อมูลสรุปภาพรวม",
      config: JSON.stringify({
        layout: "executive",
        period: "monthly",
        comparison: true,
        exportable: true,
      }),
      isDefault: false,
      isActive: true,
    },
  ];

  for (const dashboard of dashboards) {
    await prisma.kpiDashboard.create({
      data: dashboard,
    });
  }

  console.log(`✓ Created ${dashboards.length} KpiDashboard records`);
  console.log("🌱 Seed completed!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
