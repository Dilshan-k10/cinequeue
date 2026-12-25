import { create } from 'zustand';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastItem { 
    id: string 
    message: string;
    variant: ToastVariant;
}

interface ToastState { 
    toasts: ToastItem[];
    addToast: (message: string, variant?: ToastVariant) => void;
    removeToast: (id: string) => void;
}

const TOAST_DURATION = 3500; // Auto Dismiss Duration

export const useToastStore = create<ToastState>((set) => ({
    toasts: [],
    
}));
