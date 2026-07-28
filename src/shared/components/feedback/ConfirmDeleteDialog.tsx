import { AlertTriangle } from 'lucide-react';
import { Modal } from '@/shared/components/ui/Modal';
import { Button } from '@/shared/components/ui/Button';

export interface ConfirmDeleteDialogProps {
  isOpen: boolean;
  title?: string;
  itemLabel: string;
  isDeleting?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmDeleteDialog({
  isOpen,
  title = 'Delete this item?',
  itemLabel,
  isDeleting,
  onCancel,
  onConfirm,
}: ConfirmDeleteDialogProps) {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} title={title}>
      <div className="flex gap-3 rounded-md bg-ember/5 p-3 text-sm text-ink-700">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
        <p>
          This will permanently delete <span className="font-medium text-ink-900">{itemLabel}</span>.
          This action can't be undone.
        </p>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel} disabled={isDeleting}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} isLoading={isDeleting}>
          Delete
        </Button>
      </div>
    </Modal>
  );
}
