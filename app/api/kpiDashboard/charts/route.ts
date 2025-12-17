import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

// GET /api/kpiDashboard/charts - Get chart data for KPI dashboards
export async function GET() {
  try {
    // Get all dashboards
    const dashboards = await prisma.kpiDashboard.findMany({
      orderBy: { createdAt: "desc" },
    });

    // Calculate stats
    const totalCount = dashboards.length;
    const activeCount = dashboards.filter((d) => d.isActive).length;
    const inactiveCount = dashboards.filter((d) => !d.isActive).length;
    const defaultCount = dashboards.filter((d) => d.isDefault).length;

    // Group by month for trend data
    const monthlyData: Record<string, { month: string; total: number; active: number }> = {};
    
    dashboards.forEach((dashboard) => {
      const date = new Date(dashboard.createdAt);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      const monthLabel = date.toLocaleDateString("th-TH", {
        year: "numeric",
        month: "short",
      });

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { month: monthLabel, total: 0, active: 0 };
      }
      monthlyData[monthKey].total += 1;
      if (dashboard.isActive) {
        monthlyData[monthKey].active += 1;
      }
    });

    // Sort monthly data by date
    const trendData = Object.entries(monthlyData)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, data]) => data);

    // Dashboard list for bar chart (top 10)
    const dashboardList = dashboards.slice(0, 10).map((d) => ({
      id: d.id,
      name: d.name.length > 20 ? d.name.substring(0, 20) + "..." : d.name,
      fullName: d.name,
      isActive: d.isActive,
      isDefault: d.isDefault,
    }));

    // Status distribution
    const statusDistribution = [
      { name: "เปิดใช้งาน", count: activeCount, color: "#36D399" },
      { name: "ปิดใช้งาน", count: inactiveCount, color: "#A6ADBA" },
      { name: "Default", count: defaultCount, color: "#FBBD23" },
    ];

    return NextResponse.json({
      summary: {
        total: totalCount,
        active: activeCount,
        inactive: inactiveCount,
        default: defaultCount,
      },
      trendData,
      dashboardList,
      statusDistribution,
    });
  } catch (error) {
    console.error("Error fetching chart data:", error);
    return NextResponse.json(
      { error: "Failed to fetch chart data" },
      { status: 500 }
    );
  }
}
