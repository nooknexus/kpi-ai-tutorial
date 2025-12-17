"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface StatusDistribution {
  name: string;
  count: number;
  color: string;
}

interface DashboardItem {
  id: number;
  name: string;
  fullName: string;
  isActive: boolean;
  isDefault: boolean;
}

interface KpiBarChartProps {
  statusDistribution: StatusDistribution[];
  dashboardList: DashboardItem[];
}

const COLORS = {
  active: "#36D399", // success color
  inactive: "#A6ADBA", // neutral color
  default: "#FBBD23", // warning color
};

export default function KpiBarChart({ statusDistribution, dashboardList }: KpiBarChartProps) {
  // Transform dashboard list for chart
  const dashboardData = dashboardList.map((d) => ({
    name: d.name.length > 15 ? d.name.substring(0, 15) + "..." : d.name,
    fullName: d.fullName,
    isActive: d.isActive ? 1 : 0,
    isDefault: d.isDefault ? 1 : 0,
    status: d.isActive ? "เปิดใช้งาน" : "ปิดใช้งาน",
  }));

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-secondary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          สถานะ Dashboard
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Status Distribution Bar Chart */}
          <div>
            <h3 className="text-sm font-medium text-base-content/70 mb-2">
              การกระจายตามสถานะ
            </h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={statusDistribution}
                  margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                  layout="vertical"
                >
                  <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
                  <XAxis type="number" allowDecimals={false} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={80}
                    className="text-sm"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--fallback-b1,oklch(var(--b1)/1))",
                      borderColor: "var(--fallback-b3,oklch(var(--b3)/1))",
                      borderRadius: "0.5rem",
                      color: "var(--fallback-bc,oklch(var(--bc)/1))",
                    }}
                    labelStyle={{ color: "var(--fallback-bc,oklch(var(--bc)/1))" }}
                    formatter={(value) => [`${value} รายการ`, "จำนวน"]}
                  />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Individual Dashboard Bar Chart */}
          <div>
            <h3 className="text-sm font-medium text-base-content/70 mb-2">
              Dashboard (สูงสุด 10 รายการ)
            </h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={dashboardData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                >
                  <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
                  <XAxis
                    dataKey="name"
                    angle={-45}
                    textAnchor="end"
                    height={60}
                    interval={0}
                    className="text-xs"
                  />
                  <YAxis allowDecimals={false} domain={[0, 1]} hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--fallback-b1,oklch(var(--b1)/1))",
                      borderColor: "var(--fallback-b3,oklch(var(--b3)/1))",
                      borderRadius: "0.5rem",
                      color: "var(--fallback-bc,oklch(var(--bc)/1))",
                    }}
                    labelStyle={{ color: "var(--fallback-bc,oklch(var(--bc)/1))" }}
                    formatter={(value, name) => {
                      if (name === "isActive") {
                        return [value === 1 ? "เปิดใช้งาน" : "ปิดใช้งาน", "สถานะ"];
                      }
                      if (name === "isDefault") {
                        return [value === 1 ? "ใช่" : "ไม่ใช่", "Default"];
                      }
                      return [value, name];
                    }}
                    labelFormatter={(label) => {
                      const item = dashboardData.find((d) => d.name === label);
                      return item?.fullName || String(label);
                    }}
                  />
                  <Legend />
                  <Bar
                    dataKey="isActive"
                    name="Active"
                    fill={COLORS.active}
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="isDefault"
                    name="Default"
                    fill={COLORS.default}
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
