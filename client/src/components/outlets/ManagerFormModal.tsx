
import { useState, type FormEvent } from "react";
import type {
  CreateManagerInput,
  Outlet,
} from "../../types/outlet.types";
import OutletModal, {
  FormField,
  ModalActions,
  outletInputClass,
} from "./OutletModal";

interface ManagerFormModalProps {
  outlets: Outlet[];
  initialOutletId?: string;
  onClose: () => void;
  onSubmit: (data: CreateManagerInput, outletId: string) => boolean;
}

export default function ManagerFormModal({
  outlets,
  initialOutletId = "",
  onClose,
  onSubmit,
}: ManagerFormModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [outletId, setOutletId] = useState(initialOutletId);
  const [error, setError] = useState("");

  const availableOutlets = outlets.filter(
    (outlet) =>
      outlet.status === "active" &&
      (!outlet.managerId || outlet.id === initialOutletId),
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const success = onSubmit(
      {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      },
      outletId,
    );

    if (!success) {
      setError("Could not create this manager. Check the email and outlet assignment.");
    }
  }

  return (
    <OutletModal
      title="Create Outlet Manager"
      description="Create a manager account and optionally assign an outlet."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Full Name" required>
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Manager name"
            className={outletInputClass}
          />
        </FormField>

        <FormField label="Email Address" required>
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="manager@example.com"
            className={outletInputClass}
          />
        </FormField>

        <FormField label="Temporary Password" required>
          <input
            required
            type="password"
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 6 characters"
            className={outletInputClass}
          />
        </FormField>

        <FormField label="Assign to Outlet">
          <select
            value={outletId}
            onChange={(event) => setOutletId(event.target.value)}
            className={outletInputClass}
          >
            <option value="">Create without assignment</option>
            {availableOutlets.map((outlet) => (
              <option key={outlet.id} value={outlet.id}>
                {outlet.name}
              </option>
            ))}
          </select>
        </FormField>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        <ModalActions onCancel={onClose} submitLabel="Create Manager" />
      </form>
    </OutletModal>
  );
}
