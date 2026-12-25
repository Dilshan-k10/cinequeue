import type { WatchStatus } from '../types/movie';
import { WATCH_STATUS_LABELS } from '../types/movie';

interface StatusBadgeProps {
  status: WatchStatus;
  className?: string;
}

const DOT_COLORS: Record<WatchStatus, string> = {
  watched: 'bg-watched',
  watching: 'bg-watching',
  want_to_watch: 'bg-queued',
};

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full shrink-0 ${DOT_COLORS[status]}`}
        aria-hidden="true"
      />
      <span>{WATCH_STATUS_LABELS[status]}</span>
    </span>
  );
}