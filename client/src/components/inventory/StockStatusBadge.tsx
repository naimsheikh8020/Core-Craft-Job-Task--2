
import type { StockStatus } from "../../types/inventory.types";

interface StockStatusBadgeProps {
  status: StockStatus;
}

const styles: Record<StockStatus, string> = {
  "in-stock": "bg-emerald-50 text-emerald-700",
  "low-stock": "bg-amber-50 text-amber-700",
  "out-of-stock": "bg-red-50 text-red-700",
};

const labels: Record<StockStatus, string> = {
  "in-stock": "In stock",
  "low-stock": "Low stock",
  "out-of-stock": "Out of stock",
};

export default function StockStatusBadge({
  status,
}: StockStatusBadgeProps) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}
