
import { useMemo, useState } from "react";
import { BarChart3, ShoppingBag } from "lucide-react";

import SalesFilters from "../../components/sales/SalesFilters";
import SalesSummary from "../../components/sales/SalesSummary";
import PaymentBreakdown from "../../components/sales/PaymentBreakdown";
import OutletPerformance from "../../components/sales/OutletPerformance";
import SalesTable from "../../components/sales/SalesTable";
import ReturnsTable from "../../components/sales/ReturnsTable";

import {
  initialReturns,
  initialSales,
  salesOutlets,
} from "../../data/sales.data";

import {
  filterByPeriod,
  getSalesTotals,
  type SalesPeriod,
} from "../../utils/sales.utils";

import { useAuthStore } from "../../store/auth.store";

export default function Sales() {
  const user = useAuthStore((state) => state.user);

  const isOwner = user?.role === "owner";
  const assignedOutletId = user?.outlet?.id;

  const [selectedOutlet, setSelectedOutlet] = useState("all");
  const [selectedPeriod, setSelectedPeriod] =
    useState<SalesPeriod>("all");

  const effectiveOutlet = isOwner
    ? selectedOutlet
    : assignedOutletId ?? "none";

  const filteredSales = useMemo(() => {
    const outletSales = initialSales.filter(
      (sale) =>
        effectiveOutlet !== "all" &&
        sale.outletId === effectiveOutlet ||
        effectiveOutlet === "all",
    );

    return filterByPeriod(outletSales, selectedPeriod);
  }, [effectiveOutlet, selectedPeriod]);

  const filteredReturns = useMemo(() => {
    const outletReturns = initialReturns.filter(
      (item) =>
        effectiveOutlet !== "all" &&
        item.outletId === effectiveOutlet ||
        effectiveOutlet === "all",
    );

    return filterByPeriod(outletReturns, selectedPeriod);
  }, [effectiveOutlet, selectedPeriod]);

  const visibleOutlets = salesOutlets.filter(
    (outlet) =>
      effectiveOutlet === "all" || outlet.id === effectiveOutlet,
  );

  const currentOutlet = salesOutlets.find(
    (outlet) => outlet.id === effectiveOutlet,
  );

  const totals = getSalesTotals(filteredSales, filteredReturns);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
            <ShoppingBag size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Sales Overview
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              {isOwner
                ? "Monitor sales, payments, orders, returns and refunds across your outlets."
                : `Monitor sales and payments at ${user?.outlet?.name ?? "your outlet"}.`}
            </p>
          </div>
        </div>

        {isOwner && (
          <SalesFilters
            outlets={salesOutlets}
            selectedOutlet={selectedOutlet}
            selectedPeriod={selectedPeriod}
            onOutletChange={setSelectedOutlet}
            onPeriodChange={setSelectedPeriod}
          />
        )}

        {!isOwner && (
          <SalesFilters
            outlets={visibleOutlets}
            selectedOutlet={effectiveOutlet}
            selectedPeriod={selectedPeriod}
            onOutletChange={() => undefined}
            onPeriodChange={setSelectedPeriod}
          />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 px-4 py-3">
        <div className="flex items-center gap-2 text-sm text-indigo-900">
          <BarChart3 size={17} />
          <span className="font-semibold">
            {isOwner
              ? effectiveOutlet === "all"
                ? "Business-wide performance"
                : currentOutlet?.name ?? "Selected outlet"
              : user?.outlet?.name ?? "Assigned outlet"}
          </span>
        </div>

        <span className="text-xs font-medium text-indigo-600">
          {selectedPeriod === "all"
            ? "All time"
            : selectedPeriod === "7d"
              ? "Last 7 days"
              : "Last 30 days"}
        </span>
      </div>

      <section className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Sales Summary
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Financial overview of completed sales.
          </p>
        </div>

        <SalesSummary
          grossSales={totals.grossSales}
          netSales={totals.netSales}
          discounts={totals.discounts}
          returnValue={totals.returnValue}
          totalOrders={totals.totalOrders}
          totalCollected={totals.totalCollected}
          outstanding={totals.outstanding}
        />
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <PaymentBreakdown sales={filteredSales} />

        {isOwner && (
          <OutletPerformance
            outlets={visibleOutlets}
            sales={filteredSales}
            returns={filteredReturns}
          />
        )}
      </div>

      <SalesTable sales={filteredSales} />

      <ReturnsTable returns={filteredReturns} />
    </div>
  );
}
