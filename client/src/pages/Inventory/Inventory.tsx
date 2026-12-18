
import { useMemo, useState } from "react";
import { Clock3 } from "lucide-react";

import InventorySummary from "../../components/inventory/InventorySummary";
import InventoryFilters from "../../components/inventory/InventoryFilters";
import InventoryTable from "../../components/inventory/InventoryTable";
import StockMovementHistory from "../../components/inventory/StockMovementHistory";

import {
  initialInventory,
  locations,
  stockMovements,
} from "../../data/inventory.data";

export default function Inventory() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("all");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");

  const [showMovements, setShowMovements] = useState(false);

  const categories = useMemo(
    () =>
      Array.from(
        new Set(initialInventory.map((item) => item.category)),
      ).map((item) => ({
        value: item,
        label: item,
      })),
    [],
  );

  const filteredInventory = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return initialInventory.filter((item) => {
      const matchesSearch =
        !normalizedSearch ||
        item.productName.toLowerCase().includes(normalizedSearch) ||
        item.sku.toLowerCase().includes(normalizedSearch) ||
        item.color.toLowerCase().includes(normalizedSearch);

      const matchesLocation =
        location === "all" || item.locationId === location;

      const matchesCategory =
        category === "all" || item.category === category;

      const available = Math.max(0, item.onHand - item.reserved);

      const itemStatus =
        available === 0
          ? "out-of-stock"
          : available <= item.reorderLevel
            ? "low-stock"
            : "in-stock";

      const matchesStatus =
        status === "all" || itemStatus === status;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [search, location, category, status]);

  const clearFilters = () => {
    setSearch("");
    setLocation("all");
    setCategory("all");
    setStatus("all");
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    location !== "all" ||
    category !== "all" ||
    status !== "all";

  const locationOptions = locations.map((item) => ({
    value: item.id,
    label: item.name,
  }));

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Inventory
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor stock levels across your warehouse and outlets.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowMovements((current) => !current)}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <Clock3 size={17} />
          {showMovements ? "Hide movements" : "Stock movements"}
        </button>
      </div>

      {/* Summary */}
      <InventorySummary inventory={initialInventory} />

      {/* Inventory table and filters */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <InventoryFilters
          search={search}
          location={location}
          category={category}
          status={status}
          locations={locationOptions}
          categories={categories}
          onSearchChange={setSearch}
          onLocationChange={setLocation}
          onCategoryChange={setCategory}
          onStatusChange={setStatus}
          onClear={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />

        <InventoryTable
          inventory={filteredInventory}
          totalRecords={initialInventory.length}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />
      </div>

      {/* Stock movement history */}
      {showMovements && (
        <StockMovementHistory
          movements={stockMovements}
          onClose={() => setShowMovements(false)}
        />
      )}
    </div>
  );
}
