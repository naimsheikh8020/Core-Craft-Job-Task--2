
import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  AuthState,
  LoginCredentials,
  User,
} from "../types/auth.types";

import {
  initialManagers,
  initialOutlets,
} from "../data/outlets.data";

interface AuthStore extends AuthState {
  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
}

// Demo owner account
const ownerAccount = {
  id: "user-001",
  name: "Naim Sheikh",
  email: "owner@retail.com",
  password: "password123",
  role: "owner" as const,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: async ({ email, password }: LoginCredentials) => {
        const normalizedEmail = email.trim().toLowerCase();

        // 1. Check owner login
        if (
          normalizedEmail === ownerAccount.email &&
          password === ownerAccount.password
        ) {
          const owner: User = {
            id: ownerAccount.id,
            name: ownerAccount.name,
            email: ownerAccount.email,
            role: "owner",
          };

          set({
            user: owner,
            isAuthenticated: true,
          });

          return true;
        }

        // 2. Find an active outlet manager
        const manager = initialManagers.find(
          (item) =>
            item.email.trim().toLowerCase() === normalizedEmail &&
            item.password === password &&
            item.status === "active",
        );

        if (!manager) {
          return false;
        }

        // 3. Find the manager's assigned outlet
        const assignedOutlet = initialOutlets.find(
          (outlet) =>
            outlet.id === manager.outletId &&
            outlet.status === "active",
        );

        if (!assignedOutlet) {
          return false;
        }

        // 4. Create authenticated user with assigned outlet
        const authenticatedUser: User = {
          id: manager.id,
          name: manager.name,
          email: manager.email,
          role: "outlet_manager",
          outlet: {
            id: assignedOutlet.id,
            name: assignedOutlet.name,
            address: assignedOutlet.address,
          },
        };

        set({
          user: authenticatedUser,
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
    }),
    {
      name: "retailflow-auth",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
