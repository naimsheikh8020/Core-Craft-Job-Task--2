
import { useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { initialReturns } from "../../data/sales.data";
import { useAuthStore } from "../../store/auth.store";
import type { SalesReturn } from "../../types/sales.types";

export function Returns() {
  const user = useAuthStore((state) => state.user);

  const [returns, setReturns] = useState<SalesReturn[]>(initialReturns);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const outletReturns = useMemo(
    () => returns.filter((item) => item.outletId === user?.outlet?.id),
    [returns, user?.outlet?.id],
  );

  const filteredReturns = outletReturns.filter((item) =>
    `${item.returnNumber} ${item.orderNumber} ${item.customerName} ${item.productName}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const handleReturn = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const newReturn: SalesReturn = {
      id: crypto.randomUUID(),
      returnNumber: `RET-${Date.now()}`,
      orderNumber: String(formData.get("orderNumber")),
      outletId: user?.outlet?.id ?? "",
      outletName: user?.outlet?.name ?? "",
      customerName: String(formData.get("customerName")),
      productName: String(formData.get("productName")),
      quantity: Number(formData.get("quantity")),
      returnValue: Number(formData.get("refundAmount")),
      refundAmount: Number(formData.get("refundAmount")),
      status: "Approved",
      date: new Date().toISOString().split("T")[0],
    };

    setReturns((current) => [newReturn, ...current]);

    // TODO: Increase the matching product variant stock here.

    setIsOpen(false);
    event.currentTarget.reset();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Returns & Exchanges
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage customer returns for {user?.outlet?.name}.
          </p>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
        >
          <Plus size={18} />
          New Return
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Summary title="Total Returns" value={outletReturns.length} />
        <Summary
          title="Total Quantity"
          value={outletReturns.reduce((sum, item) => sum + item.quantity, 0)}
        />
        <Summary
          title="Total Refund"
          value={`৳${outletReturns.reduce((sum, item) => sum + item.refundAmount, 0).toLocaleString()}`}
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-4">
          <div className="relative max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search returns..."
              className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-slate-400"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-4">Return ID</th>
                <th className="p-4">Order</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Product</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Refund</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReturns.map((item) => (
                <tr key={item.id}>
                  <td className="p-4 font-medium">{item.returnNumber}</td>
                  <td className="p-4">{item.orderNumber}</td>
                  <td className="p-4">{item.customerName}</td>
                  <td className="p-4">{item.productName}</td>
                  <td className="p-4">{item.quantity}</td>
                  <td className="p-4">৳{item.refundAmount}</td>
                  <td className="p-4">{item.date}</td>
                </tr>
              ))}

              {filteredReturns.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    No returns found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleReturn}
            className="w-full max-w-lg space-y-4 rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Create Return</h2>
              <button type="button" onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <Field label="Order Number" name="orderNumber" />
            <Field label="Customer Name" name="customerName" />
            <Field label="Product Name" name="productName" />

            <div className="grid grid-cols-2 gap-4">
              <Field label="Quantity" name="quantity" type="number" />
              <Field label="Refund Amount (৳)" name="refundAmount" type="number" />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Return Reason
              </label>
              <select
                name="reason"
                required
                className="w-full rounded-lg border border-slate-200 p-2.5 text-sm"
              >
                <option value="">Select reason</option>
                <option value="Size issue">Size issue</option>
                <option value="Defective product">Defective product</option>
                <option value="Wrong product">Wrong product</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input type="checkbox" name="sellable" />
              Product is in sellable condition
            </label>

            <button
              type="submit"
              className="w-full rounded-lg bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Submit Return
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function Summary({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium">{label}</label>
      <input
        name={name}
        type={type}
        min={type === "number" ? 1 : undefined}
        required
        className="w-full rounded-lg border border-slate-200 p-2.5 text-sm outline-none focus:border-slate-400"
      />
    </div>
  );
}
