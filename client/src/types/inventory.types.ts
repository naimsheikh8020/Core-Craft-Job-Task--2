
export type StockStatus = "in-stock" | "low-stock" | "out-of-stock";

export interface InventoryItem {
  id: string;
  productId: string;
  productName: string;
  category: string;

  variantId: string;
  variant: string;
  sku: string;
  size: string;
  color: string;

  locationId: string;
  locationName: string;
  locationCode: string;
  locationType: "warehouse" | "outlet";

  onHand: number;
  reserved: number;
  available: number;
  incoming: number;
  reorderLevel: number;
  status: StockStatus;
}

export type StockMovementType =
  | "sale"
  | "return"
  | "transfer_dispatch"
  | "transfer_receive"
  | "adjustment";

export interface StockMovement {
  id: string;
  type: StockMovementType;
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
