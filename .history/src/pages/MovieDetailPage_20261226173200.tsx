import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMovieStore } from "../store/useMovieStore";
import { useAuthStore } from "../store/useAuthStore";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { MoviePoster } from "../components/MoviePoster";
import { ConfirmModal } from "../components/ConfirmModal";
import { StateFeedback } from "../components/StateFeedback";
import { WATCH_STATUS_LABELS, type WatchStatus } from "../types/movie";
import { ArrowLeft } from "lucide-react";

const STATUS_ORDER: WatchStatus[] = ['want_to_watch', 'watching', 'watched'];

export function MovieDetailPage() {

    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const movies = useMovieStore((state) => state.movies);
    const isLoading = useMovieStore((state) => state.isLoading);
    const isSubmitting = useMovieStore((state) => state.isSubmitting);
    const updateMovieStatus = useMovieStore((state) => state.updateMovieStatus);
    const deleteMovie = useMovieStore((state) => state.deleteMovie);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    const movie = movies.find((item) => item.id === id);

    useDocumentTitle(movie ? `${movie.title} - CineQueue` : `Film Not Found - CineQueue`);

    if (isLoading && !movie) {
        return (<StateFeedback variant="loading" message="Loading film details..." />);
    }

    if (!movie) {
        return (
            <div className="flex flex-col gap-6">
        <Link
          to="/movies"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ink transition-colors w-fit"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Movies
        </Link>
        <StateFeedback
          variant="empty"
          title="Film not found"
          message="This title may have been removed or the link is no longer valid."
          actionLabel="Browse All Films"
          onAction={() => navigate('/movies')}
        />
      </div>
        );
    }

    async function handleConfirmDelete(): Promise<void>{
        if (!movie) return;
        const removed = await deleteMovie(movie.id);

        if (removed) {
            setIsDeleteModalOpen(false);
            navigate('/movies');
        }
    }

    return (
        
    );






    
}