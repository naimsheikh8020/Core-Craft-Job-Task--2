export type TransferStatus =
  | "draft"
  | "in-transit"
  | "received"
  | "partial"
  | "discrepancy";

export interface TransferLocation {
  id: string;
  name: string;
  type: "warehouse" | "outlet";
}

export interface TransferProduct {
  id: string;
  name: string;
  sku: string;
  size: string;
  color: string;
}

export interface StockTransfer {
  id: string;
  reference: string;
  product: TransferProduct;
  fromLocationId: string;
  fromLocation: string;
  toLocationId: string;
  toLocation: string;
  quantity: number;
  receivedQuantity: number;
  missingQuantity: number;
  status: TransferStatus;
  note: string;
  createdAt: string;
  dispatchedAt?: string;
  receivedAt?: string;
}

export interface CreateTransferInput {
  productId: string;
  fromLocationId: string;
  toLocationId: string;
  quantity: number;
  note: string;
}

export interface ReceiveTransferInput {
  receivedQuantity: number;
  note: string;
}