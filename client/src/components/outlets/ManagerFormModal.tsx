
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
  onSubmit: (data: CreateManagerInput) => Promise<void>;
}

export default function ManagerFormModal({
  outlets,
  onClose,
  onSubmit,
}: ManagerFormModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [outletId, setOutletId] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableOutlets = outlets.filter(
    (outlet) => outlet.status === "active",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await onSubmit({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        password,
        ...(outletId ? { outletId } : {}),
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not create manager.",
      );
    } finally {
      setIsSubmitting(false);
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
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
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
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 8 characters"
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
              <option key={outlet._id} value={outlet._id}>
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

        <ModalActions
          onCancel={onClose}
          submitLabel={isSubmitting ? "Creating..." : "Create Manager"}
        />
      </form>
    </OutletModal>
  );
}
