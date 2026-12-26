import { Info } from "lucide-react";
import { useMovieStore } from "../store/useMovieStore";
import { useMovieFilters } from "../hooks/useMovieFilter";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { SearchFilterBar } from "../components/SearchFilterBar";
import { MovieCard } from "../components/MovieCard";
import { StateFeedback } from "../components/StateFeedback";


export function MoviePage() {
    useDocumentTitle('All Movies');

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
