
import type { Outlet } from "./outlet.types";

export type UserRole = "owner" | "outlet_manager";

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  outlet: Outlet | null;
  status?: "active" | "inactive";
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  message: string;
  user: User;
}
