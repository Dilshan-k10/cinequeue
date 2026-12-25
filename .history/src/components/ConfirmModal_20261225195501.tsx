import { useEffect } from "react";

interface ConfirmModalProps {
    title: string;
    message: string;
    confirmLable?: string;
    cancelLable?: string;
    isBusy?: 
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
}