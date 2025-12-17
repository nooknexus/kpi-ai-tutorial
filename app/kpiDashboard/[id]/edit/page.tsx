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

export default function EditKpiDashboardPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    config: "",
    isDefault: false,
    isActive: true,
  });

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
        const data: KpiDashboard = await response.json();
        setFormData({
          name: data.name,
          description: data.description || "",
          config: data.config || "",
          isDefault: data.isDefault,
          isActive: data.isActive,
        });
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      // Validate required fields
      if (!formData.name.trim()) {
        throw new Error("กรุณากรอกชื่อ Dashboard");
      }

      // Validate JSON config if provided
      let configJson = null;
      if (formData.config.trim()) {
        try {
          configJson = JSON.parse(formData.config);
          configJson = JSON.stringify(configJson);
        } catch {
          throw new Error("Config ต้องเป็น JSON ที่ถูกต้อง");
        }
      }

      const response = await fetch(`/api/kpiDashboard/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          description: formData.description.trim() || null,
          config: configJson,
          isDefault: formData.isDefault,
          isActive: formData.isActive,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to update dashboard");
      }

      router.push(`/kpiDashboard/${params.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Breadcrumb */}
        <div className="text-sm breadcrumbs mb-4">
          <ul>
            <li>
              <Link href="/kpiDashboard">KPI Dashboard</Link>
            </li>
            <li>
              <Link href={`/kpiDashboard/${params.id}`}>{formData.name}</Link>
            </li>
            <li>แก้ไข</li>
          </ul>
        </div>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-base-content">
            แก้ไข Dashboard
          </h1>
          <p className="text-base-content/70 mt-1">
            แก้ไขข้อมูล Dashboard
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="alert alert-error mb-6">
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
            <button
              className="btn btn-sm btn-ghost"
              onClick={() => setError(null)}
            >
              ✕
            </button>
          </div>
        )}

        {/* Form Card */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text font-medium">
                    ชื่อ Dashboard <span className="text-error">*</span>
                  </span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="เช่น ภาพรวมผลการดำเนินงาน"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              {/* Description */}
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text font-medium">คำอธิบาย</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="อธิบายรายละเอียดของ Dashboard"
                  className="textarea textarea-bordered w-full h-24"
                />
              </div>

              {/* Config */}
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text font-medium">Config (JSON)</span>
                </label>
                <textarea
                  name="config"
                  value={formData.config}
                  onChange={handleChange}
                  placeholder='{"layout": "grid", "columns": 2}'
                  className="textarea textarea-bordered w-full h-32 font-mono text-sm"
                />
                <label className="label">
                  <span className="label-text-alt text-base-content/50">
                    การตั้งค่าเพิ่มเติมในรูปแบบ JSON
                  </span>
                </label>
              </div>

              {/* Checkboxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="form-control">
                  <label className="label cursor-pointer justify-start gap-3">
                    <input
                      type="checkbox"
                      name="isDefault"
                      checked={formData.isDefault}
                      onChange={handleChange}
                      className="checkbox checkbox-primary"
                    />
                    <span className="label-text">ตั้งเป็น Default</span>
                  </label>
                </div>
                <div className="form-control">
                  <label className="label cursor-pointer justify-start gap-3">
                    <input
                      type="checkbox"
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleChange}
                      className="checkbox checkbox-primary"
                    />
                    <span className="label-text">เปิดใช้งาน</span>
                  </label>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3">
                <Link
                  href={`/kpiDashboard/${params.id}`}
                  className="btn btn-ghost"
                >
                  ยกเลิก
                </Link>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      กำลังบันทึก...
                    </>
                  ) : (
                    <>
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
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      บันทึก
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
