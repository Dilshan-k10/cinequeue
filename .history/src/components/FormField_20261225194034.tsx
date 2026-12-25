import type { ReactNode } from "react";

interface FormFieldProps {
    id: string;
    label: string;
    children: ReactNode;
    required?: boolean;
    error?: str
}