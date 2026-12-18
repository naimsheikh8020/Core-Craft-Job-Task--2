
import { useState, type FormEvent } from "react";
import type {
  Outlet,
  OutletManager,
  CreateOutletInput,
} from "../../types/outlet.types";
import OutletModal, {
  FormField,
  ModalActions,
  outletInputClass,
} from "./OutletModal";


interface OutletFormModalProps {
  outlet: Outlet | null;
  managers: OutletManager[];
  onClose: () => void;
  onSubmit: (data: CreateOutletInput) => boolean;
}

export default function OutletFormModal({
  outlet,
  managers,
  onClose,
  onSubmit,
}: OutletFormModalProps) {
  const [name, setName] = useState(outlet?.name ?? "");
  const [code, setCode] = useState(outlet?.code ?? "");
  const [address, setAddress] = useState(outlet?.address ?? "");
  const [phone, setPhone] = useState(outlet?.phone ?? "");
  const [managerId, setManagerId] = useState(outlet?.managerId ?? "");
  const [error, setError] = useState("");

  const assignableManagers = managers.filter(
    (manager) =>
      manager.status === "active" &&
      (manager.outletId === null || manager.id === outlet?.managerId),
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const success = onSubmit({
      name: name.trim(),
      code: code.trim().toUpperCase(),
      address: address.trim(),
      phone: phone.trim(),
      managerId,
    });

    if (!success) {
      setError("Unable to save this outlet. Check the information and try again.");
    }
  }

  return (
    <OutletModal
      title={outlet ? "Edit Outlet" : "Create Outlet"}
      description="Enter the outlet's basic information."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Outlet Name" required>
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Dhanmondi Outlet"
            className={outletInputClass}
          />
        </FormField>

        <FormField label="Outlet Code" required>
          <input
            required
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="e.g. OUT-004"
            className={outletInputClass}
          />
        </FormField>

        <FormField label="Address" required>
          <input
            required
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Outlet address"
            className={outletInputClass}
          />
        </FormField>

        <FormField label="Contact Number">
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="01XXXXXXXXX"
            className={outletInputClass}
          />
        </FormField>

        <FormField label="Assign Manager">
          <select
            value={managerId}
            onChange={(event) => setManagerId(event.target.value)}
            className={outletInputClass}
          >
            <option value="">No manager assigned</option>
            {assignableManagers.map((manager) => (
              <option key={manager.id} value={manager.id}>
                {manager.name}
              </option>
            ))}
          </select>
        </FormField>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        <ModalActions
          onCancel={onClose}
          submitLabel={outlet ? "Save Changes" : "Create Outlet"}
        />
      </form>
    </OutletModal>
  );
}
