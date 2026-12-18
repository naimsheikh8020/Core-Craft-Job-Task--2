
import { Check, Store, Users } from "lucide-react";

interface OutletSummaryProps {
  totalOutlets: number;
  activeOutlets: number;
  totalManagers: number;
}

export default function OutletSummary({
  totalOutlets,
  activeOutlets,
  totalManagers,
}: OutletSummaryProps) {
  const cards = [
    {
      label: "Total Outlets",
      value: totalOutlets,
      icon: Store,
      iconStyle: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Active Outlets",
      value: activeOutlets,
      icon: Check,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Total Managers",
      value: totalManagers,
      icon: Users,
      iconStyle: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map(({ label, value, icon: Icon, iconStyle }) => (
        <div
          key={label}
          className="rounded-xl border border-slate-200 bg-white p-5"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <div className={`rounded-lg p-2.5 ${iconStyle}`}>
              <Icon size={21} />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{value}</p>
        </div>
      ))}
    </div>
  );
}
