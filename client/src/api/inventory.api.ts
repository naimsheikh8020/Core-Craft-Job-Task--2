
import { api } from "./axios";
import type {
  InventoryItem,
  StockMovement,
  StockMovementType,
} from "../types/inventory.types";

interface InventoryResponse {
  message?: string;
  inventory: InventoryItem[];
}

interface StockMovementResponse {
  message?: string;
  movements: Array<{
    id: string;
    productName: string;
    location: string;
    type: StockMovementType;
    quantity: number;
    referenceType: string;
    referenceId: string | null;
    performedBy: string;
    note: string;
    createdAt: string;
  }>;
}

function formatMovement(
  movement: StockMovementResponse["movements"][number],
): StockMovement {
  return {
    id: movement.id,
    type: movement.type,
    description: `${movement.productName} — ${movement.type.replaceAll("_", " ")}`,
    reference: movement.referenceId
      ? `${movement.referenceType}: ${movement.referenceId}`
      : movement.note,
    location: movement.location,
    quantity: movement.quantity,
    date: new Date(movement.createdAt).toLocaleString(),
  };
}

export const inventoryApi = {
  getAll: async (): Promise<InventoryItem[]> => {
    const { data } = await api.get<InventoryResponse>("/inventory");
    return data.inventory;
  },

  getMovements: async (): Promise<StockMovement[]> => {
    const { data } =
      await api.get<StockMovementResponse>("/inventory/movements");

    return data.movements.map(formatMovement);
  },
};
