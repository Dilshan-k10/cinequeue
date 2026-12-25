import { create } from 'zustand';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastItem { 
    id: string 
    message: string;
    variant: ToastVariant;
}

interface ToastState { 
    toasts: ToastItem[];
    
}