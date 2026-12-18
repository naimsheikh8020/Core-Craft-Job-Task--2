import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, X } from "lucide-react";

import type {
  CreateTransferInput,
  TransferLocation,
  TransferProduct,
} from "../../types/transfer.types";

interface CreateTransferModalProps {
  isOpen: boolean;
  locations: TransferLocation[];
  products: TransferProduct[];
  onClose: () => void;
  onSubmit: (data: CreateTransferInput) => boolean;
}

const inputClass =
  "mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

export default function CreateTransferModal({
  isOpen,
  locations,
  products,
  onClose,
  onSubmit,
}: CreateTransferModalProps) {
  const [productId, setProductId] = useState("");
  const [fromLocationId, setFromLocationId] = useState("");
  const [toLocationId, setToLocationId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setProductId("");
      setFromLocationId("");
      setToLocationId("");
      setQuantity("1");
      setNote("");
      setError("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedQuantity = Number(quantity);

    if (!productId || !fromLocationId || !toLocationId) {
      setError("Please select a product and both locations.");
      return;
    }

    if (fromLocationId === toLocationId) {
      setError("Source and destination locations must be different.");
      return;
    }

    if (!Number.isInteger(parsedQuantity) || parsedQuantity <= 0) {
      setError("Quantity must be a positive whole number.");
      return;
    }

    const success = onSubmit({
      productId,
      fromLocationId,
      toLocationId,
      quantity: parsedQuantity,
      note: note.trim(),
    });

    if (!success) {
      setError("Unable to create transfer. Please check the details.");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Create Stock Transfer
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Move stock between your locations.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div>
            <label className="text-sm font-medium text-slate-700">
              Product variant
            </label>
            <select
              value={productId}
              onChange={(event) => setProductId(event.target.value)}
              className={inputClass}
            >
              <option value="">Select product variant</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} — {product.size} / {product.color} (
                  {product.sku})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700">
                Source location
              </label>
              <select
                value={fromLocationId}
                onChange={(event) => setFromLocationId(event.target.value)}
                className={inputClass}
              >
                <option value="">Select source</option>
                {locations.map((location) => (
                  <option key={location.id} value={location.id}>
                    {location.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Destination location
              </label>
              <select
                value={toLocationId}
                onChange={(event) => setToLocationId(event.target.value)}
                className={inputClass}
              >
                <option value="">Select destination</option>
                {locations.map((location) => (
                  <option key={location.id} value={location.id}>
                    {location.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
            <span>
              {locations.find((item) => item.id === fromLocationId)?.name ||
                "Source"}
            </span>
            <ArrowRight size={16} className="text-indigo-500" />
            <span>
              {locations.find((item) => item.id === toLocationId)?.name ||
                "Destination"}
            </span>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Transfer quantity
            </label>
            <input
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Notes <span className="text-slate-400">(optional)</span>
            </label>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              placeholder="Add a transfer note..."
              className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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
              Create Transfer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}