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

    

}