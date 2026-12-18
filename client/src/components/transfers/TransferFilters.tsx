import { Search, SlidersHorizontal, X } from "lucide-react";
import type { TransferLocation, TransferStatus } from "../../types/transfer.types";

interface TransferFiltersProps {
  search: string;
  status: string;
  location: string;
  locations: TransferLocation[];
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onClear: () => void;
  hasActiveFilters: boolean;
}

export default function TransferFilters({
  search,
  status,
  location,
  locations,
  onSearchChange,
  onStatusChange,
  onLocationChange,
  onClear,
  hasActiveFilters,
}: TransferFiltersProps) {
  const selectClass =
    "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-4 flex items-center gap-2">
        <SlidersHorizontal size={17} className="text-slate-500" />
        <h3 className="text-sm font-semibold text-slate-800">Filters</h3>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClear}
            className="ml-auto flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700"
          >
            <X size={14} />
            Clear filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search reference, product or SKU..."
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
          className={selectClass}
        >
          <option value="all">All statuses</option>
          <option value="draft">Draft</option>
          <option value="in-transit">In Transit</option>
          <option value="received">Received</option>
          <option value="partial">Partially Received</option>
          <option value="discrepancy">Discrepancy</option>
        </select>

        <select
          value={location}
          onChange={(event) => onLocationChange(event.target.value)}
          className={selectClass}
        >
          <option value="all">All locations</option>
          {locations.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <div className="flex h-10 items-center rounded-lg bg-slate-50 px-3 text-xs text-slate-500">
          Filter transfers by status and location
        </div>
      </div>
    </div>
  );
}