import type { StockTransfer, TransferStatus } from "../types/transfer.types";

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-BD").format(value);
}

export function formatDate(date?: string): string {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function getTransferStatusLabel(status: TransferStatus): string {
  const labels: Record<TransferStatus, string> = {
    draft: "Draft",
    "in-transit": "In Transit",
    received: "Received",
    partial: "Partially Received",
    discrepancy: "Discrepancy",
  };

  return labels[status];
}

export function getTotalTransferred(transfers: StockTransfer[]): number {
  return transfers
    .filter((transfer) => transfer.status !== "draft")
    .reduce((total, transfer) => total + transfer.quantity, 0);
}

export function getTotalInTransit(transfers: StockTransfer[]): number {
  return transfers
    .filter((transfer) => transfer.status === "in-transit")
    .reduce((total, transfer) => total + transfer.quantity, 0);
}

export function getTotalMissing(transfers: StockTransfer[]): number {
  return transfers.reduce(
    (total, transfer) => total + transfer.missingQuantity,
    0,
  );
}