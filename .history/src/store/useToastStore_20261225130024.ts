import { create } from 'zustand';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastItem { 
    id: string 
    message: string;
    variant: ToastVariant;
    duration?: number; // in milliseconds
}