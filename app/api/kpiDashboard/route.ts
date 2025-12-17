import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET - Fetch all KPI Dashboards
export async function GET() {
  try {
    const dashboards = await prisma.kpiDashboard.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(dashboards);
  } catch (error) {
    console.error("Error fetching dashboards:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboards" },
      { status: 500 }
    );
  }
}

// POST - Create new KPI Dashboard
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, config, isDefault, isActive, createdById } = body;

    if (!name) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    const dashboard = await prisma.kpiDashboard.create({
      data: {
        name,
        description,
        config,
        isDefault: isDefault ?? false,
        isActive: isActive ?? true,
        createdById,
      },
    });

    return NextResponse.json(dashboard, { status: 201 });
  } catch (error) {
    console.error("Error creating dashboard:", error);
    return NextResponse.json(
      { error: "Failed to create dashboard" },
      { status: 500 }
    );
  }
}
