
import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";

import type {
  ReceiveTransferInput,
  StockTransfer,
} from "../../types/transfer.types";

interface ReceiveTransferModalProps {
  transfer: StockTransfer | null;
  onClose: () => void;
  onSubmit: (data: ReceiveTransferInput) => void;
}

export default function ReceiveTransferModal({
  transfer,
  onClose,
  onSubmit,
}: ReceiveTransferModalProps) {
  const [receivedQuantity, setReceivedQuantity] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (transfer) {
      setReceivedQuantity(String(transfer.quantity));
      setNote("");
      setError("");
    }
  }, [transfer]);

  if (!transfer) return null;

  // Capture the non-null transfer for use inside event handlers.
  const currentTransfer = transfer;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const received = Number(receivedQuantity);

    if (
      !Number.isInteger(received) ||
      received < 0 ||
      received > currentTransfer.quantity
    ) {
      setError(
        `Enter a whole number between 0 and ${currentTransfer.quantity}.`,
      );
      return;
    }

    onSubmit({
      receivedQuantity: received,
      note: note.trim(),
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Receive Transfer
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {currentTransfer.reference}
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

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-800">
              {currentTransfer.product.name}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              {currentTransfer.product.sku} · {currentTransfer.product.size} ·{" "}
              {currentTransfer.product.color}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-slate-500">
                  Dispatched quantity
                </p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {currentTransfer.quantity}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Destination</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {currentTransfer.toLocation}
                </p>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Actual received quantity
            </label>

            <input
              type="number"
              min="0"
              max={currentTransfer.quantity}
              step="1"
              value={receivedQuantity}
              onChange={(event) => setReceivedQuantity(event.target.value)}
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

            <p className="mt-1.5 text-xs text-slate-500">
              Enter 0 if none of the dispatched items arrived.
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Receiving notes
            </label>

            <textarea
              rows={3}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Describe missing or damaged items..."
              className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Confirm Receipt
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
