
import { api } from "./axios";
import type {
  AuthResponse,
  LoginInput,
  User,
} from "../types/auth.types";

export const authApi = {
  login: async (data: LoginInput) => {
    const response = await api.post<AuthResponse>(
      "/auth/login",
      data,
    );
    return response.data;
  },

  me: async () => {
    const response = await api.get<{ user: User }>("/auth/me");
    return response.data.user;
  },

  refresh: async () => {
    const response = await api.post("/auth/refresh");
    return response.data;
  },

  logout: async () => {
    const response = await api.post("/auth/logout");
    return response.data;
  },
};
