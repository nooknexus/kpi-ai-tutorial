"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { KpiLineChart, KpiBarChart, KpiPieChart } from "../../components/charts";

interface KpiDashboard {
  id: number;
  name: string;
  description: string | null;
  config: string | null;
  isDefault: boolean;
  isActive: boolean;
  createdById: number | null;
  createdAt: string;
  updatedAt: string;
}

interface ChartData {
  summary: {
    total: number;
    active: number;
    inactive: number;
    default: number;
  };
  trendData: Array<{
    month: string;
    total: number;
    active: number;
  }>;
  dashboardList: Array<{
    id: number;
    name: string;
    fullName: string;
    isActive: boolean;
    isDefault: boolean;
  }>;
  statusDistribution: Array<{
    name: string;
    count: number;
    color: string;
  }>;
}

export default function KpiDashboardPage() {
  const [dashboards, setDashboards] = useState<KpiDashboard[]>([]);
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboards = async () => {
    try {
      setLoading(true);
      const [dashboardRes, chartRes] = await Promise.all([
        fetch("/api/kpiDashboard"),
        fetch("/api/kpiDashboard/charts"),
      ]);

      if (!dashboardRes.ok) {
        throw new Error("Failed to fetch dashboards");
      }
      if (!chartRes.ok) {
        throw new Error("Failed to fetch chart data");
      }

      const dashboardData = await dashboardRes.json();
      const chartDataRes = await chartRes.json();

      setDashboards(dashboardData);
      setChartData(chartDataRes);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("คุณต้องการลบ Dashboard นี้หรือไม่?")) return;

    try {
      const response = await fetch(`/api/kpiDashboard/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete dashboard");
      }
      // Refresh the list
      fetchDashboards();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  useEffect(() => {
    fetchDashboards();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("th-TH", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="alert alert-error">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="stroke-current shrink-0 h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-base-content">
              KPI Dashboard
            </h1>
            <p className="text-base-content/70 mt-1">
              จัดการ Dashboard สำหรับแสดงผล KPI
            </p>
          </div>
          <Link href="/addKpiDashboard" className="btn btn-primary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
            เพิ่ม Dashboard
          </Link>
        </div>

        {/* Stats */}
        <div className="stats shadow mb-6 w-full">
          <div className="stat">
            <div className="stat-figure text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                />
              </svg>
            </div>
            <div className="stat-title">Dashboard ทั้งหมด</div>
            <div className="stat-value text-primary">{dashboards.length}</div>
          </div>
          <div className="stat">
            <div className="stat-figure text-success">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="stat-title">เปิดใช้งาน</div>
            <div className="stat-value text-success">
              {dashboards.filter((d) => d.isActive).length}
            </div>
          </div>
          <div className="stat">
            <div className="stat-figure text-warning">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                />
              </svg>
            </div>
            <div className="stat-title">Default</div>
            <div className="stat-value text-warning">
              {dashboards.filter((d) => d.isDefault).length}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title mb-4">รายการ Dashboard</h2>

            {dashboards.length === 0 ? (
              <div className="text-center py-10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-16 w-16 mx-auto text-base-content/30"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                  />
                </svg>
                <p className="mt-4 text-base-content/50">ยังไม่มี Dashboard</p>
                <Link href="/addKpiDashboard" className="btn btn-primary mt-4">
                  สร้าง Dashboard แรก
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>ชื่อ Dashboard</th>
                      <th>คำอธิบาย</th>
                      <th>สถานะ</th>
                      <th>Default</th>
                      <th>วันที่สร้าง</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboards.map((dashboard) => (
                      <tr key={dashboard.id}>
                        <td className="font-mono">{dashboard.id}</td>
                        <td>
                          <div className="font-medium">{dashboard.name}</div>
                        </td>
                        <td>
                          <div className="max-w-xs truncate text-base-content/70">
                            {dashboard.description || "-"}
                          </div>
                        </td>
                        <td>
                          {dashboard.isActive ? (
                            <span className="badge badge-success text-success-content whitespace-nowrap">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-3 w-3 mr-1"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                              เปิดใช้งาน
                            </span>
                          ) : (
                            <span className="badge badge-neutral text-neutral-content whitespace-nowrap">ปิดใช้งาน</span>
                          )}
                        </td>
                        <td>
                          {dashboard.isDefault ? (
                            <span className="badge badge-warning text-warning-content whitespace-nowrap">Default</span>
                          ) : (
                            <span className="text-base-content/50">-</span>
                          )}
                        </td>
                        <td className="text-sm">
                          {formatDate(dashboard.createdAt)}
                        </td>
                        <td>
                          <div className="flex gap-2">
                            <Link
                              href={`/kpiDashboard/${dashboard.id}`}
                              className="btn btn-ghost btn-sm"
                              title="ดูรายละเอียด"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                />
                              </svg>
                            </Link>
                            <Link
                              href={`/kpiDashboard/${dashboard.id}/edit`}
                              className="btn btn-ghost btn-sm"
                              title="แก้ไข"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                />
                              </svg>
                            </Link>
                            <button
                              onClick={() => handleDelete(dashboard.id)}
                              className="btn btn-ghost btn-sm text-error"
                              title="ลบ"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Charts Section */}
        {chartData && chartData.trendData.length > 0 && (
          <div className="mt-6 space-y-6">
            <h2 className="text-2xl font-bold text-base-content">
              📊 Dashboard Analytics
            </h2>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <KpiLineChart 
                trendData={chartData.trendData} 
                summary={chartData.summary} 
              />
              <KpiBarChart 
                statusDistribution={chartData.statusDistribution}
                dashboardList={chartData.dashboardList}
              />
            </div>
            {/* Pie Chart - Full Width */}
            <div className="grid grid-cols-1 gap-6">
              <KpiPieChart 
                statusDistribution={chartData.statusDistribution}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
