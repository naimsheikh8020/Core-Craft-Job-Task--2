
import { useQuery } from "@tanstack/react-query";
import { inventoryApi } from "../../api/inventory.api";

export function useStockMovements(enabled = true) {
  return useQuery({
    queryKey: ["inventory", "movements"],
    queryFn: inventoryApi.getMovements,
    enabled,
  });
}
