
import { Plus, Search, UserPlus } from "lucide-react";

interface OutletToolbarProps {
  search: string;
  statusFilter: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onAddOutlet: () => void;
  onAddManager: () => void;
}

export default function OutletToolbar({
  search,
  statusFilter,
  onSearchChange,
  onStatusChange,
  onAddOutlet,
  onAddManager,
}: OutletToolbarProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Outlets</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your retail outlets and assigned managers.
        </p>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          onClick={onAddManager}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <UserPlus size={17} />
          Create Manager
        </button>

        <button
          onClick={onAddOutlet}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Plus size={17} />
          Add Outlet
        </button>
      </div>

      <div className="hidden" />
    </div>
  );
}

export function OutletSearchFilters({
  search,
  statusFilter,
  onSearchChange,
  onStatusChange,
}: Pick<
  OutletToolbarProps,
  "search" | "statusFilter" | "onSearchChange" | "onStatusChange"
>) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <div className="relative">
        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search outlets or managers..."
          className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-64"
        />
      </div>

      <select
        value={statusFilter}
        onChange={(event) => onStatusChange(event.target.value)}
        className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500"
      >
        <option value="all">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
  );
}
