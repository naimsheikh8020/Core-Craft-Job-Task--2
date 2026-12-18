import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authApi } from "../../api/auth.api";
import { useAuthStore } from "../../store/auth.store";

export function useLogout() {
  const clearUser = useAuthStore((state) => state.clearUser);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,

    onSettled: () => {
      clearUser();
      queryClient.clear();
    },
  });
}