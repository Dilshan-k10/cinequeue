import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useMovieStore } from "../store/useMovieStore";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { MovieCard } from "../components/MovieCard";
import { MoviePoster } from "../components/MoviePoster";
import { StateFeedback } from "../components/StateFeedback";

export function HomePage() {
    

    useDocumentTitle('Home');

    const movies = useMovieStore((state) => state.movies);
    const isLoading = useMovieStore((state) => state.isLoading);
    const error = useMovieStore((state) => state.error);
    const fetchMovies = useMovieStore((state) => state.fetchMovies);

    const featruedMovies = movies.find((m) => m.id === 'mov-002') ?? movies[0];
    const recentMovies = movies.slice(0, 4);


    return (
    <div className="flex flex-col gap-14 sm:gap-20">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-start">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-5">
            CineQueue Archival Watchlist · {movies.length}{' '}
            {movies.length === 1 ? 'Film' : 'Films'} Cataloged
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-ink mb-6">
            Curate what stays with you.
          </h1>

          <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed mb-8">
            An archival movie watchlist and catalog for lovers of cinema. Record
            your personal canon, track viewing progress, and revisit the films
            that shape how you see the world.
          </p>

          <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
            <Link
              to="/movies"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-accent-ink text-sm font-medium rounded-[3px] transition-colors"
            >
              Explore Watchlist
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/watchlist/add"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-line bg-surface hover:border-ink text-ink text-sm font-medium rounded-[3px] transition-colors"
            >
              Add a Film
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          {featuredMovie ? (
            <Link
              to={`/movies/${featuredMovie.id}`}
              className="group w-full max-w-xs border border-line bg-surface p-4 rounded-[3px] transition-colors hover:border-accent"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted mb-3">
                Featured Pick · {featuredMovie.year} ·{' '}
                {featuredMovie.runtimeMinutes} Min
              </p>
              <MoviePoster movie={featuredMovie} />
              <p className="mt-3 font-mono text-[11px] text-muted truncate group-hover:text-ink transition-colors">
                {featuredMovie.title} ({featuredMovie.year}) · Dir.{' '}
                {featuredMovie.director}
              </p>
            </Link>
          ) : (
            <div className="w-full max-w-xs aspect-[2/3] border border-line bg-surface-subtle rounded-[3px]" />
          )}
        </div>
      </section>

      <section className="border-t border-line pt-10">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2 className="font-serif text-3xl text-ink">Recently Added</h2>
          <Link
            to="/movies"
            className="font-mono text-xs uppercase tracking-wider text-muted hover:text-accent transition-colors inline-flex items-center gap-1"
          >
            View All ({movies.length})
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {isLoading && movies.length === 0 ? (
          <StateFeedback
            variant="loading"
            message="Fetching your film catalog from the archive..."
          />
        ) : error && movies.length === 0 ? (
          <StateFeedback
            variant="error"
            message={error}
            actionLabel="Retry"
            onAction={() => void fetchMovies()}
          />
        ) : recentMovies.length === 0 ? (
          <StateFeedback
            variant="empty"
            message="Your watchlist is empty. Add your first film to get started."
          />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {recentMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );



}