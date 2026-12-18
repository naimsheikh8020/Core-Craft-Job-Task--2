import { useQuery } from "@tanstack/react-query";
import { outletApi } from "../../api/outlet.api";

export function useOutletStats() {
  return useQuery({
    queryKey: ["outlets", "stats"],
    queryFn: outletApi.getStats,
  });
}