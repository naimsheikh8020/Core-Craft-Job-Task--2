
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi } from "../../api/user.api";
import type { AssignOutletInput } from "../../types/user.types";

export function useAssignManagerOutlet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      managerId,
      data,
    }: {
      managerId: string;
      data: AssignOutletInput;
    }) => userApi.assignOutlet(managerId, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["managers"],
      });
    },
  });
}
