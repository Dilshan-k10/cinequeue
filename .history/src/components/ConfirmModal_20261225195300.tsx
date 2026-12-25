import { useEffect } from "react";

interface ConfirmModalProps {
    title: string;
    message: string;
    confirmLable?: string;
    cancle
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
}