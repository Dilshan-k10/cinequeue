import { useEffect } from "react";

interface ConfirmModalProps {
    title: string;
    message: string;
    c
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
}