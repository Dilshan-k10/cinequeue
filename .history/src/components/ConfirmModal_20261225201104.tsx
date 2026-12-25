import { useEffect } from "react";

interface ConfirmModalProps {
    title: string;
    message: string;
    confirmLable?: string;
    cancelLable?: string;
    isBusy?: string;
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
}

export function ConfirmModal({
    title,
    message,
    confirmLable = "Confirm",
    cancelLable = "Cancel",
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

    

}