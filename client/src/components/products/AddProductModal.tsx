
import { useState, type FormEvent } from "react";
import { Plus, Trash2, X } from "lucide-react";

import type {
  CreateProductInput,
  Store,
} from "../../types/product.types";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (product: CreateProductInput) => boolean;
  stores: Store[];
}

interface VariantForm {
  id: string;
  sku: string;
  size: string;
  color: string;
  price: string;
}

const createEmptyVariant = (): VariantForm => ({
  id: crypto.randomUUID(),
  sku: "",
  size: "",
  color: "",
  price: "",
});

const initialForm = {
  name: "",
  category: "",
  description: "",
};

const categories = [
  "T-Shirts",
  "Shirts",
  "Pants",
  "Jeans",
  "Jackets",
  "Accessories",
  "Other",
];

export default function AddProductModal({
  isOpen,
  onClose,
  onSubmit,
  stores,
}: AddProductModalProps) {
  const [form, setForm] = useState(initialForm);
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [variants, setVariants] = useState<VariantForm[]>([
    createEmptyVariant(),
  ]);
  const [error, setError] = useState("");

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const labelClass =
    "mb-1.5 block text-sm font-medium text-slate-700";

  if (!isOpen) return null;

  const updateVariant = (
    id: string,
    field: keyof Omit<VariantForm, "id">,
    value: string,
  ) => {
    setVariants((current) =>
      current.map((variant) =>
        variant.id === id
          ? { ...variant, [field]: value }
          : variant,
      ),
    );
  };

  const addVariant = () => {
    setVariants((current) => [
      ...current,
      createEmptyVariant(),
    ]);
  };

  const removeVariant = (id: string) => {
    if (variants.length === 1) {
      setError("A product must have at least one variant.");
      return;
    }

    setVariants((current) =>
      current.filter((variant) => variant.id !== id),
    );

    setError("");
  };

  const toggleStore = (storeId: string, checked: boolean) => {
    setSelectedStores((current) =>
      checked
        ? [...current, storeId]
        : current.filter((id) => id !== storeId),
    );

    setError("");
  };

  const resetForm = () => {
    setForm(initialForm);
    setSelectedStores([]);
    setVariants([createEmptyVariant()]);
    setError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.category) {
      setError("Product name and category are required.");
      return;
    }

    if (selectedStores.length === 0) {
      setError("Select at least one store.");
      return;
    }

    const normalizedVariants = variants.map((variant) => ({
      sku: variant.sku.trim(),
      size: variant.size.trim(),
      color: variant.color.trim(),
      price: Number(variant.price),
    }));

    const hasInvalidVariant = normalizedVariants.some(
      (variant) =>
        !variant.sku ||
        !variant.size ||
        !variant.color ||
        !Number.isFinite(variant.price) ||
        variant.price <= 0,
    );

    if (hasInvalidVariant) {
      setError("Complete every variant and enter a valid price.");
      return;
    }

    const skus = normalizedVariants.map((variant) =>
      variant.sku.toLowerCase(),
    );

    if (new Set(skus).size !== skus.length) {
      setError("Each variant must have a unique SKU.");
      return;
    }

    const success = onSubmit({
      name: form.name.trim(),
      category: form.category,
      description: form.description.trim(),
      storeIds: selectedStores,
      variants: normalizedVariants,
    });

    if (!success) return;

    resetForm();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-product-title"
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2
              id="add-product-title"
              className="text-xl font-semibold text-slate-900"
            >
              Add new product
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Add product information, stores, and variants.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto">
          <div className="space-y-6 px-6 py-5">
            {/* Basic information */}
            <section>
              <h3 className="mb-4 text-sm font-semibold text-slate-900">
                Basic information
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="product-name" className={labelClass}>
                    Product name <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="product-name"
                    value={form.name}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    placeholder="e.g. Premium Cotton T-Shirt"
                    className={inputClass}
                    maxLength={120}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="product-category" className={labelClass}>
                    Category <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="product-category"
                    value={form.category}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        category: event.target.value,
                      }))
                    }
                    className={inputClass}
                    required
                  >
                    <option value="">Select category</option>

                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="product-description"
                    className={labelClass}
                  >
                    Description
                  </label>

                  <textarea
                    id="product-description"
                    value={form.description}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        description: event.target.value,
                      }))
                    }
                    placeholder="Write a short product description..."
                    className={`${inputClass} min-h-20 resize-y`}
                    maxLength={1000}
                  />
                </div>
              </div>
            </section>

            {/* Store selection */}
            <section>
              <div className="mb-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  Available stores{" "}
                  <span className="text-red-500">*</span>
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Select the locations where this product will be available.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {stores.map((store) => {
                  const isSelected = selectedStores.includes(store.id);

                  return (
                    <label
                      key={store.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition ${
                        isSelected
                          ? "border-indigo-500 bg-indigo-50"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(event) =>
                          toggleStore(store.id, event.target.checked)
                        }
                        className="h-4 w-4 accent-indigo-600"
                      />

                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          {store.name}
                        </p>

                        <p className="text-xs capitalize text-slate-500">
                          {store.type}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>

              <p className="mt-2 text-xs text-slate-500">
                {selectedStores.length} location(s) selected
              </p>
            </section>

            {/* Product variants */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Product variants
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Each size and color combination needs its own SKU.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={addVariant}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 px-3 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50"
                >
                  <Plus size={16} />
                  Add variant
                </button>
              </div>

              <div className="space-y-3">
                {variants.map((variant, index) => (
                  <div
                    key={variant.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Variant {index + 1}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeVariant(variant.id)}
                        className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                        aria-label={`Remove variant ${index + 1}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <label
                          htmlFor={`sku-${variant.id}`}
                          className={labelClass}
                        >
                          SKU *
                        </label>

                        <input
                          id={`sku-${variant.id}`}
                          value={variant.sku}
                          onChange={(event) =>
                            updateVariant(
                              variant.id,
                              "sku",
                              event.target.value,
                            )
                          }
                          placeholder="TS-BLK-M"
                          className={inputClass}
                          maxLength={60}
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`size-${variant.id}`}
                          className={labelClass}
                        >
                          Size *
                        </label>

                        <select
                          id={`size-${variant.id}`}
                          value={variant.size}
                          onChange={(event) =>
                            updateVariant(
                              variant.id,
                              "size",
                              event.target.value,
                            )
                          }
                          className={inputClass}
                          required
                        >
                          <option value="">Select size</option>

                          {[
                            "XS",
                            "S",
                            "M",
                            "L",
                            "XL",
                            "XXL",
                            "Free Size",
                          ].map((size) => (
                            <option key={size} value={size}>
                              {size}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor={`color-${variant.id}`}
                          className={labelClass}
                        >
                          Color *
                        </label>

                        <input
                          id={`color-${variant.id}`}
                          value={variant.color}
                          onChange={(event) =>
                            updateVariant(
                              variant.id,
                              "color",
                              event.target.value,
                            )
                          }
                          placeholder="Black"
                          className={inputClass}
                          maxLength={40}
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`price-${variant.id}`}
                          className={labelClass}
                        >
                          Price (৳) *
                        </label>

                        <input
                          id={`price-${variant.id}`}
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={variant.price}
                          onChange={(event) =>
                            updateVariant(
                              variant.id,
                              "price",
                              event.target.value,
                            )
                          }
                          placeholder="1200"
                          className={inputClass}
                          required
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Validation error */}
            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-600"
              >
                {error}
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-slate-100 bg-white px-6 py-4">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              Save product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
