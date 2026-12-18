
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi } from "../../api/user.api";

export function useUpdateManagerStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      managerId,
      status,
    }: {
      managerId: string;
      status: "active" | "inactive";
    }) => userApi.updateManagerStatus(managerId, status),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["managers"],
      });
    },
  });
}
