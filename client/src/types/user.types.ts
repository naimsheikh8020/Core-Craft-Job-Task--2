
import type { Outlet } from "./outlet.types";
import type { UserRole } from "./auth.types";

export interface Manager {
  _id: string;
  fullName: string;
  email: string;
  role: UserRole;
  outlet: Outlet | null;
  status: "active" | "inactive";
  createdAt?: string;
}

export interface CreateManagerInput {
  fullName: string;
  email: string;
  password: string;
  outletId?: string;
}

export interface AssignOutletInput {
  outletId: string;
}
