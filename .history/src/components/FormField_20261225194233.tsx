import type { ReactNode } from "react";

interface FormFieldProps {
    id: string;
    label: string;
    children: ReactNode;
    required?: boolean;
    error?: string;
    hint?: string;

}

export function FormField({ 
    id,
    label,
    children,
    required = false,
    error,
    hint,
}: FormFieldProps) {
    
}