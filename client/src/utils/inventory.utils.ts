
import type { InventoryItem } from "../types/inventory.types";

export function getAvailableStock(item: InventoryItem): number {
  return Math.max(0, item.onHand - item.reserved);
}

export function getStockStatus(item: InventoryItem) {
  return item.status;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-BD").format(value);
}
