
import { Search } from "lucide-react";
import { useState } from "react";
import type { Sale } from "../../types/sales.types";
import {
  formatCurrency,
  formatSalesDate,
} from "../../utils/sales.utils";

interface SalesTableProps {
  sales: Sale[];
}

export default function SalesTable({ sales }: SalesTableProps) {
  const [search, setSearch] = useState("");

  const filteredSales = sales.filter((sale) => {
    const query = search.toLowerCase();

    return (
      sale.orderNumber.toLowerCase().includes(query) ||
      sale.customerName.toLowerCase().includes(query) ||
      sale.outletName.toLowerCase().includes(query)
    );
  });

  const statusStyles = {
    Paid: "bg-emerald-50 text-emerald-700",
    "Partially Paid": "bg-amber-50 text-amber-700",
    Unpaid: "bg-rose-50 text-rose-700",
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Sales & Orders
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            View and track sales from every outlet
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search order, customer, outlet..."
            className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] text-left">
          <thead className="bg-slate-50">
            <tr>
              {[
                "Order ID",
                "Customer",
                "Outlet",
                "Items",
                "Total",
                "Paid",
                "Due",
                "Payment Status",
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
            {filteredSales.map((sale) => (
              <tr
                key={sale.id}
                className="transition hover:bg-slate-50/70"
              >
                <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-indigo-600">
                  {sale.orderNumber}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-800">
                  {sale.customerName}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                  {sale.outletName}
                </td>

                <td className="max-w-52 px-5 py-4 text-sm text-slate-600">
                  {sale.items.join(", ")}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-slate-900">
                  {formatCurrency(sale.total)}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm text-emerald-700">
                  {formatCurrency(sale.paidAmount)}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm text-rose-600">
                  {formatCurrency(sale.dueAmount)}
                </td>

                <td className="whitespace-nowrap px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[sale.paymentStatus]}`}
                  >
                    {sale.paymentStatus}
                  </span>
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">
                  {formatSalesDate(sale.date)}
                </td>
              </tr>
            ))}

            {filteredSales.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="px-5 py-12 text-center text-sm text-slate-500"
                >
                  No sales found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
        Showing {filteredSales.length} of {sales.length} orders
      </div>
    </section>
  );
}
