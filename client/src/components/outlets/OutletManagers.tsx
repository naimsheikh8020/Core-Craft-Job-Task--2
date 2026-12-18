
import { Plus, Power, UserRound } from "lucide-react";

import type { OutletManager } from "../../types/outlet.types";

interface OutletManagersProps {
  managers: OutletManager[];
  onAdd: () => void;
  onToggleStatus: (manager: OutletManager) => void;
}

export default function OutletManagers({
  managers,
  onAdd,
  onToggleStatus,
}: OutletManagersProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 p-5">
        <div>
          <h2 className="font-semibold text-slate-900">
            Outlet Managers
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage manager accounts and their outlet assignments.
          </p>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <Plus size={16} />
          Add Manager
        </button>
      </div>

      <div className="divide-y divide-slate-100">
        {managers.map((manager) => (
          <div
            key={manager._id}
            className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                <UserRound size={19} />
              </div>

              <div>
                <p className="font-semibold text-slate-900">
                  {manager.fullName}
                </p>
                <p className="text-sm text-slate-500">
                  {manager.email}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {manager.outlet
                    ? `Assigned to ${manager.outlet.name}`
                    : "Not assigned to an outlet"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  manager.status === "active"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {manager.status}
              </span>

              <button
                type="button"
                onClick={() => onToggleStatus(manager)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <Power size={14} />
                {manager.status === "active" ? "Deactivate" : "Activate"}
              </button>
            </div>
          </div>
        ))}

        {managers.length === 0 && (
          <div className="p-10 text-center">
            <UserRound className="mx-auto text-slate-300" size={30} />
            <p className="mt-2 text-sm font-medium text-slate-700">
              No managers yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Create a manager account to assign to an outlet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
