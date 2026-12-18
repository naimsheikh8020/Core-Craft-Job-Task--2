
import { RotateCcw } from "lucide-react";
import type { SalesReturn } from "../../types/sales.types";
import {
  formatCurrency,
  formatSalesDate,
} from "../../utils/sales.utils";

interface ReturnsTableProps {
  returns: SalesReturn[];
}

export default function ReturnsTable({ returns }: ReturnsTableProps) {
  const statusStyles = {
    Approved: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Rejected: "bg-rose-50 text-rose-700",
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 p-5">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Returns & Refunds
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track customer returns and refund amounts
          </p>
        </div>

        <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
          <RotateCcw size={19} />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead className="bg-slate-50">
            <tr>
              {[
                "Return ID",
                "Order ID",
                "Customer",
                "Outlet",
                "Product",
                "Return Value",
                "Refund",
                "Status",
                "Date",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {returns.map((item) => (
              <tr
                key={item.id}
                className="transition hover:bg-slate-50/70"
              >
                <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-indigo-600">
                  {item.returnNumber}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                  {item.orderNumber}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-800">
                  {item.customerName}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                  {item.outletName}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                  {item.productName} × {item.quantity}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-800">
                  {formatCurrency(item.returnValue)}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-rose-600">
                  {formatCurrency(item.refundAmount)}
                </td>

                <td className="whitespace-nowrap px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[item.status]}`}
                  >
                    {item.status}
                  </span>
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">
                  {formatSalesDate(item.date)}
                </td>
              </tr>
            ))}

            {returns.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="px-5 py-12 text-center text-sm text-slate-500"
                >
                  No returns found for this selection.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
        Showing {returns.length} return records
      </div>
    </section>
  );
}
