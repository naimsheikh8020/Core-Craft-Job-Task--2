import {
  Banknote,
  Package,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import { StatCard } from "../../components/ui/StatCard";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { formatCurrency } from "../../lib/utils";

export function OutletDashboard() {
  return (
    <>
      <PageHeader
        title="Outlet Dashboard"
        description="Monitor your outlet's daily operations."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Today's Sales"
          value={formatCurrency(42500)}
          change="+8.5% from yesterday"
          icon={Banknote}
        />
        <StatCard
          title="Orders Today"
          value="18"
          change="3 pending payments"
          icon={ShoppingBag}
        />
        <StatCard
          title="Available Stock"
          value="1,248"
          change="Across all variants"
          icon={Package}
        />
        <StatCard
          title="Pending Transfers"
          value="2"
          change="Awaiting confirmation"
          icon={Truck}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="font-semibold text-slate-900">
            Pending Stock Transfers
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Incoming inventory transfers
          </p>

          <div className="mt-5 space-y-4">
            {[
              {
                id: "TRF-1024",
                source: "Main Warehouse",
                items: 24,
                status: "In Transit",
              },
              {
                id: "TRF-1025",
                source: "Gulshan Outlet",
                items: 12,
                status: "Awaiting Dispatch",
              },
            ].map((transfer) => (
              <div
                key={transfer.id}
                className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    {transfer.id}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    From {transfer.source} · {transfer.items} items
                  </p>
                </div>

                <Badge
                  variant={
                    transfer.status === "In Transit" ? "info" : "warning"
                  }
                >
                  {transfer.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold text-slate-900">
            Daily Cash Summary
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Current day's payment breakdown
          </p>

          <div className="mt-5 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Cash payments</span>
              <span className="font-medium text-slate-900">
                {formatCurrency(18500)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Card payments</span>
              <span className="font-medium text-slate-900">
                {formatCurrency(12000)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Mobile banking</span>
              <span className="font-medium text-slate-900">
                {formatCurrency(12000)}
              </span>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-900">
                  Total Sales
                </span>
                <span className="font-semibold text-slate-900">
                  {formatCurrency(42500)}
                </span>
              </div>
            </div>

            <Badge variant="warning">Cash closing not submitted</Badge>
          </div>
        </Card>
      </div>
    </>
  );
}