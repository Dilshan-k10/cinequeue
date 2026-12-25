import { useEffect } from "react";

interface ConfirmModalProps {
    title: string;
    message: string;
    confirmLable?: string;
    
    onConfirm: () => void;
    onCancel: () => void;
    isOpen: boolean;
}