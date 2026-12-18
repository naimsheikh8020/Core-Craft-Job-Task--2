
import { useQuery } from "@tanstack/react-query";
import { outletApi } from "../../api/outlet.api";

export function useOutlets() {
  return useQuery({
    queryKey: ["outlets"],
    queryFn: outletApi.getAll,
  });
}
