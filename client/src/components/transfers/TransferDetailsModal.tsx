import { X } from "lucide-react";

import type { StockTransfer } from "../../types/transfer.types";
import { formatDate } from "../../utils/transfer.utils";
import TransferStatusBadge from "./TransferStatusBadge";

interface TransferDetailsModalProps {
  transfer: StockTransfer | null;
  onClose: () => void;
}

export default function TransferDetailsModal({
  transfer,
  onClose,
}: TransferDetailsModalProps) {
  if (!transfer) return null;

  const details = [
    ["Reference", transfer.reference],
    ["Source location", transfer.fromLocation],
    ["Destination location", transfer.toLocation],
    ["Created date", formatDate(transfer.createdAt)],
    ["Dispatched date", formatDate(transfer.dispatchedAt)],
    ["Received date", formatDate(transfer.receivedAt)],
    ["Dispatched quantity", String(transfer.quantity)],
    ["Received quantity", String(transfer.receivedQuantity)],
    ["Missing quantity", String(transfer.missingQuantity)],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Transfer Details
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {transfer.reference}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold text-slate-900">
                {transfer.product.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {transfer.product.sku} · {transfer.product.size} ·{" "}
                {transfer.product.color}
              </p>
            </div>

            <TransferStatusBadge status={transfer.status} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {details.map(([label, value]) => (
              <div
                key={label}
                className="rounded-lg bg-slate-50 p-3"
              >
                <p className="text-xs text-slate-500">{label}</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {transfer.note && (
            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">
                Notes
              </p>
              <p className="mt-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                {transfer.note}
              </p>
            </div>
          )}

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}