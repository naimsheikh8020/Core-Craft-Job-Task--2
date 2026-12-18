
import { Navigate, Route, Routes } from "react-router-dom";

import { ProtectedRoute } from "./ProtectedRoute";

import { AuthLayout } from "../layouts/AuthLayout";
import { DashboardLayout } from "../layouts/DashboardLayout";

import { Login } from "../pages/Auth/Login";
import { OwnerDashboard } from "../pages/Dashboard/OwnerDashboard";
import { OutletDashboard } from "../pages/Dashboard/OutletDashboard";
import Products from "../pages/Products/Products";
import Inventory from "../pages/Inventory/Inventory";
import Transfers from "../pages/Transfers/Transfers";
import Sales from "../pages/Sales/Sales";
import { Returns } from "../pages/Returns/Returns";
import Outlets from "../pages/Outlets/Outlets";
import ErrorPage from "../pages/Error/ErrorPage";

import { useAuthStore } from "../store/auth.store";
import type { UserRole } from "../types/auth.types";

function DashboardRedirect() {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to="/dashboard" replace />;
}

function RoleDashboard() {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return user.role === "owner" ? (
    <OwnerDashboard />
  ) : (
    <OutletDashboard />
  );
}

function RoleRoute({
  roles,
  children,
}: {
  roles: UserRole[];
  children: React.ReactNode;
}) {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Authentication */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Protected application */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<DashboardRedirect />} />

          <Route path="/dashboard" element={<RoleDashboard />} />

          <Route
            path="/products"
            element={
              <RoleRoute roles={["owner"]}>
                <Products />
              </RoleRoute>
            }
          />

          <Route path="/inventory" element={<Inventory />} />

          <Route path="/transfers" element={<Transfers />} />

          <Route path="/sales" element={<Sales />} />

          <Route path="/returns" element={<Returns />} />

          <Route
            path="/outlets"
            element={
              <RoleRoute roles={["owner"]}>
                <Outlets />
              </RoleRoute>
            }
          />
        </Route>
      </Route>

      {/* 404 Error Page */}
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
}
