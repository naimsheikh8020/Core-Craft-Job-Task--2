import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  PackageCheck,
  Send,
} from "lucide-react";

import type { StockTransfer } from "../../types/transfer.types";
import { formatDate, formatNumber } from "../../utils/transfer.utils";
import TransferStatusBadge from "./TransferStatusBadge";

interface TransferTableProps {
  transfers: StockTransfer[];
  onDispatch: (transferId: string) => void;
  onReceive: (transfer: StockTransfer) => void;
  onView: (transfer: StockTransfer) => void;
}

export default function TransferTable({
  transfers,
  onDispatch,
  onReceive,
  onView,
}: TransferTableProps) {
  if (transfers.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
          <PackageCheck size={22} className="text-slate-400" />
        </div>
        <h3 className="mt-4 font-semibold text-slate-800">
          No transfers found
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Try changing your filters or create a new transfer.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] text-left">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-5 py-4">Transfer</th>
              <th className="px-5 py-4">Product</th>
              <th className="px-5 py-4">Route</th>
              <th className="px-5 py-4">Quantity</th>
              <th className="px-5 py-4">Received</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Created</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {transfers.map((transfer) => (
              <tr
                key={transfer.id}
                className="transition hover:bg-slate-50/70"
              >
                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-indigo-600">
                    {transfer.reference}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {transfer.note || "No notes"}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="max-w-[210px] truncate text-sm font-semibold text-slate-800">
                    {transfer.product.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {transfer.product.sku}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {transfer.product.size} / {transfer.product.color}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <ArrowUpRight size={14} className="text-slate-400" />
                    <span>{transfer.fromLocation}</span>
                  </div>
                  <div className="my-1 ml-0.5 h-3 border-l border-dashed border-slate-300" />
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <ArrowDownLeft size={14} className="text-emerald-500" />
                    <span>{transfer.toLocation}</span>
                  </div>
                </td>

                <td className="px-5 py-4">
                  <span className="text-sm font-semibold text-slate-800">
                    {formatNumber(transfer.quantity)}
                  </span>
                  <span className="ml-1 text-xs text-slate-400">units</span>
                </td>

                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-slate-800">
                    {formatNumber(transfer.receivedQuantity)}
                  </p>
                  {transfer.missingQuantity > 0 && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {transfer.missingQuantity} missing
                    </p>
                  )}
                </td>

                <td className="px-5 py-4">
                  <TransferStatusBadge status={transfer.status} />
                </td>

                <td className="px-5 py-4 text-sm text-slate-500">
                  {formatDate(transfer.createdAt)}
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      title="View transfer"
                      onClick={() => onView(transfer)}
                      className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                    >
                      <Eye size={16} />
                    </button>

                    {transfer.status === "draft" && (
                      <button
                        type="button"
                        title="Dispatch transfer"
                        onClick={() => onDispatch(transfer.id)}
                        className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                      >
                        <Send size={14} />
                        Dispatch
                      </button>
                    )}

                    {transfer.status === "in-transit" && (
                      <button
                        type="button"
                        title="Receive transfer"
                        onClick={() => onReceive(transfer)}
                        className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        <ArrowRight size={14} />
                        Receive
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
        Showing {transfers.length} transfer{transfers.length !== 1 ? "s" : ""}
      </div>
    </div>
  );
}