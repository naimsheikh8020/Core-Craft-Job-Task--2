
import { useCurrentUser } from "../../hooks/auth/useCurrentUser";

export function AuthInitializer() {
  useCurrentUser();

  return null;
}
