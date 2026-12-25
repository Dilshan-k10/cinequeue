import { useEffect } from "react";

interface ConfirmModalProps {
    title: string;
    message: string;
    confir
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
}