
import { useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import OutletSummary from "../../components/outlets/OutletSummary";
import OutletToolbar, {
  OutletSearchFilters,
} from "../../components/outlets/OutletToolbar";
import OutletTable from "../../components/outlets/OutletTable";
import OutletManagers from "../../components/outlets/OutletManagers";
import OutletFormModal from "../../components/outlets/OutletFormModal";
import ManagerFormModal from "../../components/outlets/ManagerFormModal";

import { useOutlets } from "../../hooks/outlets/useOutlets";
import { useOutletStats } from "../../hooks/outlets/useOutletStats";
import { useCreateOutlet } from "../../hooks/outlets/useCreateOutlet";

import { useManagers } from "../../hooks/users/useManagers";
import { useCreateManager } from "../../hooks/users/useCreateManager";
import { useAssignManagerOutlet } from "../../hooks/users/useAssignManagerOutlet";
import { useUpdateManagerStatus } from "../../hooks/users/useUpdateManagerStatus";

import type {
  Outlet,
  OutletManager,
  CreateOutletInput,
  CreateManagerInput,
} from "../../types/outlet.types";
import { useUpdateOutletStatus } from "../../hooks/outlets/useUpdateOutletStatus";

type ModalType = "outlet" | "manager" | null;

function getErrorMessage(error: unknown): string {
  const apiError = error as {
    response?: {
      data?: {
        message?: string;
      };
    };
  };

  return (
    apiError.response?.data?.message ||
    (error instanceof Error ? error.message : "Something went wrong")
  );
}

export default function Outlets() {
  const queryClient = useQueryClient();

  // Queries
  const {
    data: outlets = [],
    isLoading: outletsLoading,
    isError: outletsError,
  } = useOutlets();

  const {
    data: managers = [],
    isLoading: managersLoading,
    isError: managersError,
  } = useManagers();

  const {
    data: stats,
    isLoading: statsLoading,
    isError: statsError,
  } = useOutletStats();

  // Mutations
  const createOutletMutation = useCreateOutlet();
  const createManagerMutation = useCreateManager();
  const assignManagerMutation = useAssignManagerOutlet();
  const updateOutletStatusMutation = useUpdateOutletStatus();
  const updateManagerStatusMutation = useUpdateManagerStatus();

  // UI state
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modal, setModal] = useState<ModalType>(null);
  const [managerOutletId, setManagerOutletId] = useState("");

  const isLoading = outletsLoading || managersLoading;
  const hasError = outletsError || managersError;

  const filteredOutlets = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return outlets.filter((outlet: Outlet) => {
      const manager = managers.find(
        (item: OutletManager) => item.outlet?._id === outlet._id,
      );

      const matchesSearch =
        outlet.name.toLowerCase().includes(normalizedSearch) ||
        outlet.code.toLowerCase().includes(normalizedSearch) ||
        outlet.address.toLowerCase().includes(normalizedSearch) ||
        (manager?.fullName.toLowerCase().includes(normalizedSearch) ?? false);

      const matchesStatus =
        statusFilter === "all" || outlet.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [outlets, managers, search, statusFilter]);

  function closeModal() {
    setModal(null);
    setManagerOutletId("");
  }

  async function refreshOutletData() {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["outlets"] }),
      queryClient.invalidateQueries({ queryKey: ["outlets", "stats"] }),
      queryClient.invalidateQueries({ queryKey: ["managers"] }),
    ]);
  }

  // Create outlet
  async function handleCreateOutlet(data: CreateOutletInput) {
    try {
      await createOutletMutation.mutateAsync(data);
      await refreshOutletData();

      toast.success("Outlet created successfully");
      closeModal();
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
      throw new Error(message);
    }
  }

  // Create manager with optional outlet assignment
  async function handleCreateManager(data: CreateManagerInput) {
    try {
      await createManagerMutation.mutateAsync(data);
      await refreshOutletData();

      toast.success("Manager created successfully");
      closeModal();
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
      throw new Error(message);
    }
  }

  // Assign manager to outlet
  async function handleAssignManager(
    outletId: string,
    managerId: string,
  ) {
    if (!managerId) return;

    try {
      await assignManagerMutation.mutateAsync({
        managerId,
        data: { outletId },
      });

      await refreshOutletData();
      toast.success("Manager assigned successfully");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  // Activate / deactivate outlet
  async function handleToggleOutletStatus(outlet: Outlet) {
    const nextStatus =
      outlet.status === "active" ? "inactive" : "active";

    const confirmed = window.confirm(
      `Are you sure you want to ${nextStatus === "active" ? "activate" : "deactivate"} ${outlet.name}?`,
    );

    if (!confirmed) return;

    try {
      await updateOutletStatusMutation.mutateAsync({
        id: outlet._id,
        status: nextStatus,
      });

      await refreshOutletData();
      toast.success(`Outlet ${nextStatus} successfully`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  // Activate / deactivate manager
  async function handleToggleManagerStatus(manager: OutletManager) {
    const nextStatus =
      manager.status === "active" ? "inactive" : "active";

    const confirmed = window.confirm(
      `Are you sure you want to ${nextStatus === "active" ? "activate" : "deactivate"} ${manager.fullName}?`,
    );

    if (!confirmed) return;

    try {
      await updateManagerStatusMutation.mutateAsync({
        managerId: manager._id,
        status: nextStatus,
      });

      await refreshOutletData();
      toast.success(`Manager ${nextStatus} successfully`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  function openCreateManager(outletId = "") {
    setManagerOutletId(outletId);
    setModal("manager");
  }

  if (isLoading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <p className="text-sm text-slate-500">Loading outlet data...</p>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <p className="font-semibold text-red-700">
          Failed to load outlet data.
        </p>
        <p className="mt-1 text-sm text-red-600">
          Please check your connection and try again.
        </p>
        <button
          type="button"
          onClick={() => refreshOutletData()}
          className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <OutletToolbar
        search={search}
        statusFilter={statusFilter}
        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}
        onAddOutlet={() => setModal("outlet")}
        onAddManager={() => openCreateManager()}
      />

      <OutletSummary
        totalOutlets={
          statsLoading ? "..." : statsError ? "—" : stats?.totalOutlets ?? 0
        }
        activeOutlets={
          statsLoading ? "..." : statsError ? "—" : stats?.activeOutlets ?? 0
        }
        totalManagers={
          statsLoading ? "..." : statsError ? "—" : stats?.totalManagers ?? 0
        }
      />

      <div className="space-y-3">
        <OutletSearchFilters
          search={search}
          statusFilter={statusFilter}
          onSearchChange={setSearch}
          onStatusChange={setStatusFilter}
        />

        <OutletTable
          outlets={filteredOutlets}
          managers={managers}
          onToggleStatus={handleToggleOutletStatus}
          onAssignManager={handleAssignManager}
          onCreateManager={openCreateManager}
        />
      </div>

      <OutletManagers
        managers={managers}
        onAdd={() => openCreateManager()}
        onToggleStatus={handleToggleManagerStatus}
      />

      {modal === "outlet" && (
        <OutletFormModal
          onClose={closeModal}
          onSubmit={handleCreateOutlet}
        />
      )}

      {modal === "manager" && (
        <ManagerFormModal
          outlets={outlets}
          initialOutletId={managerOutletId}
          onClose={closeModal}
          onSubmit={handleCreateManager}
        />
      )}
    </div>
  );
}
