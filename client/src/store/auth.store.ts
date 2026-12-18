
import { create } from "zustand";
import type {
  AuthState,
  LoginCredentials,
  User,
} from "../types/auth.types";

interface AuthStore extends AuthState {
  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
}

const demoUsers: (User & { password: string })[] = [
  {
    id: "user-001",
    name: "Naim Sheikh",
    email: "owner@retail.com",
    password: "password123",
    role: "owner",
  },
  {
    id: "user-002",
    name: "Outlet Manager",
    email: "manager@retail.com",
    password: "password123",
    role: "outlet_manager",
    outlet: {
      id: "outlet-001",
      name: "Dhanmondi Outlet",
      address: "Dhanmondi, Dhaka",
    },
  },
];

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,

  login: async ({ email, password }) => {
    const matchedUser = demoUsers.find(
      (user) =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.password === password,
    );

    if (!matchedUser) return false;

    const { password: _, ...user } = matchedUser;

    set({
      user,
      isAuthenticated: true,
    });

    return true;
  },

  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
    });
  },
}));
