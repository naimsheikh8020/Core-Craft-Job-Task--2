
import { useState, type FormEvent } from "react";
import type { CreateOutletInput } from "../../types/outlet.types";
import OutletModal, {
  FormField,
  ModalActions,
  outletInputClass,
} from "./OutletModal";

interface OutletFormModalProps {
  onClose: () => void;
  onSubmit: (data: CreateOutletInput) => Promise<void>;
}

export default function OutletFormModal({
  onClose,
  onSubmit,
}: OutletFormModalProps) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [address, setAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await onSubmit({
        name: name.trim(),
        code: code.trim().toUpperCase(),
        address: address.trim(),
        contactNumber: contactNumber.trim(),
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to create outlet.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <OutletModal
      title="Create Outlet"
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
            value={contactNumber}
            onChange={(event) => setContactNumber(event.target.value)}
            placeholder="01XXXXXXXXX"
            className={outletInputClass}
          />
        </FormField>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        <ModalActions
          onCancel={onClose}
          submitLabel={isSubmitting ? "Creating..." : "Create Outlet"}
        />
      </form>
    </OutletModal>
  );
}
