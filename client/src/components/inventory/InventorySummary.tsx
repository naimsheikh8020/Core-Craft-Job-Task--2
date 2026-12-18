
import { Boxes, Package, SlidersHorizontal, Truck } from "lucide-react";
import type { InventoryItem } from "../../types/inventory.types";
import { getStockStatus, formatNumber } from "../../utils/inventory.utils";
import SummaryCard from "./SummaryCard";

interface InventorySummaryProps {
  inventory: InventoryItem[];
}

export default function InventorySummary({
  inventory,
}: InventorySummaryProps) {
  const totalUnits = inventory.reduce(
    (total, item) => total + item.onHand,
    0,
  );

  const lowStockCount = inventory.filter(
    (item) => getStockStatus(item) === "low-stock",
  ).length;

  const outOfStockCount = inventory.filter(
    (item) => getStockStatus(item) === "out-of-stock",
  ).length;

  const totalIncoming = inventory.reduce(
    (total, item) => total + item.incoming,
    0,
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <SummaryCard
        title="Total units"
        value={formatNumber(totalUnits)}
        description="Physical stock across locations"
        icon={<Boxes size={20} />}
        iconClass="bg-indigo-50 text-indigo-600"
      />

      <SummaryCard
        title="Low stock"
        value={formatNumber(lowStockCount)}
        description="Variant-location records"
        icon={<Package size={20} />}
        iconClass="bg-amber-50 text-amber-600"
      />

      <SummaryCard
        title="Out of stock"
        value={formatNumber(outOfStockCount)}
        description="Variant-location records"
        icon={<SlidersHorizontal size={20} />}
        iconClass="bg-red-50 text-red-600"
      />

      <SummaryCard
        title="Stock in transit"
        value={formatNumber(totalIncoming)}
        description="Expected from dispatched transfers"
        icon={<Truck size={20} />}
        iconClass="bg-blue-50 text-blue-600"
      />
    </div>
  );
}
