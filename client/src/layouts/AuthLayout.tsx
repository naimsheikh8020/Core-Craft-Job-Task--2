import { Outlet } from "react-router-dom";
import { Store } from "lucide-react";

export function AuthLayout() {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-12">
        <Outlet />
      </div>

      <div className="hidden flex-col justify-between bg-slate-950 p-12 text-white lg:flex">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-white p-2 text-slate-950">
            <Store className="h-6 w-6" />
          </div>
          <span className="text-xl font-semibold">RetailFlow</span>
        </div>

        <div className="max-w-lg">
          <h1 className="text-4xl font-semibold leading-tight">
            Manage your retail business from one place.
          </h1>
          <p className="mt-5 leading-7 text-slate-400">
            Track inventory, manage outlets, monitor transfers, and keep your
            daily operations organized.
          </p>
        </div>

        <p className="text-sm text-slate-500">
          © 2026 RetailFlow. All rights reserved.
        </p>
      </div>
    </div>
  );
}