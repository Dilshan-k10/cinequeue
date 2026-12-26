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

    const featuredMovies = movies.find((m) => m.id === 'mov-002') ?? movies[0];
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
5. src/pages/MoviesPage.tsx
TypeScript
import { Info } from 'lucide-react';
import { useMovieStore } from '../store/useMovieStore';
import { useMovieFilters } from '../hooks/useMovieFilters';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SearchFilterBar } from '../components/SearchFilterBar';
import { MovieCard } from '../components/MovieCard';
import { StateFeedback } from '../components/StateFeedback';

export function MoviesPage() {
  useDocumentTitle('All Films');

  const movies = useMovieStore((state) => state.movies);
  const isLoading = useMovieStore((state) => state.isLoading);
  const error = useMovieStore((state) => state.error);
  const fetchMovies = useMovieStore((state) => state.fetchMovies);

  const {
    searchQuery,
    selectedGenre,
    selectedStatus,
    sortBy,
    currentPage,
    totalPages,
    filteredCount,
    paginatedMovies,
    hasActiveFilters,
    setCurrentPage,
    handleSearchChange,
    handleGenreChange,
    handleStatusChange,
    handleSortChange,
    resetFilters,
  } = useMovieFilters(movies);

  return (
    <div className="flex flex-col gap-6">
      <div
        role="note"
        className="flex items-center gap-2.5 border border-line bg-surface rounded-[3px] px-4 py-2.5 text-xs font-mono text-muted"
      >
        <Info className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
        <span>
          Changes are stored in client state and reset on page refresh.
        </span>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-baseline gap-3">
          <h1 className="font-serif text-4xl sm:text-5xl text-ink">
            All Films
          </h1>
          <span className="font-mono text-xs uppercase tracking-widest text-muted tabular-nums">
            {filteredCount} {filteredCount === 1 ? 'Title' : 'Titles'}
          </span>
        </div>

        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          selectedGenre={selectedGenre}
          onGenreChange={handleGenreChange}
          selectedStatus={selectedStatus}
          onStatusChange={handleStatusChange}
          sortBy={sortBy}
          onSortChange={handleSortChange}
          onReset={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      {isLoading && movies.length === 0 ? (
        <StateFeedback
          variant="loading"
          message="Loading the film catalog from movies.json..."
        />
      ) : error && movies.length === 0 ? (
        <StateFeedback
          variant="error"
          message={error}
          actionLabel="Try Again"
          onAction={() => void fetchMovies()}
        />
      ) : paginatedMovies.length === 0 ? (
        <StateFeedback
          variant="empty"
          title="No matching films"
          message={
            hasActiveFilters
              ? 'No titles matched your current search or filter selection.'
              : 'Your watchlist has no films yet.'
          }
          actionLabel={hasActiveFilters ? 'Clear Filters' : undefined}
          onAction={hasActiveFilters ? resetFilters : undefined}
        />
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 pt-2">
            {paginatedMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Catalog pagination"
              className="mt-6 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 border border-line bg-surface text-xs font-mono text-ink rounded-[3px] hover:border-accent cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, index) => {
                const pageNumber = index + 1;
                const isActive = pageNumber === currentPage;
                return (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setCurrentPage(pageNumber)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`h-8 w-8 text-xs font-mono rounded-[3px] border cursor-pointer transition-colors ${
                      isActive
                        ? 'border-accent text-accent font-medium bg-surface'
                        : 'border-line bg-surface text-muted hover:text-ink hover:border-ink'
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 border border-line bg-surface text-xs font-mono text-ink rounded-[3px] hover:border-accent cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );



}