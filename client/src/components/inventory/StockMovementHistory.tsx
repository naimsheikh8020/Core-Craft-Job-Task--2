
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
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 p-4">
        <div>
          <h2 className="font-semibold text-slate-900">
            Recent stock movements
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Recent inventory activity across locations.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Close stock movements"
        >
          <X size={18} />
        </button>
      </div>

      <div className="divide-y divide-slate-100">
        {movements.map((movement) => (
          <MovementRow key={movement.id} movement={movement} />
        ))}
      </div>
    </div>
  );
}

function MovementRow({
  movement,
}: {
  movement: StockMovement;
}) {
  const isIncoming =
    movement.type === "transfer-in" || movement.type === "return";

  const isOutgoing =
    movement.type === "transfer-out" || movement.type === "sale";

  const icon =
    movement.type === "transfer-in" ? (
      <ArrowDownLeft size={17} />
    ) : movement.type === "transfer-out" ? (
      <ArrowUpRight size={17} />
    ) : movement.type === "sale" ? (
      <Package size={17} />
    ) : (
      <ArrowDownLeft size={17} />
    );

  const iconClass = isIncoming
    ? "bg-emerald-50 text-emerald-600"
    : "bg-amber-50 text-amber-600";

  return (
    <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className={`rounded-lg p-2.5 ${iconClass}`}>
          {icon}
        </div>

        <div>
          <p className="text-sm font-medium text-slate-800">
            {movement.description}
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span>{movement.reference}</span>
            <span>•</span>
            <span>{movement.location}</span>
            <span>•</span>
            <span>{movement.date}</span>
          </div>
        </div>
      </div>

      <div
        className={`text-sm font-semibold tabular-nums ${
          isIncoming
            ? "text-emerald-600"
            : isOutgoing
              ? "text-amber-600"
              : "text-slate-600"
        }`}
      >
        {isIncoming ? "+" : "-"}
        {movement.quantity} units
      </div>
    </div>
  );
}
