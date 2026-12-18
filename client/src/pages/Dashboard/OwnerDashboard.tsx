import {
  Banknote,
  Package,
  ShoppingBag,
  Store,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "../../components/common/PageHeader";
import { Card } from "../../components/ui/Card";
import { StatCard } from "../../components/ui/StatCard";
import { Badge } from "../../components/ui/Badge";
import { SalesChart } from "../../components/dashboard/SalesChart";
import { RecentActivity } from "../../components/dashboard/RecentActivity";
import { formatCurrency } from "../../lib/utils";

const outletPerformance = [
  { name: "Dhanmondi", sales: 125000, orders: 42, status: "Good" },
  { name: "Gulshan", sales: 98000, orders: 35, status: "Good" },
  { name: "Uttara", sales: 76000, orders: 28, status: "Average" },
];

export function OwnerDashboard() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Here's what's happening across your retail business today."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Sales Today"
          value={formatCurrency(299000)}
          change="+12.5% from yesterday"
          icon={Banknote}
        />
        <StatCard
          title="Total Orders"
          value="105"
          change="+8.2% from yesterday"
          icon={ShoppingBag}
        />
        <StatCard
          title="Total Products"
          value="248"
          change="Across all outlets"
          icon={Package}
        />
        <StatCard
          title="Active Outlets"
          value="3"
          change="All outlets operational"
          icon={Store}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SalesChart />
        </div>

        <Card className="p-5">
          <h3 className="font-semibold text-slate-900">Inventory Alerts</h3>
          <p className="mt-1 text-sm text-slate-500">
            Products that need attention
          </p>

          <div className="mt-5 space-y-4">
            {[
              { name: "Classic Cotton Shirt", stock: "3 units left" },
              { name: "Slim Fit Jeans", stock: "5 units left" },
              { name: "Casual Polo T-Shirt", stock: "2 units left" },
            ].map((item) => (
              <div key={item.name} className="flex items-center gap-3">
                <div className="rounded-lg bg-amber-50 p-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-800">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-500">{item.stock}</p>
                </div>

                <Badge variant="warning">Low</Badge>
              </div>
            ))}
          </div>

          <Link
            to="/inventory"
            className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-900 hover:underline"
          >
            View inventory <ArrowRight size={16} />
          </Link>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card className="p-5">
          <div className="mb-5">
            <h3 className="font-semibold text-slate-900">
              Outlet Performance
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Today's sales by outlet
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-500">
                  <th className="pb-3 font-medium">Outlet</th>
                  <th className="pb-3 font-medium">Orders</th>
                  <th className="pb-3 font-medium">Sales</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {outletPerformance.map((outlet) => (
                  <tr key={outlet.name} className="border-b border-slate-50">
                    <td className="py-4 font-medium text-slate-800">
                      {outlet.name}
                    </td>
                    <td className="py-4 text-slate-600">{outlet.orders}</td>
                    <td className="py-4 text-slate-600">
                      {formatCurrency(outlet.sales)}
                    </td>
                    <td className="py-4">
                      <Badge
                        variant={
                          outlet.status === "Good" ? "success" : "warning"
                        }
                      >
                        {outlet.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <RecentActivity />
      </div>
    </>
  );
}