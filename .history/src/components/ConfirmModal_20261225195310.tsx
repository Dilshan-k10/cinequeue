import { useEffect } from "react";

interface ConfirmModalProps {
    title: string;
    message: string;
    confirmLable?: string;
    cancelLable?:
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
}