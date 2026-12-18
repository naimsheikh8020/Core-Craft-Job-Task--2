
export type UserRole = "owner" | "outlet_manager";

export interface Outlet {
  id: string;
  name: string;
  address: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  outlet?: Outlet;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
