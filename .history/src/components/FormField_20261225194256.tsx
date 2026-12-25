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
    return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-[11px] uppercase tracking-wider text-ink"
      >
        {label}
        {required && (
          <span className="text-accent ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}

      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}