
export interface Outlet {
  _id: string;
  name: string;
  code: string;
  address: string;
  contactNumber: string | null;
  status: "active" | "inactive";
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateOutletInput {
  name: string;
  code: string;
  address: string;
  contactNumber?: string;
}

export interface OutletManager {
  _id: string;
  fullName: string;
  email: string;
  role: "owner" | "outlet_manager";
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
