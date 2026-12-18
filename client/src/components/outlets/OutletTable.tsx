
import {
  MapPin,
  Phone,
  Pencil,
  Trash2,
  Power,
  UserPlus,
} from "lucide-react";

import type { Outlet, OutletManager } from "../../types/outlet.types";

interface OutletTableProps {
  outlets: Outlet[];
  managers: OutletManager[];
  onEdit: (outlet: Outlet) => void;
  onDelete: (outlet: Outlet) => void;
  onToggleStatus: (outlet: Outlet) => void;
  onAssignManager: (outletId: string, managerId: string) => void;
  onCreateManager: (outletId: string) => void;
}

export default function OutletTable({
  outlets,
  managers,
  onEdit,
  onDelete,
  onToggleStatus,
  onAssignManager,
  onCreateManager,
}: OutletTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-5">
        <h2 className="font-semibold text-slate-900">Outlet Locations</h2>
        <p className="mt-1 text-sm text-slate-500">
          Manage outlet information and manager assignments.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3 font-semibold">Outlet</th>
              <th className="px-5 py-3 font-semibold">Location</th>
              <th className="px-5 py-3 font-semibold">Manager</th>
              <th className="px-5 py-3 font-semibold">Contact</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {outlets.map((outlet) => {
              const manager = managers.find(
                (item) => item.id === outlet.managerId,
              );

              const assignableManagers = managers.filter(
                (item) =>
                  item.status === "active" &&
                  (item.outletId === null || item.id === outlet.managerId),
              );

              return (
                <tr key={outlet.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">
                      {outlet.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {outlet.code}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <MapPin size={15} className="shrink-0 text-slate-400" />
                      {outlet.address}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-800">
                      {manager?.name ?? "No manager assigned"}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {manager?.email ?? "Assign a manager below"}
                    </p>

                    <select
                      value={outlet.managerId ?? ""}
                      onChange={(event) =>
                        onAssignManager(outlet.id, event.target.value)
                      }
                      className="mt-2 max-w-[190px] rounded-md border border-slate-200 px-2 py-1.5 text-xs text-slate-600 outline-none focus:border-indigo-500"
                    >
                      <option value="">Unassign manager</option>
                      {assignableManagers.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Phone size={14} className="text-slate-400" />
                      {outlet.phone || "—"}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        outlet.status === "active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {outlet.status === "active" ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-1">
                      {!manager && (
                        <button
                          title="Create manager for this outlet"
                          onClick={() => onCreateManager(outlet.id)}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
                        >
                          <UserPlus size={16} />
                        </button>
                      )}

                      <button
                        title="Edit outlet"
                        onClick={() => onEdit(outlet)}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title={
                          outlet.status === "active"
                            ? "Deactivate outlet"
                            : "Activate outlet"
                        }
                        onClick={() => onToggleStatus(outlet)}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-amber-50 hover:text-amber-600"
                      >
                        <Power size={16} />
                      </button>

                      <button
                        title="Delete outlet"
                        onClick={() => onDelete(outlet)}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {outlets.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-sm text-slate-500"
                >
                  No outlets found. Try changing your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
