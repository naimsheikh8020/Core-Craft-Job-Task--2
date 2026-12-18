
import { ArrowDownLeft, MapPin, Package } from "lucide-react";
import type { InventoryItem } from "../../types/inventory.types";
import {
  formatNumber,
  getAvailableStock,
  getStockStatus,
} from "../../utils/inventory.utils";
import StockStatusBadge from "./StockStatusBadge";

interface InventoryTableProps {
  inventory: InventoryItem[];
  totalRecords: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export default function InventoryTable({
  inventory,
  totalRecords,
  hasActiveFilters,
  onClearFilters,
}: InventoryTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {inventory.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Product</th>
                <th className="px-5 py-3 font-semibold">Variant</th>
                <th className="px-5 py-3 font-semibold">SKU</th>
                <th className="px-5 py-3 font-semibold">Location</th>
                <th className="px-5 py-3 text-right font-semibold">On hand</th>
                <th className="px-5 py-3 text-right font-semibold">Reserved</th>
                <th className="px-5 py-3 text-right font-semibold">Available</th>
                <th className="px-5 py-3 text-right font-semibold">Incoming</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {inventory.map((item) => {
                const available = getAvailableStock(item);
                const stockStatus = getStockStatus(item);

                return (
                  <tr
                    key={item.id}
                    className="transition hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-900">
                        {item.productName}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.category}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-3 w-3 rounded-full border border-slate-300"
                          style={{
                            backgroundColor: item.color.toLowerCase(),
                          }}
                        />
                        <span className="text-sm text-slate-700">
                          {item.color} / {item.size}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded bg-slate-100 px-2 py-1 font-mono text-xs text-slate-600">
                        {item.sku}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin
                          size={15}
                          className="shrink-0 text-slate-400"
                        />
                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            {item.locationName}
                          </p>
                          <p className="text-xs capitalize text-slate-400">
                            {item.locationType}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-right text-sm font-medium tabular-nums text-slate-800">
                      {formatNumber(item.onHand)}
                    </td>

                    <td className="px-5 py-4 text-right text-sm tabular-nums text-slate-600">
                      {formatNumber(item.reserved)}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <span
                        className={`text-sm font-semibold tabular-nums ${
                          available === 0
                            ? "text-red-600"
                            : available <= item.reorderLevel
                              ? "text-amber-600"
                              : "text-slate-900"
                        }`}
                      >
                        {formatNumber(available)}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      {item.incoming > 0 ? (
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                          <ArrowDownLeft size={14} />
                          {formatNumber(item.incoming)}
                        </span>
                      ) : (
                        <span className="text-sm text-slate-400">—</span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <StockStatusBadge status={stockStatus} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="mb-3 rounded-full bg-slate-100 p-4 text-slate-400">
            <Package size={25} />
          </div>

          <h3 className="font-semibold text-slate-900">
            No inventory found
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Try changing your search or filters.
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-3 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>
          Showing {inventory.length} of {totalRecords} inventory records
        </span>
        <span>Available = On hand − Reserved</span>
      </div>
    </div>
  );
}
