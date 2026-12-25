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
            <div>
                
            </div>
        )
    }

}