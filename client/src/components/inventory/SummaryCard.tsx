
import type { ReactNode } from "react";

interface SummaryCardProps {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
  iconClass: string;
}

export default function SummaryCard({
  title,
  value,
  description,
  icon,
  iconClass,
}: SummaryCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`rounded-lg p-2.5 ${iconClass}`}>
          {icon}
        </div>
      </div>

      <p className="mt-3 text-2xl font-bold text-slate-900">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}
