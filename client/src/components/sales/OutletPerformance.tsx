
import { ArrowUpRight, Store } from "lucide-react";
import type { Outlet, Sale, SalesReturn } from "../../types/sales.types";
import { formatCurrency } from "../../utils/sales.utils";

interface OutletPerformanceProps {
  outlets: Outlet[];
  sales: Sale[];
  returns: SalesReturn[];
}

export default function OutletPerformance({
  outlets,
  sales,
  returns,
}: OutletPerformanceProps) {
  const performance = outlets.map((outlet) => {
    const outletSales = sales.filter(
      (sale) =>
        sale.outletId === outlet.id && sale.status === "Completed",
    );

    const outletReturns = returns.filter(
      (item) =>
        item.outletId === outlet.id && item.status === "Approved",
    );

    const grossSales = outletSales.reduce(
      (sum, sale) => sum + sale.subtotal,
      0,
    );

    const discounts = outletSales.reduce(
      (sum, sale) => sum + sale.discount,
      0,
    );

    const returnValue = outletReturns.reduce(
      (sum, item) => sum + item.returnValue,
      0,
    );

    const netSales = grossSales - discounts - returnValue;

    return {
      ...outlet,
      grossSales,
      netSales,
      returnValue,
      orders: outletSales.length,
    };
  });

  const maxSales = Math.max(
    ...performance.map((item) => item.netSales),
    1,
  );

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Outlet Performance
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Sales comparison by outlet
          </p>
        </div>

        <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
          <Store size={19} />
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {performance.map((outlet) => (
          <div key={outlet.id}>
            <div className="mb-2 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {outlet.name}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {outlet.orders} orders · Returns{" "}
                  {formatCurrency(outlet.returnValue)}
                </p>
              </div>

              <div className="text-right">
                <p className="text-sm font-bold text-slate-900">
                  {formatCurrency(outlet.netSales)}
                </p>
                <p className="mt-1 flex items-center justify-end gap-1 text-xs text-emerald-600">
                  <ArrowUpRight size={13} />
                  Net sales
                </p>
              </div>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-indigo-500"
                style={{
                  width: `${Math.max(
                    0,
                    (outlet.netSales / maxSales) * 100,
                  )}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
