
export type StockStatus = "in-stock" | "low-stock" | "out-of-stock";

export interface InventoryItem {
  id: string;
  productName: string;
  category: string;
  sku: string;
  size: string;
  color: string;
  locationId: string;
  locationName: string;
  locationType: "warehouse" | "outlet";
  onHand: number;
  reserved: number;
  incoming: number;
  reorderLevel: number;
}

export interface StockMovement {
  id: string;
  type: "transfer-in" | "transfer-out" | "sale" | "return";
  description: string;
  reference: string;
  location: string;
  quantity: number;
  date: string;
}

export interface FilterOption {
  value: string;
  label: string;
}
