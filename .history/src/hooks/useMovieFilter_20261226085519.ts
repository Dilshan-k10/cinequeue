import { useMemo, useState } from "react";
import type { Movie, MovieSortOption, WatchStatus } from "../types/movie";
import { useDebounce } from "./useDebounce";

const PAGE_SIZE = 8;

export function useMovieFilters(movies: Movie[]) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedGenre, setSelectedGenre] = useState('all');
    const [selectedStatus, setSelectedStatus] = useState<WatchStatus | 'all'>('all');
    const [sortBy, setSortBy] = useState<MovieSortOption>('title_asc');
    const [currentPage, setCurrentPage] = useState(1);

const deBouncedSearch = useDebounce(searchQuery, 200);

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

    }
        