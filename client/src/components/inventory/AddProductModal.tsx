
import { useState, type FormEvent } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";

import { api } from "../../api/axios";

interface ProductVariantInput {
  sku: string;
  color: string;
  size: string;
  costPrice: string;
  sellingPrice: string;
  reorderLevel: string;
}

interface CreateProductInput {
  name: string;
  category: string;
  description: string;
  variants: {
    sku: string;
    color: string;
    size: string;
    costPrice: number;
    sellingPrice: number;
    reorderLevel: number;
  }[];
}

interface AddProductModalProps {
  onClose: () => void;
}

const emptyVariant: ProductVariantInput = {
  sku: "",
  color: "",
  size: "",
  costPrice: "",
  sellingPrice: "",
  reorderLevel: "5",
};

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const labelClass =
  "mb-1.5 block text-sm font-medium text-gray-700";

export function AddProductModal({ onClose }: AddProductModalProps) {
  const queryClient = useQueryClient();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [variants, setVariants] = useState<ProductVariantInput[]>([
    { ...emptyVariant },
  ]);

  const createProductMutation = useMutation({
    mutationFn: async (product: CreateProductInput) => {
      const { data } = await api.post("/products", product);
      return data;
    },
    onSuccess: () => {
      toast.success("Product created successfully");

      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["products", "active"] });
      queryClient.invalidateQueries({ queryKey: ["inventory"] });

      onClose();
    },
    onError: (error: unknown) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message || error.message
        : "Unable to create product";

      toast.error(message);
    },
  });

  function updateVariant(
    index: number,
    field: keyof ProductVariantInput,
    value: string,
  ) {
    setVariants((previous) =>
      previous.map((variant, currentIndex) =>
        currentIndex === index
          ? { ...variant, [field]: value }
          : variant,
      ),
    );
  }

  function addVariant() {
    setVariants((previous) => [
      ...previous,
      { ...emptyVariant },
    ]);
  }

  function removeVariant(index: number) {
    if (variants.length === 1) {
      toast.error("A product must have at least one variant");
      return;
    }

    setVariants((previous) =>
      previous.filter((_, currentIndex) => currentIndex !== index),
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const product: CreateProductInput = {
      name: name.trim(),
      category: category.trim(),
      description: description.trim(),
      variants: variants.map((variant) => ({
        sku: variant.sku.trim().toUpperCase(),
        color: variant.color.trim(),
        size: variant.size.trim(),
        costPrice: Number(variant.costPrice),
        sellingPrice: Number(variant.sellingPrice),
        reorderLevel: Number(variant.reorderLevel),
      })),
    };

    const invalidVariant = product.variants.some(
      (variant) =>
        !variant.sku ||
        !variant.color ||
        !variant.size ||
        variant.costPrice < 0 ||
        variant.sellingPrice < 0 ||
        !Number.isFinite(variant.costPrice) ||
        !Number.isFinite(variant.sellingPrice) ||
        !Number.isInteger(variant.reorderLevel) ||
        variant.reorderLevel < 0,
    );

    if (!product.name || !product.category) {
      toast.error("Product name and category are required");
      return;
    }

    if (invalidVariant) {
      toast.error("Please enter valid information for every variant");
      return;
    }

    const skus = product.variants.map((variant) => variant.sku);
    if (new Set(skus).size !== skus.length) {
      toast.error("Each variant must have a unique SKU");
      return;
    }

    createProductMutation.mutate(product);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Add New Product
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Create a product and add its variants.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={createProductMutation.isPending}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="space-y-6 overflow-y-auto p-6">
            {/* Product details */}
            <section>
              <h3 className="mb-4 text-sm font-semibold text-gray-900">
                Product information
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    Product name *
                  </label>
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Premium Cotton T-Shirt"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Category *
                  </label>
                  <input
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    placeholder="T-Shirts"
                    className={inputClass}
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(event) =>
                      setDescription(event.target.value)
                    }
                    placeholder="Enter product description..."
                    rows={3}
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            {/* Variants */}
            <section>
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    Product variants
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Add different colors and sizes as separate variants.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={addVariant}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-blue-200 px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
                >
                  <Plus size={16} />
                  Add variant
                </button>
              </div>

              <div className="space-y-4">
                {variants.map((variant, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-gray-200 bg-gray-50 p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-700">
                        Variant {index + 1}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeVariant(index)}
                        className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                        title="Remove variant"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelClass}>SKU *</label>
                        <input
                          value={variant.sku}
                          onChange={(event) =>
                            updateVariant(index, "sku", event.target.value)
                          }
                          placeholder="TS-BLK-M"
                          className={inputClass}
                          required
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Color *</label>
                        <input
                          value={variant.color}
                          onChange={(event) =>
                            updateVariant(index, "color", event.target.value)
                          }
                          placeholder="Black"
                          className={inputClass}
                          required
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Size *</label>
                        <input
                          value={variant.size}
                          onChange={(event) =>
                            updateVariant(index, "size", event.target.value)
                          }
                          placeholder="M"
                          className={inputClass}
                          required
                        />
                      </div>

                      <div>
                        <label className={labelClass}>
                          Cost price (BDT) *
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={variant.costPrice}
                          onChange={(event) =>
                            updateVariant(index, "costPrice", event.target.value)
                          }
                          placeholder="500"
                          className={inputClass}
                          required
                        />
                      </div>

                      <div>
                        <label className={labelClass}>
                          Selling price (BDT) *
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={variant.sellingPrice}
                          onChange={(event) =>
                            updateVariant(index, "sellingPrice", event.target.value)
                          }
                          placeholder="850"
                          className={inputClass}
                          required
                        />
                      </div>

                      <div>
                        <label className={labelClass}>
                          Reorder level
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={variant.reorderLevel}
                          onChange={(event) =>
                            updateVariant(index, "reorderLevel", event.target.value)
                          }
                          placeholder="5"
                          className={inputClass}
                          required
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-200 bg-white px-6 py-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={createProductMutation.isPending}
              className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={createProductMutation.isPending}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {createProductMutation.isPending
                ? "Creating..."
                : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
