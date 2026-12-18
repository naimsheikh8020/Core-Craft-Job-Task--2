import { ArrowDownLeft, ArrowUpRight, RefreshCcw } from "lucide-react";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";

const activities = [
  {
    id: 1,
    title: "New sale completed",
    subtitle: "Order #ORD-1024",
    time: "10 minutes ago",
    amount: "+৳4,500",
    type: "sale",
  },
  {
    id: 2,
    title: "Stock transfer initiated",
    subtitle: "Dhanmondi to Gulshan",
    time: "35 minutes ago",
    amount: "24 items",
    type: "transfer",
  },
  {
    id: 3,
    title: "Product returned",
    subtitle: "Order #ORD-1019",
    time: "1 hour ago",
    amount: "৳1,200",
    type: "return",
  },
];

export function RecentActivity() {
  return (
    <Card className="p-5">
      <div className="mb-5">
        <h3 className="font-semibold text-slate-900">Recent Activity</h3>
        <p className="mt-1 text-sm text-slate-500">
          Latest operations across your business
        </p>
      </div>

      <div className="space-y-5">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-3">
            <div className="rounded-lg bg-slate-100 p-2.5">
              {activity.type === "sale" && (
                <ArrowUpRight className="h-4 w-4 text-emerald-600" />
              )}
              {activity.type === "transfer" && (
                <ArrowDownLeft className="h-4 w-4 text-blue-600" />
              )}
              {activity.type === "return" && (
                <RefreshCcw className="h-4 w-4 text-amber-600" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-800">
                {activity.title}
              </p>
              <p className="text-xs text-slate-500">
                {activity.subtitle}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {activity.time}
              </p>
            </div>

            <Badge variant="default">{activity.amount}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}