import { useEffect } from "react";

interface ConfirmModalProps {
    title: string;
    message: string;
    co
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
}