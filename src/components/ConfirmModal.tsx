import { useEffect } from "react";

interface ConfirmModalProps {
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    isBusy?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
}

export function ConfirmModal({
    title,
    message,
    confirmLabel = "Confirm Delete",
    cancelLabel = "Cancel",
    isBusy = false,
    onConfirm,
    onCancel,
    isOpen
}: ConfirmModalProps) {
    useEffect(() => {
        if (!isOpen) return;

        function handleKeyDown(event: KeyboardEvent): void {
            if (event.key === 'Escape' && !isBusy) {
                onCancel();
            }
        }
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, isBusy, onCancel]);

    if (!isOpen) return null;

    return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      aria-describedby="confirm-modal-desc"
    >
      <div className="w-full max-w-md border border-line bg-surface rounded-[3px] p-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-2">
          Confirm Action
        </p>
        <h2
          id="confirm-modal-title"
          className="font-serif text-3xl text-ink mb-2"
        >
          {title}
        </h2>
        <p id="confirm-modal-desc" className="text-sm text-muted mb-6">
          {message}
        </p>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isBusy}
            className="px-4 py-2 border border-line text-ink text-sm rounded-[3px] hover:border-ink cursor-pointer disabled:opacity-50 transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isBusy}
            className="px-4 py-2 bg-danger text-white text-sm font-medium rounded-[3px] hover:opacity-90 cursor-pointer disabled:opacity-50 transition-opacity"
          >
            {isBusy ? 'Removing...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );

}