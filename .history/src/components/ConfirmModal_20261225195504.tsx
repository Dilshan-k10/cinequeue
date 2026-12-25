import { useEffect } from "react";

interface ConfirmModalProps {
    title: string;
    message: string;
    confirmLable?: string;
    cancelLable?: string;
    isBusy?: sti
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
}