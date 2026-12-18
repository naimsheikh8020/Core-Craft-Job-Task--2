
import { ChevronDown, Search } from "lucide-react";
import type { FilterOption } from "../../types/inventory.types";

interface InventoryFiltersProps {
  search: string;
  location: string;
  category: string;
  status: string;
  locations: FilterOption[];
  categories: FilterOption[];
  onSearchChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onClear: () => void;
  hasActiveFilters: boolean;
}

export default function InventoryFilters({
  search,
  location,
  category,
  status,
  locations,
  categories,
  onSearchChange,
  onLocationChange,
  onCategoryChange,
  onStatusChange,
  onClear,
  hasActiveFilters,
}: InventoryFiltersProps) {
  return (
    <div className="space-y-4 border-b border-slate-100 p-4">
      <div>
        <h2 className="font-semibold text-slate-900">
          Stock overview
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          Stock is tracked separately for each product variant and location.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search product or SKU..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <FilterSelect
          value={location}
          onChange={onLocationChange}
          placeholder="All locations"
          options={locations}
        />

        <FilterSelect
          value={category}
          onChange={onCategoryChange}
          placeholder="All categories"
          options={categories}
        />

        <FilterSelect
          value={status}
          onChange={onStatusChange}
          placeholder="All stock statuses"
          options={[
            { value: "in-stock", label: "In stock" },
            { value: "low-stock", label: "Low stock" },
            { value: "out-of-stock", label: "Out of stock" },
          ]}
        />
      </div>

      {hasActiveFilters && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}

interface FilterSelectProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: FilterOption[];
}

function FilterSelect({
  value,
  onChange,
  placeholder,
  options,
}: FilterSelectProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      >
        <option value="all">{placeholder}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
      />
    </div>
  );
}
