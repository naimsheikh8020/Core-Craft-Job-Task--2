import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { authApi } from "../../api/auth.api";
import { useAuthStore } from "../../store/auth.store";
import type { AuthResponse, LoginInput } from "../../types/auth.types";

interface ApiError {
  message: string;
}

export function useLogin() {
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation<AuthResponse, AxiosError<ApiError>, LoginInput>({
    mutationFn: authApi.login,

    onSuccess: (data) => {
      setUser(data.user);
    },
  });
}