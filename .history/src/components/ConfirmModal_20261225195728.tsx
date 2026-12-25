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
    


}: ConfirmModalProps) {
    
}