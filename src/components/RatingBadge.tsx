import { Star } from 'lucide-react';

interface RatingBadgeProps {
  rating: number;
  className?: string;
}

export function RatingBadge({ rating, className = '' }: RatingBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-mono text-xs tabular-nums text-ink ${className}`}
      aria-label={`Rated ${rating.toFixed(1)} out of 10`}
    >
      <Star
        className="h-3.5 w-3.5 text-accent fill-accent shrink-0"
        aria-hidden="true"
      />
      <span>{rating.toFixed(1)}</span>
    </span>
  );
}