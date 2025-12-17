"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface TrendData {
  month: string;
  total: number;
  active: number;
}

interface Summary {
  total: number;
  active: number;
  inactive: number;
  default: number;
}

interface KpiLineChartProps {
  trendData: TrendData[];
  summary: Summary;
}

export default function KpiLineChart({ trendData, summary }: KpiLineChartProps) {
  // If no trend data or only one month, show summary view
  if (trendData.length === 0 || trendData.length === 1) {
    return (
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
              />
            </svg>
            แนวโน้ม Dashboard
          </h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={[
                  { name: "Active", value: summary.active },
                  { name: "Inactive", value: summary.inactive },
                  { name: "Default", value: summary.default },
                ]}
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
                <XAxis dataKey="name" className="text-sm" />
                <YAxis allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--fallback-b1,oklch(var(--b1)/1))",
                    borderColor: "var(--fallback-b3,oklch(var(--b3)/1))",
                    borderRadius: "0.5rem",
                    color: "var(--fallback-bc,oklch(var(--bc)/1))",
                  }}
                  labelStyle={{ color: "var(--fallback-bc,oklch(var(--bc)/1))" }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  name="จำนวน"
                  stroke="#570df8"
                  strokeWidth={3}
                  dot={{ fill: "#570df8", strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
            />
          </svg>
          แนวโน้มการสร้าง Dashboard รายเดือน
        </h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={trendData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
              <XAxis dataKey="month" className="text-sm" />
              <YAxis allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--fallback-b1,oklch(var(--b1)/1))",
                  borderColor: "var(--fallback-b3,oklch(var(--b3)/1))",
                  borderRadius: "0.5rem",
                  color: "var(--fallback-bc,oklch(var(--bc)/1))",
                }}
                labelStyle={{ color: "var(--fallback-bc,oklch(var(--bc)/1))" }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="total"
                name="ทั้งหมด"
                stroke="#570df8"
                strokeWidth={3}
                dot={{ fill: "#570df8", strokeWidth: 2, r: 5 }}
                activeDot={{ r: 8 }}
              />
              <Line
                type="monotone"
                dataKey="active"
                name="เปิดใช้งาน"
                stroke="#36d399"
                strokeWidth={3}
                dot={{ fill: "#36d399", strokeWidth: 2, r: 5 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
