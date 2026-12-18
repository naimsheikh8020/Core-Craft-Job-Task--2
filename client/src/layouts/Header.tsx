import { Bell, Menu, Search, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "../store/auth.store";
import { useUIStore } from "../store/ui.store";
import { useLogout } from "../hooks/auth/useLogout";

export function Header() {
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  const toggleMobileSidebar = useUIStore(
    (state) => state.toggleMobileSidebar,
  );

  const navigate = useNavigate();

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSettled: () => {
        navigate("/login", { replace: true });
      },
    });
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleMobileSidebar}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="hidden w-72 items-center gap-2 rounded-lg border border-slate-200 px-3 md:flex">
          <Search size={17} className="text-slate-400" />
          <input
            type="search"
            placeholder="Search anything..."
            className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-slate-800">
            {user?.fullName || "User"}
          </p>

          <p className="text-xs capitalize text-slate-500">
            {user?.role?.replace("_", " ") || "Unknown role"}
          </p>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
          {user?.fullName?.charAt(0).toUpperCase() || "U"}
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={logout.isPending}
          title="Logout"
          aria-label="Logout"
          className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}