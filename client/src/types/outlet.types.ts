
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
