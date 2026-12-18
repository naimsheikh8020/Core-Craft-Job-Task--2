
import { useQuery } from "@tanstack/react-query";
import { userApi } from "../../api/user.api";

export function useManagers() {
  return useQuery({
    queryKey: ["managers"],
    queryFn: userApi.getManagers,
  });
}
