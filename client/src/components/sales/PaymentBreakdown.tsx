
import { CreditCard, Smartphone, Wallet } from "lucide-react";
import type { Sale } from "../../types/sales.types";
import { formatCurrency } from "../../utils/sales.utils";

interface PaymentBreakdownProps {
  sales: Sale[];
}

const methods = [
  { name: "Cash", icon: Wallet, color: "bg-emerald-500" },
  { name: "Card", icon: CreditCard, color: "bg-blue-500" },
  { name: "bKash", icon: Smartphone, color: "bg-pink-500" },
  { name: "Nagad", icon: Smartphone, color: "bg-orange-500" },
] as const;

export default function PaymentBreakdown({
  sales,
}: PaymentBreakdownProps) {
  const totals = methods.map((method) => {
    const amount = sales
      .filter((sale) => sale.status === "Completed")
      .reduce(
        (sum, sale) =>
          sum +
          sale.payments
            .filter((payment) => payment.method === method.name)
            .reduce((paymentSum, payment) => paymentSum + payment.amount, 0),
        0,
      );

    return { ...method, amount };
  });

  const total = totals.reduce((sum, item) => sum + item.amount, 0);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h2 className="text-base font-semibold text-slate-900">
          Payment Breakdown
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Actual payments received by method
        </p>
      </div>

      <div className="mt-6 space-y-5">
        {totals.map((item) => {
          const Icon = item.icon;
          const percentage = total > 0 ? (item.amount / total) * 100 : 0;

          return (
            <div key={item.name}>
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-slate-100 p-2 text-slate-600">
                    <Icon size={16} />
                  </span>
                  <span className="text-sm font-medium text-slate-700">
                    {item.name}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">
                    {formatCurrency(item.amount)}
                  </p>
                  <p className="text-xs text-slate-400">
                    {percentage.toFixed(1)}%
                  </p>
                </div>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all ${item.color}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-sm font-medium text-slate-600">
          Total Collected
        </span>
        <span className="text-lg font-bold text-slate-900">
          {formatCurrency(total)}
        </span>
      </div>
    </section>
  );
}
