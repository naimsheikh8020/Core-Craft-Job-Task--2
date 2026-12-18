
import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { X, PackagePlus } from "lucide-react";
import { api } from "../../api/axios";

interface ProductVariant {
  _id: string;
  sku: string;
  color: string;
  size: string;
}

interface Product {
  _id: string;
  name: string;
  category: string;
  status: "active" | "inactive";
  variants: ProductVariant[];
}

interface Outlet {
  _id: string;
  name: string;
  code: string;
  status: "active" | "inactive";
}

interface ProductResponse {
  products: Product[];
}

interface OutletResponse {
  outlets: Outlet[];
}

interface AddStockInput {
  productId: string;
  variantId: string;
  locationId: string;
  quantityChange: number;
  note: string;
}

interface AddStockModalProps {
  onClose: () => void;
}

export function AddStockModal({ onClose }: AddStockModalProps) {
  const queryClient = useQueryClient();

  const [productId, setProductId] = useState("");
  const [variantId, setVariantId] = useState("");
  const [locationId, setLocationId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");

  const { data: products = [], isLoading: productsLoading } = useQuery({
    queryKey: ["products", "active"],
    queryFn: async () => {
      const { data } = await api.get<ProductResponse>("/products", {
        params: { status: "active" },
      });

      return data.products;
    },
  });

  const { data: outlets = [], isLoading: outletsLoading } = useQuery({
    queryKey: ["outlets"],
    queryFn: async () => {
      const { data } = await api.get<OutletResponse>("/outlets");
      return data.outlets;
    },
  });

  const selectedProduct = products.find(
    (product) => product._id === productId,
  );

  const variants = selectedProduct?.variants ?? [];

  const mutation = useMutation({
    mutationFn: async (input: AddStockInput) => {
      const { data } = await api.post("/inventory/adjust", input);
      return data;
    },
    onSuccess: () => {
      toast.success("Stock added successfully");

      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      queryClient.invalidateQueries({
        queryKey: ["inventory", "movements"],
      });
      queryClient.invalidateQueries({
        queryKey: ["inventory", "stats"],
      });

      onClose();
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to add stock");
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedQuantity = Number(quantity);

    if (!productId || !variantId || !locationId) {
      toast.error("Please select product, variant and location");
      return;
    }

    if (!Number.isInteger(parsedQuantity) || parsedQuantity <= 0) {
      toast.error("Quantity must be a positive whole number");
      return;
    }

    if (!note.trim()) {
      toast.error("Please enter a reason for this stock adjustment");
      return;
    }

    mutation.mutate({
      productId,
      variantId,
      locationId,
      quantityChange: parsedQuantity,
      note: note.trim(),
    });
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white";

  const labelClass =
    "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-xl dark:bg-gray-950">
        <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-2 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
              <PackagePlus size={20} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Add Stock
              </h2>
              <p className="text-sm text-gray-500">
                Add stock to a warehouse or outlet.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className={labelClass}>Product</label>
            <select
              className={inputClass}
              value={productId}
              onChange={(event) => {
                setProductId(event.target.value);
                setVariantId("");
              }}
              required
              disabled={productsLoading}
            >
              <option value="">
                {productsLoading ? "Loading products..." : "Select product"}
              </option>

              {products.map((product) => (
                <option key={product._id} value={product._id}>
                  {product.name} ({product.category})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Variant</label>
            <select
              className={inputClass}
              value={variantId}
              onChange={(event) => setVariantId(event.target.value)}
              disabled={!productId}
              required
            >
              <option value="">Select variant</option>

              {variants.map((variant) => (
                <option key={variant._id} value={variant._id}>
                  {variant.color} / {variant.size} — {variant.sku}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Location</label>
            <select
              className={inputClass}
              value={locationId}
              onChange={(event) => setLocationId(event.target.value)}
              required
              disabled={outletsLoading}
            >
              <option value="">
                {outletsLoading ? "Loading locations..." : "Select location"}
              </option>

              {outlets
                .filter((outlet) => outlet.status === "active")
                .map((outlet) => (
                  <option key={outlet._id} value={outlet._id}>
                    {outlet.name} ({outlet.code})
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Quantity to add</label>
            <input
              type="number"
              min="1"
              step="1"
              className={inputClass}
              placeholder="Enter quantity"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Reason / Note</label>
            <textarea
              className={inputClass}
              rows={3}
              placeholder="e.g. Initial stock, new purchase..."
              value={note}
              onChange={(event) => setNote(event.target.value)}
              required
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={mutation.isPending || productsLoading || outletsLoading}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {mutation.isPending ? "Saving..." : "Save Stock"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
