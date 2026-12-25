import { AlertCircle, Flim, Loader2 } from "lucide-react";

interface StateFeedbackProps{
    varient: 'loading' | 'error' | 'empty';
    title?: string;
    message: string;
    actionLabel?: string;
    onAction?: () => void;

}

export function StateFeedback({ 
    varient,
    
});
    