import { useMemo, useState } from 'react';
import type { Movie, MovieSortOption, WatchStatus } from '../types/movie';
import { useDebounce } from './useDebounce';

const PAGE_SIZE = 8;

export function useMovieFilters(movies: Movie[]) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState<WatchStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<MovieSortOption>('title_asc');
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(searchQuery, 200);

  const filteredMovies = useMemo(() => {
    const normalizedQuery = debouncedSearch.trim().toLowerCase();

    const matches = movies.filter((movie) => {
      const matchesQuery =
        !normalizedQuery ||
        movie.title.toLowerCase().includes(normalizedQuery) ||
        movie.director.toLowerCase().includes(normalizedQuery);

      const matchesGenre =
        selectedGenre === 'all' || movie.genre === selectedGenre;

      const matchesStatus =
        selectedStatus === 'all' || movie.status === selectedStatus;

      return matchesQuery && matchesGenre && matchesStatus;
    });

    return [...matches].sort((a, b) => {
      switch (sortBy) {
        case 'rating_desc':
          return b.rating - a.rating;
        case 'year_desc':
          return b.year - a.year;
        case 'year_asc':
          return a.year - b.year;
        case 'title_asc':
        default:
          return a.title.localeCompare(b.title);
      }
    });
  }, [movies, debouncedSearch, selectedGenre, selectedStatus, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredMovies.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedMovies = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredMovies.slice(start, start + PAGE_SIZE);
  }, [filteredMovies, safePage]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedGenre !== 'all' ||
    selectedStatus !== 'all' ||
    sortBy !== 'title_asc';

  function handleSearchChange(value: string): void {
    setSearchQuery(value);
    setCurrentPage(1);
  }

  function handleGenreChange(value: string): void {
    setSelectedGenre(value);
    setCurrentPage(1);
  }

  function handleStatusChange(value: WatchStatus | 'all'): void {
    setSelectedStatus(value);
    setCurrentPage(1);
  }

  function handleSortChange(value: MovieSortOption): void {
    setSortBy(value);
    setCurrentPage(1);
  }

  function resetFilters(): void {
    setSearchQuery('');
    setSelectedGenre('all');
    setSelectedStatus('all');
    setSortBy('title_asc');
    setCurrentPage(1);
  }

  return {
    searchQuery,
    selectedGenre,
    selectedStatus,
    sortBy,
    currentPage: safePage,
    totalPages,
    filteredCount: filteredMovies.length,
    paginatedMovies,
    hasActiveFilters,
    setCurrentPage,
    handleSearchChange,
    handleGenreChange,
    handleStatusChange,
    handleSortChange,
    resetFilters,
  };
}