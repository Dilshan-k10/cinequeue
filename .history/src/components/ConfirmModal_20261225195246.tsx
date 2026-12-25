import { useEffect } from "react";

interface ConfirmModalProps {
    title: string;
    message: string;
    confirmLable
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
}