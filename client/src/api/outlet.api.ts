import { api } from "./axios";
import type { Outlet, CreateOutletInput } from "../types/outlet.types";

export const outletApi = {
  getAll: async () => {
    const response = await api.get<{ outlets: Outlet[] }>("/outlets");
    return response.data.outlets;
  },

  create: async (data: CreateOutletInput) => {
    const response = await api.post<{ outlet: Outlet }>("/outlets", data);
    return response.data.outlet;
  },
  getStats: async () => {
    const { data } = await api.get("/outlets/stats");
    return data.stats;
  },
  updateStatus: async (id: string, status: "active" | "inactive") => {
    const { data } = await api.patch(`/outlets/${id}/status`, {
      status,
    });

    return data.outlet;
  },
};
