import {
  LayoutDashboard,
  Package,
  Boxes,
  Truck,
  ShoppingCart,
  RotateCcw,
  Store,
  // Users,
  ChartNoAxesCombined,
  Wallet,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import { useUIStore } from "../store/ui.store";
import { cn } from "../lib/utils";
import type { UserRole } from "../types/auth.types";

interface NavigationItem {
  label: string;
  path: string;
  icon: typeof LayoutDashboard;
  roles: UserRole[];
}

const navigation: NavigationItem[] = [
  {
    label: "Overview",
    path: "/dashboard",
    icon: LayoutDashboard,
    roles: ["owner", "outlet_manager"],
  },
  {
    label: "Products",
    path: "/products",
    icon: Package,
    roles: ["owner"],
  },
  {
    label: "Inventory",
    path: "/inventory",
    icon: Boxes,
    roles: ["owner", "outlet_manager"],
  },
  {
    label: "Transfers",
    path: "/transfers",
    icon: Truck,
    roles: ["owner", "outlet_manager"],
  },
  {
    label: "Sales",
    path: "/sales",
    icon: ShoppingCart,
    roles: ["owner", "outlet_manager"],
  },
  // {
  //   label: "Returns",
  //   path: "/returns",
  //   icon: RotateCcw,
  //   roles: [ "outlet_manager"],
  // },
  {
    label: "Outlets",
    path: "/outlets",
    icon: Store,
    roles: ["owner"],
  },
  // {
  //   label: "Users",
  //   path: "/users",
  //   icon: Users,
  //   roles: ["owner"],
  // },
  // {
  //   label: "Reports",
  //   path: "/reports",
  //   icon: ChartNoAxesCombined,
  //   roles: ["owner"],
  // },
  // {
  //   label: "Cash Closing",
  //   path: "/cash-closing",
  //   icon: Wallet,
  //   roles: ["outlet_manager"],
  // },
];

export function Sidebar() {
  const user = useAuthStore((state) => state.user);
  const isSidebarOpen = useUIStore((state) => state.isSidebarOpen);
  const isMobileSidebarOpen = useUIStore(
    (state) => state.isMobileSidebarOpen,
  );
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const closeMobileSidebar = useUIStore(
    (state) => state.closeMobileSidebar,
  );

  const items = navigation.filter((item) =>
    user ? item.roles.includes(user.role) : false,
  );

  return (
    <>
      {isMobileSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={closeMobileSidebar}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200 bg-white transition-all duration-200 lg:static lg:z-auto lg:translate-x-0",
          isSidebarOpen ? "w-64" : "w-20",
          isMobileSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white">
              <Store size={19} />
            </div>

            {isSidebarOpen && (
              <span className="whitespace-nowrap font-semibold text-slate-900">
                RetailFlow
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={closeMobileSidebar}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>

          <button
            type="button"
            onClick={toggleSidebar}
            className="hidden rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:block"
            aria-label="Toggle sidebar"
          >
            {isSidebarOpen ? (
              <PanelLeftClose size={18} />
            ) : (
              <PanelLeftOpen size={18} />
            )}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {items.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={closeMobileSidebar}
              title={!isSidebarOpen ? label : undefined}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                )
              }
            >
              <Icon size={19} className="shrink-0" />
              {isSidebarOpen && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {isSidebarOpen && (
          <div className="border-t border-slate-100 p-4">
            <p className="text-xs text-slate-400">RetailFlow</p>
            <p className="mt-1 text-xs text-slate-500">Version 1.0.0</p>
          </div>
        )}
      </aside>
    </>
  );
}