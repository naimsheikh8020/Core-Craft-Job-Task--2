
import type { LucideIcon } from "lucide-react";
import { Card } from "./Card";
import { cn } from "../../lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  icon: LucideIcon;
  trend?: "up" | "down";
}

export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  trend = "up",
}: StatCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            {value}
          </h3>
          {change && (
            <p
              className={cn(
                "mt-2 text-xs font-medium",
                trend === "up" ? "text-emerald-600" : "text-red-600",
              )}
            >
              {change}
            </p>
          )}
        </div>

        <div className="rounded-lg bg-slate-100 p-3">
          <Icon className="h-5 w-5 text-slate-700" />
        </div>
      </div>
    </Card>
  );
}
