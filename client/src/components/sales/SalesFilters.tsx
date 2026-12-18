
import { CalendarDays, Store } from "lucide-react";
import type { Outlet } from "../../types/sales.types";
import type { SalesPeriod } from "../../utils/sales.utils";

interface SalesFiltersProps {
  outlets: Outlet[];
  selectedOutlet: string;
  selectedPeriod: SalesPeriod;
  onOutletChange: (value: string) => void;
  onPeriodChange: (value: SalesPeriod) => void;
}

export default function SalesFilters({
  outlets,
  selectedOutlet,
  selectedPeriod,
  onOutletChange,
  onPeriodChange,
}: SalesFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1 sm:max-w-64">
        <Store
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <select
          value={selectedOutlet}
          onChange={(event) => onOutletChange(event.target.value)}
          className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="all">All Outlets</option>
          {outlets.map((outlet) => (
            <option key={outlet.id} value={outlet.id}>
              {outlet.name}
            </option>
          ))}
        </select>
      </div>

      <div className="relative flex-1 sm:max-w-48">
        <CalendarDays
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <select
          value={selectedPeriod}
          onChange={(event) =>
            onPeriodChange(event.target.value as SalesPeriod)
          }
          className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="all">All Time</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
        </select>
      </div>
    </div>
  );
}
