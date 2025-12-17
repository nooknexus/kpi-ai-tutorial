"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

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

export default function KpiDashboardDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [dashboard, setDashboard] = useState<KpiDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await fetch(`/api/kpiDashboard/${params.id}`);
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("ไม่พบ Dashboard นี้");
          }
          throw new Error("Failed to fetch dashboard");
        }
        const data = await response.json();
        setDashboard(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchDashboard();
    }
  }, [params.id]);

  const handleDelete = async () => {
    if (!confirm("คุณต้องการลบ Dashboard นี้หรือไม่?")) return;

    try {
      const response = await fetch(`/api/kpiDashboard/${params.id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete dashboard");
      }
      router.push("/kpiDashboard");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatConfig = (config: string | null) => {
    if (!config) return null;
    try {
      return JSON.stringify(JSON.parse(config), null, 2);
    } catch {
      return config;
    }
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
      <div className="min-h-screen bg-base-200 p-6">
        <div className="max-w-4xl mx-auto">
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
          <Link href="/kpiDashboard" className="btn btn-primary mt-4">
            กลับไปหน้ารายการ
          </Link>
        </div>
      </div>
    );
  }

  if (!dashboard) return null;

  return (
    <div className="min-h-screen bg-base-200 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <div className="text-sm breadcrumbs mb-4">
          <ul>
            <li>
              <Link href="/kpiDashboard">KPI Dashboard</Link>
            </li>
            <li>{dashboard.name}</li>
          </ul>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-base-content">
              {dashboard.name}
            </h1>
            <p className="text-base-content/70 mt-1">
              รายละเอียด Dashboard
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href={`/kpiDashboard/${dashboard.id}/edit`}
              className="btn btn-primary"
            >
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
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              แก้ไข
            </Link>
            <button onClick={handleDelete} className="btn btn-error">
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
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              ลบ
            </button>
          </div>
        </div>

        {/* Detail Card */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* ID */}
              <div>
                <label className="label">
                  <span className="label-text font-medium text-base-content/70">
                    ID
                  </span>
                </label>
                <p className="text-lg font-mono">{dashboard.id}</p>
              </div>

              {/* Name */}
              <div>
                <label className="label">
                  <span className="label-text font-medium text-base-content/70">
                    ชื่อ Dashboard
                  </span>
                </label>
                <p className="text-lg">{dashboard.name}</p>
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="label">
                  <span className="label-text font-medium text-base-content/70">
                    คำอธิบาย
                  </span>
                </label>
                <p className="text-lg">
                  {dashboard.description || (
                    <span className="text-base-content/50">ไม่มีคำอธิบาย</span>
                  )}
                </p>
              </div>

              {/* Status */}
              <div>
                <label className="label">
                  <span className="label-text font-medium text-base-content/70">
                    สถานะ
                  </span>
                </label>
                <div>
                  {dashboard.isActive ? (
                    <span className="badge badge-success gap-1 text-success-content">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-3 w-3"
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
                    <span className="badge badge-neutral text-neutral-content">
                      ปิดใช้งาน
                    </span>
                  )}
                </div>
              </div>

              {/* Default */}
              <div>
                <label className="label">
                  <span className="label-text font-medium text-base-content/70">
                    Default
                  </span>
                </label>
                <div>
                  {dashboard.isDefault ? (
                    <span className="badge badge-warning text-warning-content">
                      Default
                    </span>
                  ) : (
                    <span className="text-base-content/50">ไม่ใช่ Default</span>
                  )}
                </div>
              </div>

              {/* Config */}
              <div className="md:col-span-2">
                <label className="label">
                  <span className="label-text font-medium text-base-content/70">
                    Config (JSON)
                  </span>
                </label>
                {dashboard.config ? (
                  <pre className="bg-base-200 p-4 rounded-lg overflow-x-auto text-sm">
                    <code>{formatConfig(dashboard.config)}</code>
                  </pre>
                ) : (
                  <p className="text-base-content/50">ไม่มี Config</p>
                )}
              </div>

              {/* Created At */}
              <div>
                <label className="label">
                  <span className="label-text font-medium text-base-content/70">
                    วันที่สร้าง
                  </span>
                </label>
                <p className="text-lg">{formatDate(dashboard.createdAt)}</p>
              </div>

              {/* Updated At */}
              <div>
                <label className="label">
                  <span className="label-text font-medium text-base-content/70">
                    วันที่แก้ไขล่าสุด
                  </span>
                </label>
                <p className="text-lg">{formatDate(dashboard.updatedAt)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-6">
          <Link href="/kpiDashboard" className="btn btn-ghost">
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
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            กลับไปหน้ารายการ
          </Link>
        </div>
      </div>
    </div>
  );
}
