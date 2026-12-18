
import {
  ArrowDownLeft,
  ArrowUpRight,
  Package,
  X,
} from "lucide-react";

import type { StockMovement } from "../../types/inventory.types";

interface StockMovementHistoryProps {
  movements: StockMovement[];
  onClose: () => void;
}

export default function StockMovementHistory({
  movements,
  onClose,
}: StockMovementHistoryProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <div className="flex items-center justify-between border-b border-gray-100 p-5 dark:border-gray-800">
        <div>
          <h2 className="font-semibold text-gray-900 dark:text-white">
            Recent stock movements
          </h2>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Inventory activity across locations.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close stock movements"
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <X size={18} />
        </button>
      </div>

      {movements.length > 0 ? (
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {movements.map((movement) => {
            const incoming = movement.quantity > 0;
            const outgoing = movement.quantity < 0;

            return (
              <div
                key={movement.id}
                className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`rounded-lg p-2.5 ${
                      incoming
                        ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30"
                        : outgoing
                          ? "bg-amber-50 text-amber-600 dark:bg-amber-950/30"
                          : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                    }`}
                  >
                    {incoming ? (
                      <ArrowDownLeft size={18} />
                    ) : outgoing ? (
                      <ArrowUpRight size={18} />
                    ) : (
                      <Package size={18} />
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {movement.description}
                    </p>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {movement.reference} · {movement.location}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {movement.date}
                    </p>
                  </div>
                </div>

                <span
                  className={`text-sm font-semibold tabular-nums ${
                    incoming
                      ? "text-emerald-600"
                      : outgoing
                        ? "text-amber-600"
                        : "text-gray-600 dark:text-gray-300"
                  }`}
                >
                  {incoming ? "+" : ""}
                  {movement.quantity} units
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="px-5 py-12 text-center">
          <Package
            size={28}
            className="mx-auto mb-3 text-gray-400"
          />
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
            No stock movements yet
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Stock adjustments will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
