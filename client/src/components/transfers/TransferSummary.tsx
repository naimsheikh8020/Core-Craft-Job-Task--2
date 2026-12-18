import {
  ArrowLeftRight,
  Clock3,
  PackageCheck,
  TriangleAlert,
} from "lucide-react";

import type { StockTransfer } from "../../types/transfer.types";
import {
  formatNumber,
  getTotalInTransit,
  getTotalMissing,
  getTotalTransferred,
} from "../../utils/transfer.utils";

interface TransferSummaryProps {
  transfers: StockTransfer[];
}

export default function TransferSummary({
  transfers,
}: TransferSummaryProps) {
  const totalTransfers = transfers.length;
  const inTransit = transfers.filter(
    (transfer) => transfer.status === "in-transit",
  ).length;
  const totalTransferred = getTotalTransferred(transfers);
  const totalMissing = getTotalMissing(transfers);
  const totalInTransit = getTotalInTransit(transfers);

  const cards = [
    {
      title: "Total Transfers",
      value: formatNumber(totalTransfers),
      description: "All recorded transfers",
      icon: <ArrowLeftRight size={20} />,
      iconClass: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "In Transit",
      value: formatNumber(inTransit),
      description: `${formatNumber(totalInTransit)} units on the way`,
      icon: <Clock3 size={20} />,
      iconClass: "bg-blue-50 text-blue-600",
    },
    {
      title: "Units Transferred",
      value: formatNumber(totalTransferred),
      description: "Units dispatched",
      icon: <PackageCheck size={20} />,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Missing Units",
      value: formatNumber(totalMissing),
      description: "Reported transfer shortages",
      icon: <TriangleAlert size={20} />,
      iconClass: "bg-red-50 text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl border border-slate-200 bg-white p-5"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                {card.title}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {card.value}
              </h3>
            </div>

            <div className={`rounded-lg p-3 ${card.iconClass}`}>
              {card.icon}
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-500">{card.description}</p>
        </div>
      ))}
    </div>
  );
}