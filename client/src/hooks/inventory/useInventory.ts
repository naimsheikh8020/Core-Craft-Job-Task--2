import { useQuery } from "@tanstack/react-query";
import { inventoryApi } from "../../api/inventory.api";

export function useInventory() {
  return useQuery({
    queryKey: ["inventory"],
    queryFn: inventoryApi.getAll,
  });
}