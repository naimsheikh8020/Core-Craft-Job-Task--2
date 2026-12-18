import type { Outlet, OutletManager } from "../types/outlet.types";

export const initialManagers: OutletManager[] = [
  {
    id: "manager-1",
    name: "Rahim Ahmed",
    email: "rahim@example.com",
    password: "demo123",
    role: "outlet_manager",
    outletId: "outlet-1",
    status: "active",
  },
  {
    id: "manager-2",
    name: "Karim Hasan",
    email: "karim@example.com",
    password: "demo123",
    role: "outlet_manager",
    outletId: "outlet-2",
    status: "active",
  },
  {
    id: "manager-3",
    name: "Sakib Hossain",
    email: "sakib@example.com",
    password: "demo123",
    role: "outlet_manager",
    outletId: "outlet-3",
    status: "active",
  },
];

export const initialOutlets: Outlet[] = [
  {
    id: "outlet-1",
    name: "Dhanmondi Outlet",
    code: "OUT-001",
    address: "Dhanmondi, Dhaka",
    phone: "01700000001",
    status: "active",
    managerId: "manager-1",
    createdAt: "2026-01-10",
  },
  {
    id: "outlet-2",
    name: "Uttara Outlet",
    code: "OUT-002",
    address: "Uttara, Dhaka",
    phone: "01700000002",
    status: "active",
    managerId: "manager-2",
    createdAt: "2026-02-15",
  },
  {
    id: "outlet-3",
    name: "Mirpur Outlet",
    code: "OUT-003",
    address: "Mirpur, Dhaka",
    phone: "01700000003",
    status: "active",
    managerId: "manager-3",
    createdAt: "2026-03-20",
  },
];