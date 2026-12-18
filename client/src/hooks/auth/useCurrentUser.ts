
import { useQuery } from "@tanstack/react-query";
import { authApi } from "../../api/auth.api";
import { useAuthStore } from "../../store/auth.store";

export function useCurrentUser() {
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);
  const setInitialized = useAuthStore(
    (state) => state.setInitialized,
  );

  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: async () => {
      try {
        const user = await authApi.me();
        setUser(user);
        return user;
      } catch (error) {
        clearUser();
        throw error;
      } finally {
        setInitialized();
      }
    },
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}
