
import {
  Banknote,
  ClipboardList,
  RotateCcw,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { formatCurrency } from "../../utils/sales.utils";

interface SalesSummaryProps {
  grossSales: number;
  netSales: number;
  discounts: number;
  returnValue: number;
  totalOrders: number;
  totalCollected: number;
  outstanding: number;
}

export default function SalesSummary({
  grossSales,
  netSales,
  discounts,
  returnValue,
  totalOrders,
  totalCollected,
  outstanding,
}: SalesSummaryProps) {
  const cards = [
    {
      title: "Net Sales",
      value: formatCurrency(netSales),
      description: "After discounts and returns",
      icon: TrendingUp,
      iconStyle: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Gross Sales",
      value: formatCurrency(grossSales),
      description: "Before discounts and returns",
      icon: Banknote,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Orders",
      value: totalOrders.toLocaleString("en-BD"),
      description: "Completed orders",
      icon: ClipboardList,
      iconStyle: "bg-violet-50 text-violet-600",
    },
    {
      title: "Payments Collected",
      value: formatCurrency(totalCollected),
      description: "Across all payment methods",
      icon: Wallet,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Returns",
      value: formatCurrency(returnValue),
      description: "Approved return value",
      icon: RotateCcw,
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      title: "Outstanding",
      value: formatCurrency(outstanding),
      description: "Customer dues",
      icon: Wallet,
      iconStyle: "bg-rose-50 text-rose-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                  {card.value}
                </h3>
              </div>

              <div className={`rounded-xl p-3 ${card.iconStyle}`}>
                <Icon size={21} />
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              {card.description}
            </p>
          </div>
        );
      })}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Discount Given
            </p>
            <h3 className="mt-1 text-xl font-bold text-slate-900">
              {formatCurrency(discounts)}
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            Total discounts applied to completed sales
          </p>
        </div>
      </div>
    </div>
  );
}
