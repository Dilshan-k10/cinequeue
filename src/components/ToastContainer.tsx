import { X } from "lucide-react";
import { useToastStore, type ToastVariant } from "../store/useToastStore";

const VARIANT_STYLES: Record<ToastVariant, string> = {
    success: 'border-l-4 border-l-watched',
    error: 'border-l-4 border-l-danger',
    info: 'border-l-4 border-l-accent',
};

export function ToastContainer() {
    const toasts = useToastStore((state) => state.toasts);
    const removeToast = useToastStore((state) => state.removeToast);

    if (toasts.length === 0) return null;

    return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`flex items-start justify-between gap-3 border border-line bg-surface text-ink px-4 py-3 rounded-[3px] text-sm ${VARIANT_STYLES[toast.variant]}`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-muted hover:text-ink cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );

}