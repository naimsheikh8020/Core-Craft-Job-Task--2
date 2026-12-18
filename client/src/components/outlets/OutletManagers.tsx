
import { Plus, Trash2, UserRound } from "lucide-react";
import type { Outlet, OutletManager } from "../../types/outlet.types";

interface OutletManagersProps {
  managers: OutletManager[];
  outlets: Outlet[];
  onAdd: () => void;
  onDelete: (manager: OutletManager) => void;
}

export default function OutletManagers({
  managers,
  outlets,
  onAdd,
  onDelete,
}: OutletManagersProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 p-5">
        <div>
          <h2 className="font-semibold text-slate-900">Outlet Managers</h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage manager accounts and their outlet assignments.
          </p>
        </div>

        <button
          onClick={onAdd}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <Plus size={16} />
          Add Manager
        </button>
      </div>

      <div className="divide-y divide-slate-100">
        {managers.map((manager) => {
          const assignedOutlet = outlets.find(
            (outlet) => outlet.id === manager.outletId,
          );

          return (
            <div
              key={manager.id}
              className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <UserRound size={19} />
                </div>

                <div>
                  <p className="font-semibold text-slate-900">
                    {manager.name}
                  </p>
                  <p className="text-sm text-slate-500">{manager.email}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {assignedOutlet
                      ? `Assigned to ${assignedOutlet.name}`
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
                  onClick={() => onDelete(manager)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </div>
          );
        })}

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
