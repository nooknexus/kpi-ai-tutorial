"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AddKpiDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    config: "",
    isDefault: false,
    isActive: true,
  });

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
    setLoading(true);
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
          configJson = JSON.stringify(configJson); // Re-stringify to ensure valid JSON
        } catch {
          throw new Error("Config ต้องเป็น JSON ที่ถูกต้อง");
        }
      }

      const response = await fetch("/api/kpiDashboard", {
        method: "POST",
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
        throw new Error(data.error || "Failed to create dashboard");
      }

      // Redirect to dashboard list on success
      router.push("/kpiDashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="text-sm breadcrumbs">
            <ul>
              <li>
                <Link href="/kpiDashboard">KPI Dashboard</Link>
              </li>
              <li>เพิ่ม Dashboard</li>
            </ul>
          </div>
          <h1 className="text-3xl font-bold text-base-content mt-2">
            เพิ่ม Dashboard ใหม่
          </h1>
          <p className="text-base-content/70 mt-1">
            สร้าง Dashboard ใหม่สำหรับแสดงผล KPI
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
                <label className="label">
                  <span className="label-text-alt text-base-content/50">
                    ชื่อที่ใช้แสดงใน Dashboard
                  </span>
                </label>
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
                  placeholder="อธิบายรายละเอียดของ Dashboard..."
                  className="textarea textarea-bordered w-full h-24"
                />
              </div>

              {/* Config (JSON) */}
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text font-medium">
                    Config (JSON)
                  </span>
                </label>
                <textarea
                  name="config"
                  value={formData.config}
                  onChange={handleChange}
                  placeholder='{"layout": "grid", "columns": 3}'
                  className="textarea textarea-bordered w-full h-32 font-mono text-sm"
                />
                <label className="label">
                  <span className="label-text-alt text-base-content/50">
                    การตั้งค่า Dashboard ในรูปแบบ JSON (ไม่บังคับ)
                  </span>
                </label>
              </div>

              {/* Checkboxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {/* isActive */}
                <div className="form-control">
                  <label className="label cursor-pointer justify-start gap-3">
                    <input
                      type="checkbox"
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleChange}
                      className="checkbox checkbox-primary"
                    />
                    <div>
                      <span className="label-text font-medium">เปิดใช้งาน</span>
                      <p className="text-xs text-base-content/50">
                        แสดง Dashboard นี้ในระบบ
                      </p>
                    </div>
                  </label>
                </div>

                {/* isDefault */}
                <div className="form-control">
                  <label className="label cursor-pointer justify-start gap-3">
                    <input
                      type="checkbox"
                      name="isDefault"
                      checked={formData.isDefault}
                      onChange={handleChange}
                      className="checkbox checkbox-warning"
                    />
                    <div>
                      <span className="label-text font-medium">
                        ตั้งเป็น Default
                      </span>
                      <p className="text-xs text-base-content/50">
                        แสดงเป็น Dashboard หลัก
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Divider */}
              <div className="divider"></div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-end">
                <Link
                  href="/kpiDashboard"
                  className="btn btn-ghost order-2 sm:order-1"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  ยกเลิก
                </Link>
                <button
                  type="submit"
                  className="btn btn-primary order-1 sm:order-2"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      กำลังบันทึก...
                    </>
                  ) : (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-1"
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
