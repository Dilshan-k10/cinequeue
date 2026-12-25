import { AlertCircle, Flim, Loader2 } from "lucide-react";

interface StateFeedbackProps{
    variant: 'loading' | 'error' | 'empty';
    title?: string;
    message: string;
    actionLabel?: string;
    onAction?: () => void;

}

export function StateFeedback({ 
    variant,
    title,
    message,
    actionLabel,
    onAction

}: StateFeedbackProps) {
    const defaltTitle = variant === 'loading' ? 'Loading Catalog' : variant === 'error' ? 'Unable to load films' : 'No matching films';

    
    

}
    