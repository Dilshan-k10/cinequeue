import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { MoviePoster } from './MoviePoster';
import { StatusBadge } from './StatusBadge';
import { RatingBadge } from './RatingBadge';

interface MovieCardProps{
    movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="group flex flex-col">
      <Link
        to={`/movies/${movie.id}`}
        className="flex flex-col rounded-[3px] focus-visible:outline-2 focus-visible:outline-accent"
      >
        <div className="transition-opacity duration-200 group-hover:opacity-90">
          <MoviePoster movie={movie} />
        </div>

        <div className="mt-3 flex items-start justify-between gap-2">
          <h3 className="font-sans text-sm font-medium text-ink leading-snug group-hover:text-accent transition-colors line-clamp-1">
            {movie.title}
          </h3>
          <RatingBadge rating={movie.rating} className="shrink-0 mt-0.5" />
        </div>

        <p className="mt-0.5 font-mono text-[11px] text-muted truncate">
          {movie.director} · {movie.year}
        </p>

        <div className="mt-2">
          <StatusBadge status={movie.status} />
        </div>
      </Link>
    </article>
  );
}