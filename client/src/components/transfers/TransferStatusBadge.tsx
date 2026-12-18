import type { TransferStatus } from "../../types/transfer.types";
import { getTransferStatusLabel } from "../../utils/transfer.utils";

interface TransferStatusBadgeProps {
  status: TransferStatus;
}

const statusStyles: Record<TransferStatus, string> = {
  draft: "bg-slate-100 text-slate-600",
  "in-transit": "bg-blue-50 text-blue-700",
  received: "bg-emerald-50 text-emerald-700",
  partial: "bg-amber-50 text-amber-700",
  discrepancy: "bg-red-50 text-red-700",
};

export default function TransferStatusBadge({
  status,
}: TransferStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {getTransferStatusLabel(status)}
    </span>
  );
}