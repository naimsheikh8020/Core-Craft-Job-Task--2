import { useMemo, useState } from "react";
import { ArrowLeftRight, Plus } from "lucide-react";
import { toast } from "sonner";

import TransferSummary from "../../components/transfers/TransferSummary";
import TransferFilters from "../../components/transfers/TransferFilters";
import TransferTable from "../../components/transfers/TransferTable";
import CreateTransferModal from "../../components/transfers/CreateTransferModal";
import ReceiveTransferModal from "../../components/transfers/ReceiveTransferModal";
import TransferDetailsModal from "../../components/transfers/TransferDetailsModal";

import {
  initialTransfers,
  transferLocations,
  transferProducts,
} from "../../data/transfers.data";

import type {
  CreateTransferInput,
  ReceiveTransferInput,
  StockTransfer,
  TransferStatus,
} from "../../types/transfer.types";

export default function Transfers() {
  const [transfers, setTransfers] = useState<StockTransfer[]>(initialTransfers);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [location, setLocation] = useState("all");

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedTransfer, setSelectedTransfer] =
    useState<StockTransfer | null>(null);
  const [receivingTransfer, setReceivingTransfer] =
    useState<StockTransfer | null>(null);

  const filteredTransfers = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return transfers.filter((transfer) => {
      const matchesSearch =
        !searchTerm ||
        transfer.reference.toLowerCase().includes(searchTerm) ||
        transfer.product.name.toLowerCase().includes(searchTerm) ||
        transfer.product.sku.toLowerCase().includes(searchTerm);

      const matchesStatus =
        status === "all" || transfer.status === status;

      const matchesLocation =
        location === "all" ||
        transfer.fromLocationId === location ||
        transfer.toLocationId === location;

      return matchesSearch && matchesStatus && matchesLocation;
    });
  }, [transfers, search, status, location]);

  const hasActiveFilters =
    search.trim() !== "" || status !== "all" || location !== "all";

  function clearFilters() {
    setSearch("");
    setStatus("all");
    setLocation("all");
  }

  function handleCreateTransfer(data: CreateTransferInput): boolean {
    const product = transferProducts.find(
      (item) => item.id === data.productId,
    );

    const fromLocation = transferLocations.find(
      (item) => item.id === data.fromLocationId,
    );

    const toLocation = transferLocations.find(
      (item) => item.id === data.toLocationId,
    );

    if (!product || !fromLocation || !toLocation) {
      toast.error("Invalid product or location selected.");
      return false;
    }

    if (data.fromLocationId === data.toLocationId) {
      toast.error("Source and destination must be different.");
      return false;
    }

    const newTransfer: StockTransfer = {
      id: crypto.randomUUID(),
      reference: `TRF-${new Date().getFullYear()}-${String(
        Date.now(),
      ).slice(-6)}`,
      product,
      fromLocationId: fromLocation.id,
      fromLocation: fromLocation.name,
      toLocationId: toLocation.id,
      toLocation: toLocation.name,
      quantity: data.quantity,
      receivedQuantity: 0,
      missingQuantity: 0,
      status: "draft",
      note: data.note,
      createdAt: new Date().toISOString(),
    };

    setTransfers((current) => [newTransfer, ...current]);
    setIsCreateModalOpen(false);

    toast.success("Transfer created successfully.");
    return true;
  }

  function handleDispatch(transferId: string) {
    const transfer = transfers.find((item) => item.id === transferId);

    if (!transfer || transfer.status !== "draft") return;

    setTransfers((current) =>
      current.map((item) =>
        item.id === transferId
          ? {
              ...item,
              status: "in-transit",
              dispatchedAt: new Date().toISOString(),
            }
          : item,
      ),
    );

    toast.success(`${transfer.reference} dispatched successfully.`);
  }

  function handleReceive(data: ReceiveTransferInput) {
    if (!receivingTransfer) return;

    const transferId = receivingTransfer.id;
    const missingQuantity =
      receivingTransfer.quantity - data.receivedQuantity;

    let nextStatus: TransferStatus = "received";

    if (missingQuantity > 0 && data.receivedQuantity > 0) {
      nextStatus = "discrepancy";
    } else if (missingQuantity > 0 && data.receivedQuantity === 0) {
      nextStatus = "discrepancy";
    }

    setTransfers((current) =>
      current.map((item) =>
        item.id === transferId
          ? {
              ...item,
              receivedQuantity: data.receivedQuantity,
              missingQuantity,
              status: nextStatus,
              receivedAt: new Date().toISOString(),
              note: data.note
                ? `${item.note ? `${item.note} | ` : ""}Receiving: ${data.note}`
                : item.note,
            }
          : item,
      ),
    );

    setReceivingTransfer(null);

    if (missingQuantity > 0) {
      toast.warning(
        `Receipt recorded. ${missingQuantity} unit(s) missing.`,
      );
    } else {
      toast.success("All transferred units received successfully.");
    }
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
              <ArrowLeftRight size={20} />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              Stock Transfers
            </h1>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Move inventory between your warehouse and outlets.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={18} />
          New Transfer
        </button>
      </div>

      {/* Summary */}
      <TransferSummary transfers={transfers} />

      {/* Filters */}
      <TransferFilters
        search={search}
        status={status}
        location={location}
        locations={transferLocations}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onLocationChange={setLocation}
        onClear={clearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Transfer table */}
      <TransferTable
        transfers={filteredTransfers}
        onDispatch={handleDispatch}
        onReceive={setReceivingTransfer}
        onView={setSelectedTransfer}
      />

      {/* Modals */}
      <CreateTransferModal
        isOpen={isCreateModalOpen}
        locations={transferLocations}
        products={transferProducts}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateTransfer}
      />

      <ReceiveTransferModal
        transfer={receivingTransfer}
        onClose={() => setReceivingTransfer(null)}
        onSubmit={handleReceive}
      />

      <TransferDetailsModal
        transfer={selectedTransfer}
        onClose={() => setSelectedTransfer(null)}
      />
    </div>
  );
}