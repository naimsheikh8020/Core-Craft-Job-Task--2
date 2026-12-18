
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeftRight, Plus } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

import { api } from "../../api/axios";
import { transferApi } from "../../api/transfer.api";

import TransferSummary from "../../components/transfers/TransferSummary";
import TransferFilters from "../../components/transfers/TransferFilters";
import TransferTable from "../../components/transfers/TransferTable";
import CreateTransferModal from "../../components/transfers/CreateTransferModal";
import ReceiveTransferModal from "../../components/transfers/ReceiveTransferModal";
import TransferDetailsModal from "../../components/transfers/TransferDetailsModal";

import type {
  CreateTransferInput,
  ReceiveTransferInput,
  StockTransfer,
  TransferLocation,
  TransferProduct,
} from "../../types/transfer.types";

import { useAuthStore } from "../../store/auth.store";

interface OutletResponse {
  _id: string;
  name: string;
  code: string;
  status: "active" | "inactive";
}

interface ProductVariant {
  _id: string;
  sku: string;
  size: string;
  color: string;
}

interface ProductResponse {
  _id: string;
  name: string;
  variants: ProductVariant[];
}

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || "Something went wrong.";
  }

  return error instanceof Error ? error.message : "Something went wrong.";
}

export default function Transfers() {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  const isOwner = user?.role === "owner";
  const assignedOutletId = user?.outlet?._id;

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [location, setLocation] = useState("all");

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedTransfer, setSelectedTransfer] =
    useState<StockTransfer | null>(null);
  const [receivingTransfer, setReceivingTransfer] =
    useState<StockTransfer | null>(null);

  const {
    data: transfers = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["transfers"],
    queryFn: transferApi.getAll,
  });

  // Fetch active locations for the owner.
  const { data: outlets = [] } = useQuery({
    queryKey: ["outlets", "active"],
    queryFn: async () => {
      const { data } = await api.get<{ outlets: OutletResponse[] }>(
        "/outlets"
      );

      return data.outlets.filter(
        (outlet) =>
          outlet.status === "active" &&
          /^[a-f\d]{24}$/i.test(outlet._id)
      );
    },
    enabled: isOwner,
  });

  // Fetch active products and their variants.
  const { data: products = [] } = useQuery({
    queryKey: ["products", "active"],
    queryFn: async () => {
      const { data } = await api.get<{ products: ProductResponse[] }>(
        "/products?status=active"
      );

      return data.products.flatMap((product) =>
        product.variants.map((variant) => ({
          id: variant._id,
          productId: product._id,
          variantId: variant._id,
          name: product.name,
          sku: variant.sku,
          size: variant.size,
          color: variant.color,
        }))
      );
    },
    enabled: isOwner,
  });

  // Convert API locations into frontend locations.
  const locations: TransferLocation[] = useMemo(() => {
    if (!isOwner) {
      if (!user?.outlet || !assignedOutletId) return [];

      return [
        {
          id: assignedOutletId,
          name: user.outlet.name,
          type: "outlet",
        },
      ];
    }

    return outlets.map((outlet) => ({
      id: outlet._id,
      name: outlet.name,
      type: outlet.code.startsWith("WH-") ? "warehouse" : "outlet",
    }));
  }, [isOwner, outlets, user, assignedOutletId]);

  const visibleTransfers = useMemo(() => {
    if (isOwner) return transfers;

    if (!assignedOutletId) return [];

    return transfers.filter(
      (transfer) => transfer.toLocationId === assignedOutletId
    );
  }, [transfers, isOwner, assignedOutletId]);

  const filteredTransfers = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return visibleTransfers.filter((transfer) => {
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
  }, [visibleTransfers, search, status, location]);

  const createMutation = useMutation({
    mutationFn: transferApi.create,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["transfers"] });
      setIsCreateModalOpen(false);
      toast.success("Transfer created successfully.");
    },
  });

  const dispatchMutation = useMutation({
    mutationFn: transferApi.dispatch,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["transfers"] });
      await queryClient.invalidateQueries({ queryKey: ["inventory"] });
      await queryClient.invalidateQueries({
        queryKey: ["inventory", "movements"],
      });

      toast.success("Transfer dispatched successfully.");
    },
  });

  const receiveMutation = useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: ReceiveTransferInput;
    }) => transferApi.receive(id, input),

    onSuccess: async (transfer) => {
      await queryClient.invalidateQueries({ queryKey: ["transfers"] });
      await queryClient.invalidateQueries({ queryKey: ["inventory"] });
      await queryClient.invalidateQueries({
        queryKey: ["inventory", "movements"],
      });

      setReceivingTransfer(null);

      if (transfer.missingQuantity > 0) {
        toast.warning(
          `Receipt recorded. ${transfer.missingQuantity} unit(s) missing.`
        );
      } else {
        toast.success("All transferred units received successfully.");
      }
    },
  });

  async function handleCreateTransfer(
    data: CreateTransferInput
  ): Promise<boolean> {
    try {
      await createMutation.mutateAsync(data);
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error));
      return false;
    }
  }

  async function handleDispatch(id: string) {
    try {
      await dispatchMutation.mutateAsync(id);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  async function handleReceive(data: ReceiveTransferInput) {
    if (!receivingTransfer) return;

    try {
      await receiveMutation.mutateAsync({
        id: receivingTransfer.id,
        input: data,
      });
    } catch (error) {
      toast.error(getErrorMessage(error));
      throw error;
    }
  }

  function clearFilters() {
    setSearch("");
    setStatus("all");
    setLocation("all");
  }

  const hasActiveFilters =
    search.trim() !== "" || status !== "all" || location !== "all";

  if (isLoading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
        Loading transfers...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
        <p className="font-semibold text-red-600">
          Failed to load transfers.
        </p>
        <button
          onClick={() =>
            queryClient.invalidateQueries({ queryKey: ["transfers"] })
          }
          className="mt-3 text-sm font-semibold text-indigo-600"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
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
            {isOwner
              ? "Manage stock transfers across your warehouse and outlets."
              : `Incoming transfers for ${user?.outlet?.name ?? "your outlet"}.`}
          </p>
        </div>

        {isOwner && (
          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <Plus size={18} />
            New Transfer
          </button>
        )}
      </div>

      <TransferSummary transfers={visibleTransfers} />

      <TransferFilters
        search={search}
        status={status}
        location={location}
        locations={locations}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onLocationChange={setLocation}
        onClear={clearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      <TransferTable
        transfers={filteredTransfers}
        onDispatch={(id) => void handleDispatch(id)}
        onReceive={(transfer) => {
          const canReceive =
            isOwner ||
            (Boolean(assignedOutletId) &&
              transfer.toLocationId === assignedOutletId);

          if (!canReceive) {
            toast.error("You can only receive transfers for your outlet.");
            return;
          }

          setReceivingTransfer(transfer);
        }}
        onView={setSelectedTransfer}
      />

      {isOwner && (
        <CreateTransferModal
          isOpen={isCreateModalOpen}
          locations={locations}
          products={products as TransferProduct[]}
          onClose={() => setIsCreateModalOpen(false)}
          onSubmit={handleCreateTransfer}
        />
      )}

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
