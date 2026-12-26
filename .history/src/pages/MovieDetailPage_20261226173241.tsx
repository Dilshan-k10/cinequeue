import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMovieStore } from "../store/useMovieStore";
import { useAuthStore } from "../store/useAuthStore";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { MoviePoster } from "../components/MoviePoster";
import { ConfirmModal } from "../components/ConfirmModal";
import { StateFeedback } from "../components/StateFeedback";
import { WATCH_STATUS_LABELS, type WatchStatus } from "../types/movie";
import { ArrowLeft, Pencil, Star, Trash2 } from "lucide-react";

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
        <div className="flex flex-col gap-8">
      <Link
        to="/movies"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ink transition-colors w-fit"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Movies
      </Link>

      <article className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="md:col-span-4 max-w-xs w-full mx-auto md:mx-0">
          <MoviePoster movie={movie} size="detail" />
        </div>

        <div className="md:col-span-8 flex flex-col gap-6">
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-ink mb-4">
              {movie.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border border-line bg-surface rounded-[3px] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-muted tabular-nums">
              <span className="text-ink">{movie.year}</span>
              <span aria-hidden="true">·</span>
              <span>{movie.runtimeMinutes} Min</span>
              <span aria-hidden="true">·</span>
              <span>{movie.genre}</span>
              <span aria-hidden="true">·</span>
              <span className="text-ink">{movie.director}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-ink">
                <Star
                  className="h-3.5 w-3.5 text-accent fill-accent"
                  aria-hidden="true"
                />
                {movie.rating.toFixed(1)}
              </span>
            </div>
          </div>

          <div
            role="group"
            aria-label="Update watch status"
            className="flex flex-wrap gap-2"
          >
            {STATUS_ORDER.map((status) => {
              const isActive = movie.status === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => void updateMovieStatusOptimistic(movie.id, status)}
                  aria-pressed={isActive}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-accent border-accent text-accent-ink'
                      : 'bg-transparent border-line text-muted hover:text-ink hover:border-ink'
                  }`}
                >
                  {WATCH_STATUS_LABELS[status]}
                </button>
              );
            })}
          </div>

          <p className="text-base text-ink/90 leading-relaxed max-w-2xl">
            {movie.synopsis}
          </p>

          {movie.personalNote && (
            <div className="border border-line border-l-2 border-l-accent bg-surface rounded-[3px] p-5 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-2">
                Personal Notes
              </p>
              <p className="text-sm text-ink/90 leading-relaxed">
                {movie.personalNote}
              </p>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  to={`/watchlist/edit/${movie.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-hover text-accent-ink text-sm font-medium rounded-[3px] transition-colors"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  Edit Film
                </Link>
                <button
                  type="button"
                  onClick={() => setIsDeleteModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-danger/60 text-danger hover:bg-danger/10 text-sm font-medium rounded-[3px] cursor-pointer transition-colors"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  Delete Film
                </button>
              </>
            ) : (
              <p className="text-xs font-mono text-muted">
                Want to edit or remove this title?{' '}
                <Link
                  to="/login"
                  className="text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  Sign in to manage your watchlist
                </Link>
                .
              </p>
            )}
          </div>
        </div>
      </article>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Remove this film?"
        message={`"${movie.title}" will be removed from your current watchlist session.`}
        confirmLabel="Delete Film"
        isBusy={isSubmitting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setIsDeleteModalOpen(false)}
      />
    </div>
    );






    
}