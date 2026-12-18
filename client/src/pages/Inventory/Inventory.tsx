
import { useMemo, useState } from "react";
import { Clock3, Plus, RefreshCw, PackagePlus } from "lucide-react";

import { useAuthStore } from "../../store/auth.store";
import { useInventory } from "../../hooks/inventory/useInventory";
import { useStockMovements } from "../../hooks/inventory/useStockMovements";

import { AddProductModal } from "../../components/inventory/AddProductModal";
import { AddStockModal } from "../../components/inventory/AddStockModal";
import InventorySummary from "../../components/inventory/InventorySummary";
import InventoryFilters from "../../components/inventory/InventoryFilters";
import InventoryTable from "../../components/inventory/InventoryTable";
import StockMovementHistory from "../../components/inventory/StockMovementHistory";

import type { FilterOption } from "../../types/inventory.types";

export default function Inventory() {
  const user = useAuthStore((state) => state.user);

  const isOwner = user?.role === "owner";
  const assignedOutletId = user?.outlet?._id;

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("all");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");

  const [showMovements, setShowMovements] = useState(false);
  const [showAddStock, setShowAddStock] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);

  const {
    data: inventory = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useInventory();

  const {
    data: movements = [],
    isLoading: movementsLoading,
    isError: movementsError,
  } = useStockMovements(isOwner && showMovements);

  // Managers can only see their assigned outlet.
  const visibleInventory = useMemo(() => {
    if (isOwner) return inventory;

    if (!assignedOutletId) return [];

    return inventory.filter(
      (item) => item.locationId === assignedOutletId,
    );
  }, [inventory, isOwner, assignedOutletId]);

  // Location filters.
  const locations = useMemo<FilterOption[]>(() => {
    const uniqueLocations = new Map<string, string>();

    visibleInventory.forEach((item) => {
      uniqueLocations.set(item.locationId, item.locationName);
    });

    return [
      { value: "all", label: "All locations" },
      ...Array.from(uniqueLocations, ([value, label]) => ({
        value,
        label,
      })),
    ];
  }, [visibleInventory]);

  // Category filters.
  const categories = useMemo<FilterOption[]>(() => {
    const uniqueCategories = Array.from(
      new Set(visibleInventory.map((item) => item.category)),
    );

    return [
      { value: "all", label: "All categories" },
      ...uniqueCategories.map((value) => ({
        value,
        label: value,
      })),
    ];
  }, [visibleInventory]);

  // Search and filter inventory.
  const filteredInventory = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return visibleInventory.filter((item) => {
      const matchesSearch =
        !searchValue ||
        item.productName.toLowerCase().includes(searchValue) ||
        item.sku.toLowerCase().includes(searchValue) ||
        item.color.toLowerCase().includes(searchValue) ||
        item.size.toLowerCase().includes(searchValue);

      const matchesLocation =
        location === "all" || item.locationId === location;

      const matchesCategory =
        category === "all" || item.category === category;

      const matchesStatus =
        status === "all" || item.status === status;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [visibleInventory, search, location, category, status]);

  const hasActiveFilters =
    search.trim() !== "" ||
    location !== "all" ||
    category !== "all" ||
    status !== "all";

  function clearFilters() {
    setSearch("");
    setLocation("all");
    setCategory("all");
    setStatus("all");
  }

  // Manager without an assigned outlet.
  if (!isOwner && !assignedOutletId) {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
        <h2 className="text-lg font-semibold text-gray-900">
          No outlet assigned
        </h2>

        <p className="mt-2 max-w-sm text-sm text-gray-600">
          Contact your owner to assign an outlet before viewing inventory.
        </p>
      </div>
    );
  }

  // Loading state.
  if (isLoading) {
    return (
      <div className="flex min-h-72 items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <RefreshCw size={18} className="animate-spin" />
          Loading inventory...
        </div>
      </div>
    );
  }

  // Error state.
  if (isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <h2 className="font-semibold text-red-700">
          Unable to load inventory
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          {error instanceof Error
            ? error.message
            : "Something went wrong. Please try again."}
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Inventory
            </h1>

            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
              {visibleInventory.length} records
            </span>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Monitor stock levels across your warehouse and outlets.
          </p>
        </div>

        {/* Owner Actions */}
        {isOwner && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowMovements((previous) => !previous)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                showMovements
                  ? "border-blue-200 bg-blue-50 text-blue-700"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Clock3 size={17} />
              {showMovements ? "Hide movements" : "Stock movements"}
            </button>

            <button
              type="button"
              onClick={() => setShowAddProduct(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              <PackagePlus size={17} />
              Add Product
            </button>

            <button
              type="button"
              onClick={() => setShowAddStock(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Plus size={18} />
              Add Stock
            </button>
          </div>
        )}
      </div>

      {/* Inventory Summary */}
      <InventorySummary inventory={visibleInventory} />

      {/* Inventory Filters and Table */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <InventoryFilters
          search={search}
          location={location}
          category={category}
          status={status}
          locations={locations}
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
          totalRecords={visibleInventory.length}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />
      </section>

      {/* Stock Movement History */}
      {isOwner && showMovements && (
        <section>
          {movementsLoading ? (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
              Loading stock movements...
            </div>
          ) : movementsError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-600">
              Failed to load stock movements.
            </div>
          ) : (
            <StockMovementHistory
              movements={movements}
              onClose={() => setShowMovements(false)}
            />
          )}
        </section>
      )}

      {/* Add Product Modal */}
      {isOwner && showAddProduct && (
        <AddProductModal
          onClose={() => setShowAddProduct(false)}
        />
      )}

      {/* Add Stock Modal */}
      {isOwner && showAddStock && (
        <AddStockModal
          onClose={() => setShowAddStock(false)}
        />
      )}
    </div>
  );
}
