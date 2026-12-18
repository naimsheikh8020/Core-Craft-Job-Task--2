export type OutletStatus = "active" | "inactive";

export interface OutletManager {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "outlet_manager";
  outletId: string | null;
  status: "active" | "inactive";
}

export interface Outlet {
  id: string;
  name: string;
  code: string;
  address: string;
  phone: string;
  status: OutletStatus;
  managerId: string | null;
  createdAt: string;
}

export interface CreateOutletInput {
  name: string;
  code: string;
  address: string;
  phone: string;
  managerId: string;
}

export interface CreateManagerInput {
  name: string;
  email: string;
  password: string;
}