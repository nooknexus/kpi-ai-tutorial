import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Params = { params: Promise<{ id: string }> };

// GET - Fetch KPI Dashboard by ID
export async function GET(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const dashboardId = parseInt(id);

    if (isNaN(dashboardId)) {
      return NextResponse.json(
        { error: "Invalid ID format" },
        { status: 400 }
      );
    }

    const dashboard = await prisma.kpiDashboard.findUnique({
      where: { id: dashboardId },
    });

    if (!dashboard) {
      return NextResponse.json(
        { error: "Dashboard not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(dashboard);
  } catch (error) {
    console.error("Error fetching dashboard:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard" },
      { status: 500 }
    );
  }
}

// PUT - Update KPI Dashboard by ID
export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const dashboardId = parseInt(id);

    if (isNaN(dashboardId)) {
      return NextResponse.json(
        { error: "Invalid ID format" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { name, description, config, isDefault, isActive, createdById } = body;

    // Check if dashboard exists
    const existingDashboard = await prisma.kpiDashboard.findUnique({
      where: { id: dashboardId },
    });

    if (!existingDashboard) {
      return NextResponse.json(
        { error: "Dashboard not found" },
        { status: 404 }
      );
    }

    const dashboard = await prisma.kpiDashboard.update({
      where: { id: dashboardId },
      data: {
        name,
        description,
        config,
        isDefault,
        isActive,
        createdById,
      },
    });

    return NextResponse.json(dashboard);
  } catch (error) {
    console.error("Error updating dashboard:", error);
    return NextResponse.json(
      { error: "Failed to update dashboard" },
      { status: 500 }
    );
  }
}

// DELETE - Delete KPI Dashboard by ID
export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const dashboardId = parseInt(id);

    if (isNaN(dashboardId)) {
      return NextResponse.json(
        { error: "Invalid ID format" },
        { status: 400 }
      );
    }

    // Check if dashboard exists
    const existingDashboard = await prisma.kpiDashboard.findUnique({
      where: { id: dashboardId },
    });

    if (!existingDashboard) {
      return NextResponse.json(
        { error: "Dashboard not found" },
        { status: 404 }
      );
    }

    await prisma.kpiDashboard.delete({
      where: { id: dashboardId },
    });

    return NextResponse.json({ message: "Dashboard deleted successfully" });
  } catch (error) {
    console.error("Error deleting dashboard:", error);
    return NextResponse.json(
      { error: "Failed to delete dashboard" },
      { status: 500 }
    );
  }
}
