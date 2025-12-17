"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface StatusDistribution {
  name: string;
  count: number;
  color: string;
}

interface KpiPieChartProps {
  statusDistribution: StatusDistribution[];
}

interface LabelProps {
  cx?: number;
  cy?: number;
  midAngle?: number;
  outerRadius?: number;
  index?: number;
}

export default function KpiPieChart({ statusDistribution }: KpiPieChartProps) {
  // Calculate total for percentage
  const total = statusDistribution.reduce((sum, item) => sum + item.count, 0);

  // Transform data for recharts
  const chartData = statusDistribution.map(item => ({
    name: item.name,
    value: item.count,
    color: item.color,
  }));

  // Custom label that shows name and count
  const renderCustomLabel = (props: LabelProps) => {
    const { cx = 0, cy = 0, midAngle = 0, outerRadius = 0, index = 0 } = props;
    const RADIAN = Math.PI / 180;
    const radius = outerRadius * 1.3;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    const item = statusDistribution[index];
    if (!item) return null;
    const percentage = total > 0 ? ((item.count / total) * 100).toFixed(1) : 0;

    return (
      <text
        x={x}
        y={y}
        fill={item.color}
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        className="text-xs font-medium"
      >
        {`${item.name}: ${item.count} (${percentage}%)`}
      </text>
    );
  };

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-accent"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
            />
          </svg>
          สัดส่วน Dashboard
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pie Chart */}
          <div>
            <h3 className="text-sm font-medium text-base-content/70 mb-2">
              สัดส่วนตามสถานะ
            </h3>
            <div className="h-70 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={renderCustomLabel}
                    outerRadius={80}
                    dataKey="value"
                    nameKey="name"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--fallback-b1,oklch(var(--b1)/1))",
                      borderColor: "var(--fallback-b3,oklch(var(--b3)/1))",
                      borderRadius: "0.5rem",
                      color: "var(--fallback-bc,oklch(var(--bc)/1))",
                    }}
                    labelStyle={{ color: "var(--fallback-bc,oklch(var(--bc)/1))" }}
                    formatter={(value, name) => [`${value} รายการ`, name]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="flex flex-col justify-center">
            <h3 className="text-sm font-medium text-base-content/70 mb-4">
              สรุปจำนวน
            </h3>
            <div className="space-y-3">
              {statusDistribution.map((item, index) => {
                const percentage = total > 0 ? ((item.count / total) * 100).toFixed(1) : 0;
                return (
                  <div key={index} className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-sm text-base-content/70">
                          {item.count} รายการ ({percentage}%)
                        </span>
                      </div>
                      <progress
                        className="progress w-full h-2"
                        value={item.count}
                        max={total || 1}
                        style={{ 
                          accentColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
              <div className="divider my-2"></div>
              <div className="flex justify-between items-center text-base font-semibold">
                <span>รวมทั้งหมด</span>
                <span className="text-primary">{total} รายการ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
