import { AlertCircle, Film, Loader2 } from "lucide-react";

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
    const defaultTitle = variant === 'loading' ? 'Loading Catalog' : variant === 'error' ? 'Unable to load films' : 'No matching films';

    return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      aria-live="polite"
      className="w-full border border-line bg-surface rounded-[3px] px-6 py-14 text-center flex flex-col items-center justify-center"
    >
      {variant === 'loading' && (
        <Loader2
          className="h-6 w-6 text-accent animate-spin mb-4"
          aria-hidden="true"
        />
      )}
      {variant === 'error' && (
        <AlertCircle
          className="h-6 w-6 text-danger mb-4"
          aria-hidden="true"
        />
      )}
      {variant === 'empty' && (
        <Film className="h-6 w-6 text-muted mb-4" aria-hidden="true" />
      )}

      <h2 className="font-serif text-3xl text-ink mb-2">
        {title ?? defaultTitle}
      </h2>
      <p className="text-sm text-muted max-w-md">{message}</p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 px-4 py-2 border border-line bg-paper hover:border-accent text-ink text-xs font-mono uppercase tracking-wider rounded-[3px] cursor-pointer transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
    

}
    