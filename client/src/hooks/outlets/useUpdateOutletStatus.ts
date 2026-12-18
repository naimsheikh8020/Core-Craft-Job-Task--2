
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { outletApi } from "../../api/outlet.api";

interface UpdateOutletStatusInput {
  id: string;
  status: "active" | "inactive";
}

export function useUpdateOutletStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: UpdateOutletStatusInput) =>
      outletApi.updateStatus(id, status),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["outlets"] });
      queryClient.invalidateQueries({ queryKey: ["outlets", "stats"] });
    },
  });
}
