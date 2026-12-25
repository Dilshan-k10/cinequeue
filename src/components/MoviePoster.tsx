import { useState } from "react";
import type { Movie } from "../types/movie";

interface MoviePosterProps{
    movie: Pick<Movie, 'title' | 'director' | 'year' | 'posterUrl' | 'posterPalette' | 'genre'>;
    className?: string;
    size?: 'card' | 'detail';
}

export function MoviePoster({
    movie,
    className = '',
    size = 'card'
}: MoviePosterProps) {

    const [imageFailed, setImageFailed] = useState(false);
    const showImage = Boolean(movie.posterUrl) && !imageFailed;

    if (showImage) {
        return (
            <div className={`relative aspect-[2/3] w-full overflow-hidden rounded-[3px] border border-line bg-surface-subtle ${className}`}>

                <img
                    src={movie.posterUrl}
                    alt={`Poster for ${movie.title} (${movie.year})`}
                    onError={() => setImageFailed(true)}
                    loading="lazy"
                    className="h-full w-full object-cover"
                />
            </div>
        );
    }

    return (
    <div
      style={{ backgroundColor: movie.posterPalette || '#2B2D2F' }}
      className={`relative aspect-[2/3] w-full overflow-hidden rounded-[3px] border border-line p-4 flex flex-col justify-between text-[#F4F1EA] select-none ${className}`}
      role="img"
      aria-label={`Typographic poster for ${movie.title} (${movie.year}) directed by ${movie.director}`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-[#F4F1EA]/75 border-b border-[#F4F1EA]/25 pb-2">
        <span>{movie.genre}</span>
        <span>{movie.year}</span>
      </div>

      <div className="my-auto py-4">
        <p
          className={`font-serif leading-[1.02] tracking-tight text-[#F4F1EA] ${
            size === 'detail' ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-[1.7rem]'
          }`}
        >
          {movie.title}
        </p>
      </div>

      <div className="border-t border-[#F4F1EA]/25 pt-2 flex items-center justify-between font-mono text-[10px] tracking-wider uppercase text-[#F4F1EA]/80">
        <span className="truncate pr-2">{movie.director}</span>
        <span aria-hidden="true">35MM</span>
      </div>
    </div>
  );

}