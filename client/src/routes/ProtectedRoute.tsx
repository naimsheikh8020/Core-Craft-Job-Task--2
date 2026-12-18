
// import { Navigate, Outlet } from "react-router-dom";
// import { useAuthStore } from "../store/auth.store";
// import type { UserRole } from "../types/auth.types";

// interface ProtectedRouteProps {
//   allowedRoles?: UserRole[];
// }

// export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
//   const user = useAuthStore((state) => state.user);

//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   if (allowedRoles && !allowedRoles.includes(user.role)) {
//     return <Navigate to="/dashboard" replace />;
//   }

//   return <Outlet />;
// }

import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";

export function ProtectedRoute() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated,
  );

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
