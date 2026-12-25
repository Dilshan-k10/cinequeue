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

    

}