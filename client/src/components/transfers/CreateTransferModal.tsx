
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, X, Package } from "lucide-react";
import axios from "axios";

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
  onSubmit: (data: CreateTransferInput) => Promise<boolean>;
}

const inputClass =
  "mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ||
      "Unable to create transfer. Please try again."
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

export default function CreateTransferModal({
  isOpen,
  locations,
  products,
  onClose,
  onSubmit,
}: CreateTransferModalProps) {
  const [variantId, setVariantId] = useState("");
  const [fromLocationId, setFromLocationId] = useState("");
  const [toLocationId, setToLocationId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setVariantId("");
    setFromLocationId("");
    setToLocationId("");
    setQuantity("1");
    setNote("");
    setError("");
    setIsSubmitting(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const selectedProduct = products.find(
    (product) => product.variantId === variantId
  );

  const sourceLocation = locations.find(
    (location) => location.id === fromLocationId
  );

  const destinationLocation = locations.find(
    (location) => location.id === toLocationId
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const parsedQuantity = Number(quantity);

    if (!selectedProduct) {
      setError("Please select a product variant.");
      return;
    }

    if (!sourceLocation || !destinationLocation) {
      setError("Please select valid source and destination locations.");
      return;
    }

    if (fromLocationId === toLocationId) {
      setError("Source and destination must be different.");
      return;
    }

    if (!Number.isInteger(parsedQuantity) || parsedQuantity <= 0) {
      setError("Quantity must be a positive whole number.");
      return;
    }

    if (
      !/^[a-f\d]{24}$/i.test(fromLocationId) ||
      !/^[a-f\d]{24}$/i.test(toLocationId)
    ) {
      setError("Invalid location ID. Please reload the outlets and try again.");
      return;
    }

    try {
      setIsSubmitting(true);

      const success = await onSubmit({
        productId: selectedProduct.productId,
        variantId: selectedProduct.variantId,
        fromLocationId,
        toLocationId,
        quantity: parsedQuantity,
        note: note.trim(),
      });

      if (!success) {
        setError("Unable to create transfer. Please try again.");
      }
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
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
              Move stock between your warehouse and outlets.
            </p>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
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
              value={variantId}
              onChange={(event) => setVariantId(event.target.value)}
              className={inputClass}
              disabled={isSubmitting}
            >
              <option value="">Select product variant</option>

              {products.map((product) => (
                <option key={product.variantId} value={product.variantId}>
                  {product.name} — {product.size} / {product.color} ({product.sku})
                </option>
              ))}
            </select>

            {products.length === 0 && (
              <p className="mt-1.5 text-xs text-amber-600">
                No active product variants available.
              </p>
            )}
          </div>

          {selectedProduct && (
            <div className="flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-3">
              <div className="rounded-lg bg-white p-2 text-indigo-600">
                <Package size={20} />
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {selectedProduct.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  SKU: {selectedProduct.sku} · {selectedProduct.size} ·{" "}
                  {selectedProduct.color}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700">
                Source location
              </label>

              <select
                value={fromLocationId}
                onChange={(event) => setFromLocationId(event.target.value)}
                className={inputClass}
                disabled={isSubmitting}
              >
                <option value="">Select source</option>

                {locations.map((location) => (
                  <option key={location.id} value={location.id}>
                    {location.name}
                    {location.type === "warehouse" ? " (Warehouse)" : ""}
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
                disabled={isSubmitting}
              >
                <option value="">Select destination</option>

                {locations.map((location) => (
                  <option key={location.id} value={location.id}>
                    {location.name}
                    {location.type === "warehouse" ? " (Warehouse)" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 rounded-xl bg-slate-50 p-4">
            <div className="text-center">
              <p className="text-xs text-slate-400">From</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">
                {sourceLocation?.name || "Source"}
              </p>
            </div>

            <ArrowRight size={20} className="shrink-0 text-indigo-500" />

            <div className="text-center">
              <p className="text-xs text-slate-400">To</p>
              <p className="mt-1 text-sm font-semibold text-slate-700">
                {destinationLocation?.name || "Destination"}
              </p>
            </div>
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
              disabled={isSubmitting}
            />

            <p className="mt-1.5 text-xs text-slate-400">
              Available stock is checked when you dispatch this transfer.
            </p>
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
              disabled={isSubmitting}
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
              disabled={isSubmitting}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting || products.length === 0}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Creating..." : "Create Transfer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
