
import type {
  InventoryItem,
  StockStatus,
} from "../types/inventory.types";

export function getAvailableStock(item: InventoryItem): number {
  return Math.max(0, item.onHand - item.reserved);
}

export function getStockStatus(item: InventoryItem): StockStatus {
  const available = getAvailableStock(item);

  if (available === 0) return "out-of-stock";

  if (available <= item.reorderLevel) return "low-stock";

  return "in-stock";
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-BD").format(value);
}
