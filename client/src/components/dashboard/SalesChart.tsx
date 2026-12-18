import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "../ui/Card";

const data = [
  { day: "Mon", sales: 12500 },
  { day: "Tue", sales: 18000 },
  { day: "Wed", sales: 15000 },
  { day: "Thu", sales: 24000 },
  { day: "Fri", sales: 21000 },
  { day: "Sat", sales: 32000 },
  { day: "Sun", sales: 28000 },
];

export function SalesChart() {
  return (
    <Card className="p-5">
      <div className="mb-6">
        <h3 className="font-semibold text-slate-900">Sales Overview</h3>
        <p className="mt-1 text-sm text-slate-500">
          Weekly sales performance
        </p>
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0f172a" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#0f172a" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={(value: number) => `${value / 1000}k`}
            />
            <Tooltip
              formatter={(value) => [
                `৳${Number(value).toLocaleString("en-BD")}`,
                "Sales",
              ]}
            />

            <Area
              type="monotone"
              dataKey="sales"
              stroke="#0f172a"
              strokeWidth={2}
              fill="url(#salesGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}