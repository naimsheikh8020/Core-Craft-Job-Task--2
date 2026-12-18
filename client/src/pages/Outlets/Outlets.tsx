
import { useMemo, useState } from "react";

import OutletSummary from "../../components/outlets/OutletSummary";
import OutletToolbar, {
  OutletSearchFilters,
} from "../../components/outlets/OutletToolbar";
import OutletTable from "../../components/outlets/OutletTable";
import OutletManagers from "../../components/outlets/OutletManagers";
import OutletFormModal from "../../components/outlets/OutletFormModal";
import ManagerFormModal from "../../components/outlets/ManagerFormModal";
import ConfirmDialog from "../../components/outlets/ConfirmDialog";

import {
  initialManagers,
  initialOutlets,
} from "../../data/outlets.data";

import { useOutletStats } from "../../hooks/outlets/useOutletStats";

import type {
  Outlet,
  OutletManager,
  CreateManagerInput,
  CreateOutletInput,
} from "../../types/outlet.types";

type ModalType = "outlet" | "manager" | null;

interface Confirmation {
  title: string;
  description: string;
  confirmLabel: string;
  action: () => void;
}

export default function Outlets() {
  // Backend statistics
  const {
    data: stats,
    isLoading: statsLoading,
    isError: statsError,
  } = useOutletStats();

  // Existing mock data for table and manager list
  const [outlets, setOutlets] = useState<Outlet[]>(initialOutlets);
  const [managers, setManagers] =
    useState<OutletManager[]>(initialManagers);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [modal, setModal] = useState<ModalType>(null);
  const [editingOutlet, setEditingOutlet] = useState<Outlet | null>(null);
  const [managerOutletId, setManagerOutletId] = useState("");

  const [confirmation, setConfirmation] =
    useState<Confirmation | null>(null);

  const filteredOutlets = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return outlets.filter((outlet) => {
      const manager = managers.find(
        (item) => item.id === outlet.managerId,
      );

      const matchesSearch =
        outlet.name.toLowerCase().includes(normalizedSearch) ||
        outlet.code.toLowerCase().includes(normalizedSearch) ||
        outlet.address.toLowerCase().includes(normalizedSearch) ||
        (manager?.name.toLowerCase().includes(normalizedSearch) ?? false);

      const matchesStatus =
        statusFilter === "all" || outlet.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [outlets, managers, search, statusFilter]);

  function closeModal() {
    setModal(null);
    setEditingOutlet(null);
    setManagerOutletId("");
  }

  function openCreateOutlet() {
    setEditingOutlet(null);
    setModal("outlet");
  }

  function openEditOutlet(outlet: Outlet) {
    setEditingOutlet(outlet);
    setModal("outlet");
  }

  function openCreateManager(outletId = "") {
    const outlet = outlets.find((item) => item.id === outletId);

    setManagerOutletId(
      outlet && outlet.managerId === null && outlet.status === "active"
        ? outletId
        : "",
    );

    setModal("manager");
  }

  function handleSaveOutlet(data: CreateOutletInput): boolean {
    const duplicateCode = outlets.some(
      (outlet) =>
        outlet.code.toLowerCase() === data.code.toLowerCase() &&
        outlet.id !== editingOutlet?.id,
    );

    if (duplicateCode) {
      window.alert("This outlet code already exists.");
      return false;
    }

    const selectedManagerId = data.managerId || null;

    if (selectedManagerId) {
      const manager = managers.find(
        (item) => item.id === selectedManagerId,
      );

      if (
        !manager ||
        manager.status !== "active" ||
        (manager.outletId !== null &&
          manager.outletId !== editingOutlet?.id)
      ) {
        window.alert("This manager is not available for assignment.");
        return false;
      }
    }

    if (editingOutlet) {
      const outletId = editingOutlet.id;
      const previousManagerId = editingOutlet.managerId;

      setOutlets((previous) =>
        previous.map((outlet) =>
          outlet.id === outletId
            ? {
                ...outlet,
                ...data,
                managerId: selectedManagerId,
              }
            : outlet,
        ),
      );

      setManagers((previous) =>
        previous.map((manager) => {
          if (
            manager.id === previousManagerId &&
            manager.id !== selectedManagerId
          ) {
            return { ...manager, outletId: null };
          }

          if (manager.id === selectedManagerId) {
            return { ...manager, outletId };
          }

          return manager;
        }),
      );
    } else {
      const newOutletId = crypto.randomUUID();

      const newOutlet: Outlet = {
        id: newOutletId,
        ...data,
        managerId: selectedManagerId,
        status: "active",
        createdAt: new Date().toISOString().split("T")[0],
      };

      setOutlets((previous) => [...previous, newOutlet]);

      if (selectedManagerId) {
        setManagers((previous) =>
          previous.map((manager) =>
            manager.id === selectedManagerId
              ? { ...manager, outletId: newOutletId }
              : manager,
          ),
        );
      }
    }

    closeModal();
    return true;
  }

  function handleCreateManager(
    data: CreateManagerInput,
    outletId: string,
  ): boolean {
    const emailExists = managers.some(
      (manager) =>
        manager.email.toLowerCase() === data.email.toLowerCase(),
    );

    if (emailExists) {
      window.alert("A manager with this email already exists.");
      return false;
    }

    if (outletId) {
      const outlet = outlets.find((item) => item.id === outletId);

      if (
        !outlet ||
        outlet.status !== "active" ||
        outlet.managerId !== null
      ) {
        window.alert("This outlet is no longer available for assignment.");
        return false;
      }
    }

    const newManager: OutletManager = {
      id: crypto.randomUUID(),
      ...data,
      role: "outlet_manager",
      outletId: outletId || null,
      status: "active",
    };

    setManagers((previous) => [...previous, newManager]);

    if (outletId) {
      setOutlets((previous) =>
        previous.map((outlet) =>
          outlet.id === outletId
            ? { ...outlet, managerId: newManager.id }
            : outlet,
        ),
      );
    }

    closeModal();
    return true;
  }

  function handleAssignManager(outletId: string, managerId: string) {
    const outlet = outlets.find((item) => item.id === outletId);

    if (!outlet) return;

    if (outlet.managerId === (managerId || null)) return;

    const manager = managerId
      ? managers.find((item) => item.id === managerId)
      : null;

    if (
      managerId &&
      (!manager ||
        manager.status !== "active" ||
        (manager.outletId !== null && manager.outletId !== outletId))
    ) {
      window.alert("This manager is already assigned or unavailable.");
      return;
    }

    setManagers((previous) =>
      previous.map((item) => {
        if (item.id === outlet.managerId) {
          return { ...item, outletId: null };
        }

        if (item.id === managerId) {
          return { ...item, outletId };
        }

        return item;
      }),
    );

    setOutlets((previous) =>
      previous.map((item) =>
        item.id === outletId
          ? { ...item, managerId: managerId || null }
          : item,
      ),
    );
  }

  function requestDeleteManager(manager: OutletManager) {
    setConfirmation({
      title: "Delete manager?",
      description: `Are you sure you want to delete ${manager.name}? Their outlet assignment will be removed as well.`,
      confirmLabel: "Delete Manager",
      action: () => {
        setManagers((previous) =>
          previous.filter((item) => item.id !== manager.id),
        );

        setOutlets((previous) =>
          previous.map((outlet) =>
            outlet.managerId === manager.id
              ? { ...outlet, managerId: null }
              : outlet,
          ),
        );
      },
    });
  }

  function requestDeleteOutlet(outlet: Outlet) {
    if (outlet.managerId) {
      window.alert(
        "Unassign the outlet manager before deleting this outlet.",
      );
      return;
    }

    setConfirmation({
      title: "Delete outlet?",
      description: `Are you sure you want to delete ${outlet.name}? This demo action cannot be undone. In a real system, outlets with transaction history should be deactivated instead.`,
      confirmLabel: "Delete Outlet",
      action: () => {
        setOutlets((previous) =>
          previous.filter((item) => item.id !== outlet.id),
        );
      },
    });
  }

  function requestToggleStatus(outlet: Outlet) {
    const nextStatus =
      outlet.status === "active" ? "inactive" : "active";

    setConfirmation({
      title: `${nextStatus === "active" ? "Activate" : "Deactivate"} outlet?`,
      description: `${outlet.name} will be marked as ${nextStatus}.`,
      confirmLabel:
        nextStatus === "active" ? "Activate Outlet" : "Deactivate Outlet",
      action: () => {
        setOutlets((previous) =>
          previous.map((item) =>
            item.id === outlet.id
              ? { ...item, status: nextStatus }
              : item,
          ),
        );
      },
    });
  }

  function confirmAction() {
    if (!confirmation) return;

    confirmation.action();
    setConfirmation(null);
  }

  return (
    <div className="space-y-6">
      <OutletToolbar
        search={search}
        statusFilter={statusFilter}
        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}
        onAddOutlet={openCreateOutlet}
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
          onEdit={openEditOutlet}
          onDelete={requestDeleteOutlet}
          onToggleStatus={requestToggleStatus}
          onAssignManager={handleAssignManager}
          onCreateManager={openCreateManager}
        />
      </div>

      <OutletManagers
        managers={managers}
        outlets={outlets}
        onAdd={() => openCreateManager()}
        onDelete={requestDeleteManager}
      />

      {modal === "outlet" && (
        <OutletFormModal
          outlet={editingOutlet}
          managers={managers}
          onClose={closeModal}
          onSubmit={handleSaveOutlet}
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

      <ConfirmDialog
        isOpen={Boolean(confirmation)}
        title={confirmation?.title ?? ""}
        description={confirmation?.description ?? ""}
        confirmLabel={confirmation?.confirmLabel}
        onConfirm={confirmAction}
        onCancel={() => setConfirmation(null)}
        danger
      />
    </div>
  );
}
