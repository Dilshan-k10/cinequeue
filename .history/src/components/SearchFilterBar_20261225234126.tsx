import { Link } from 'react-router-dom';
import { Plus, Search, X } from 'lucide-react';
import {
  GENRE_OPTIONS,
  WATCH_STATUS_LABELS,
  type MovieSortOption,
  type WatchStatus,
} from '../types/movie';

interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedGenre: string;
  onGenreChange: (value: string) => void;
  selectedStatus: WatchStatus | 'all';
  onStatusChange: (value: WatchStatus | 'all') => void;
  sortBy: MovieSortOption;
  onSortChange: (value: MovieSortOption) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

const inputBaseClass =
  'border border-line bg-surface text-ink text-sm rounded-[3px] px-3 py-2 focus:border-accent focus:outline-none transition-colors';

export function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedGenre,
  onGenreChange,
  selectedStatus,
  onStatusChange,
  sortBy,
  onSortChange,
  onReset,
  hasActiveFilters,
}: SearchFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative flex-1 min-w-0">
        <label htmlFor="movie-search" className="sr-only">
          Search films by title or director
        </label>
        <Search
          className="h-4 w-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          id="movie-search"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search title or director..."
          className={`${inputBaseClass} w-full pl-9`}
        />
      </div>

      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
        <div>
          <label htmlFor="genre-filter" className="sr-only">
            Filter by genre
          </label>
          <select
            id="genre-filter"
            value={selectedGenre}
            onChange={(e) => onGenreChange(e.target.value)}
            className={`${inputBaseClass} w-full sm:w-auto cursor-pointer`}
          >
            <option value="all">Genre: All</option>
            {GENRE_OPTIONS.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="status-filter" className="sr-only">
            Filter by watch status
          </label>
          <select
            id="status-filter"
            value={selectedStatus}
            onChange={(e) =>
              onStatusChange(e.target.value as WatchStatus | 'all')
            }
            className={`${inputBaseClass} w-full sm:w-auto cursor-pointer`}
          >
            <option value="all">Status: All</option>
            {(Object.keys(WATCH_STATUS_LABELS) as WatchStatus[]).map(
              (status) => (
                <option key={status} value={status}>
                  {WATCH_STATUS_LABELS[status]}
                </option>
              )
            )}
          </select>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="sort-select" className="sr-only">
            Sort films
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as MovieSortOption)}
            className={`${inputBaseClass} w-full sm:w-auto cursor-pointer`}
          >
            <option value="title_asc">Sort: Title (A–Z)</option>
            <option value="rating_desc">Sort: Highest Rated</option>
            <option value="year_desc">Sort: Newest First</option>
            <option value="year_asc">Sort: Oldest First</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1 px-2.5 py-2 text-xs font-mono uppercase tracking-wider text-muted hover:text-ink cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        )}

        <Link
          to="/watchlist/add"
          className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-accent hover:bg-accent-hover text-accent-ink text-sm font-medium rounded-[3px] transition-colors shrink-0"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Movie
        </Link>
      </div>
    </div>
  );
}