
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi } from "../../api/user.api";
import type { CreateManagerInput } from "../../types/user.types";

export function useCreateManager() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateManagerInput) =>
      userApi.createManager(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["managers"],
      });
    },
  });
}
