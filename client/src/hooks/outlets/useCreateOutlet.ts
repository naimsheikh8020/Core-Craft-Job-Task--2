
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { outletApi } from "../../api/outlet.api";
import type { CreateOutletInput } from "../../types/outlet.types";

export function useCreateOutlet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateOutletInput) =>
      outletApi.create(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["outlets"],
      });
    },
  });
}
