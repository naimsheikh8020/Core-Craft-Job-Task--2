
import { useMemo, useState, type ReactNode } from "react";
import {
  Boxes,
  ChevronDown,
  MapPin,
  MoreHorizontal,
  Plus,
  Search,
  SlidersHorizontal,
  Tag,
} from "lucide-react";
import { toast } from "sonner";

import AddProductModal from "../../components/products/AddProductModal";

import type {
  CreateProductInput,
  Product,
  Store,
} from "../../types/product.types";

// ---------------------------------------------
// Demo stores
// ---------------------------------------------

const stores: Store[] = [
  {
    id: "warehouse-1",
    name: "Main Warehouse",
    type: "warehouse",
  },
  {
    id: "outlet-1",
    name: "Dhanmondi Outlet",
    type: "outlet",
  },
  {
    id: "outlet-2",
    name: "Uttara Outlet",
    type: "outlet",
  },
  {
    id: "outlet-3",
    name: "Mirpur Outlet",
    type: "outlet",
  },
];

// ---------------------------------------------
// Demo products
// ---------------------------------------------

const initialProducts: Product[] = [
  {
    id: "1",
    name: "Premium Cotton T-Shirt",
    category: "T-Shirts",
    description: "Premium cotton everyday t-shirt.",
    storeIds: ["warehouse-1", "outlet-1", "outlet-2"],
    createdAt: "2026-12-15",
    variants: [
      {
        id: "v1",
        sku: "TS-BLK-M",
        size: "M",
        color: "Black",
        price: 850,
      },
      {
        id: "v2",
        sku: "TS-BLK-L",
        size: "L",
        color: "Black",
        price: 850,
      },
      {
        id: "v3",
        sku: "TS-WHT-M",
        size: "M",
        color: "White",
        price: 850,
      },
    ],
  },
  {
    id: "2",
    name: "Classic Oxford Shirt",
    category: "Shirts",
    description: "Classic formal Oxford shirt.",
    storeIds: ["warehouse-1", "outlet-1", "outlet-3"],
    createdAt: "2026-12-14",
    variants: [
      {
        id: "v4",
        sku: "SH-BLU-M",
        size: "M",
        color: "Blue",
        price: 1450,
      },
      {
        id: "v5",
        sku: "SH-WHT-L",
        size: "L",
        color: "White",
        price: 1450,
      },
    ],
  },
  {
    id: "3",
    name: "Slim Fit Denim Jeans",
    category: "Jeans",
    description: "Slim fit denim jeans.",
    storeIds: ["warehouse-1", "outlet-2"],
    createdAt: "2026-12-13",
    variants: [
      {
        id: "v6",
        sku: "JN-BLU-32",
        size: "32",
        color: "Blue",
        price: 2200,
      },
      {
        id: "v7",
        sku: "JN-BLK-34",
        size: "34",
        color: "Black",
        price: 2200,
      },
    ],
  },
  {
    id: "4",
    name: "Casual Hoodie",
    category: "Jackets",
    description: "Comfortable casual hoodie.",
    storeIds: ["warehouse-1", "outlet-3"],
    createdAt: "2026-12-12",
    variants: [
      {
        id: "v8",
        sku: "HD-GRY-L",
        size: "L",
        color: "Grey",
        price: 1850,
      },
    ],
  },
];

// ---------------------------------------------
// Helpers
// ---------------------------------------------

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(price);

// ---------------------------------------------
// Products page
// ---------------------------------------------

export default function Products() {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [store, setStore] = useState("all");

  const [isModalOpen, setIsModalOpen] = useState(false);

  // -------------------------------------------
  // Filter products
  // -------------------------------------------

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch) ||
        product.variants.some((variant) =>
          variant.sku.toLowerCase().includes(normalizedSearch),
        );

      const matchesCategory =
        category === "all" || product.category === category;

      const matchesStore =
        store === "all" || product.storeIds.includes(store);

      return matchesSearch && matchesCategory && matchesStore;
    });
  }, [products, search, category, store]);

  // -------------------------------------------
  // Statistics
  // -------------------------------------------

  const totalVariants = products.reduce(
    (total, product) => total + product.variants.length,
    0,
  );

  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))),
    [products],
  );

  // -------------------------------------------
  // Store names
  // -------------------------------------------

  const getStoreNames = (storeIds: string[]) =>
    stores
      .filter((item) => storeIds.includes(item.id))
      .map((item) => item.name);

  // -------------------------------------------
  // Create product
  // -------------------------------------------

  const handleAddProduct = (
    input: CreateProductInput,
  ): boolean => {
    const existingSkus = new Set(
      products.flatMap((product) =>
        product.variants.map((variant) =>
          variant.sku.trim().toLowerCase(),
        ),
      ),
    );

    const duplicateSku = input.variants.some((variant) =>
      existingSkus.has(variant.sku.trim().toLowerCase()),
    );

    if (duplicateSku) {
      toast.error("A variant with this SKU already exists.");
      return false;
    }

    const newProduct: Product = {
      id: crypto.randomUUID(),
      ...input,
      createdAt: new Date().toISOString(),
      variants: input.variants.map((variant) => ({
        ...variant,
        id: crypto.randomUUID(),
      })),
    };

    setProducts((current) => [newProduct, ...current]);

    toast.success("Product added successfully.");

    return true;
  };

  // -------------------------------------------
  // Clear filters
  // -------------------------------------------

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setStore("all");
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    category !== "all" ||
    store !== "all";

  // -------------------------------------------
  // Render
  // -------------------------------------------

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Products
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your products, categories, stores, and variants.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={18} />
          Add product
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard
          title="Total products"
          value={products.length.toString()}
          description="Unique products"
          icon={<Boxes size={20} />}
        />

        <SummaryCard
          title="Total variants"
          value={totalVariants.toString()}
          description="Size and color combinations"
          icon={<Tag size={20} />}
        />

        <SummaryCard
          title="Categories"
          value={categories.length.toString()}
          description="Product categories"
          icon={<SlidersHorizontal size={20} />}
        />
      </div>

      {/* Products table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* Table toolbar */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              All products
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {filteredProducts.length} products found
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
            {/* Search */}
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products or SKU..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-56"
              />
            </div>

            {/* Category filter */}
            <div className="relative">
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm text-slate-700 outline-none focus:border-indigo-500 sm:w-40"
              >
                <option value="all">All categories</option>

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            {/* Store filter */}
            <div className="relative">
              <select
                value={store}
                onChange={(event) => setStore(event.target.value)}
                className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm text-slate-700 outline-none focus:border-indigo-500 sm:w-48"
              >
                <option value="all">All stores</option>

                {stores.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        {filteredProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">
                    Product
                  </th>

                  <th className="px-5 py-3 font-semibold">
                    Category
                  </th>

                  <th className="px-5 py-3 font-semibold">
                    Variants
                  </th>

                  <th className="px-5 py-3 font-semibold">
                    Price range
                  </th>

                  <th className="px-5 py-3 font-semibold">
                    Stores
                  </th>

                  <th className="px-5 py-3 font-semibold">
                    Created
                  </th>

                  <th className="px-5 py-3 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map((product) => {
                  const prices = product.variants.map(
                    (variant) => variant.price,
                  );

                  const minPrice = Math.min(...prices);
                  const maxPrice = Math.max(...prices);

                  const productStores = getStoreNames(
                    product.storeIds,
                  );

                  return (
                    <tr
                      key={product.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      {/* Product */}
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-900">
                          {product.name}
                        </p>

                        <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                          {product.description || "No description"}
                        </p>
                      </td>

                      {/* Category */}
                      <td className="px-5 py-4">
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {product.category}
                        </span>
                      </td>

                      {/* Variants */}
                      <td className="px-5 py-4">
                        <span className="font-medium text-slate-800">
                          {product.variants.length}
                        </span>

                        <span className="ml-1 text-xs text-slate-500">
                          variants
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-5 py-4 text-sm font-medium text-slate-700">
                        {minPrice === maxPrice
                          ? formatPrice(minPrice)
                          : `${formatPrice(minPrice)} - ${formatPrice(maxPrice)}`}
                      </td>

                      {/* Stores */}
                      <td className="px-5 py-4">
                        <div className="flex max-w-[220px] flex-wrap gap-1.5">
                          {productStores.length > 0 ? (
                            productStores.map((storeName) => (
                              <span
                                key={storeName}
                                className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700"
                              >
                                <MapPin size={12} />
                                {storeName}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-slate-400">
                              No stores assigned
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Created */}
                      <td className="px-5 py-4 text-sm text-slate-500">
                        {new Date(
                          product.createdAt,
                        ).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          title="More actions"
                          onClick={() =>
                            toast.info(
                              "Product editing will be connected to the API next.",
                            )
                          }
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                        >
                          <MoreHorizontal size={19} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-3 rounded-full bg-slate-100 p-4 text-slate-400">
              <Boxes size={25} />
            </div>

            <h3 className="font-semibold text-slate-900">
              No products found
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Try another search or add a new product.
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-3 text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}

        {/* Table footer */}
        <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Showing {filteredProducts.length} of {products.length} products
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-left font-medium text-indigo-600 hover:text-indigo-700 sm:text-right"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Add product modal */}
      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddProduct}
        stores={stores}
      />
    </div>
  );
}

// ---------------------------------------------
// Summary card
// ---------------------------------------------

interface SummaryCardProps {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
}

function SummaryCard({
  title,
  value,
  description,
  icon,
}: SummaryCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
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
