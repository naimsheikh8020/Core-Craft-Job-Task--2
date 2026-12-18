
import { api } from "./axios";
import type {
  Manager,
  CreateManagerInput,
  AssignOutletInput,
} from "../types/user.types";

export const userApi = {
  getManagers: async () => {
    const response = await api.get<{ managers: Manager[] }>(
      "/users",
    );
    return response.data.managers;
  },

  createManager: async (data: CreateManagerInput) => {
    const response = await api.post<{ manager: Manager }>(
      "/users",
      data,
    );
    return response.data.manager;
  },

  updateManagerStatus: async (
    id: string,
    status: "active" | "inactive",
  ) => {
    const response = await api.patch<{ manager: Manager }>(
      `/users/${id}/status`,
      { status },
    );
    return response.data.manager;
  },

  assignOutlet: async (
    id: string,
    data: AssignOutletInput,
  ) => {
    const response = await api.patch<{ manager: Manager }>(
      `/users/${id}/outlet`,
      data,
    );
    return response.data.manager;
  },
};
