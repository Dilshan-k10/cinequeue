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

}

const deBouncedSearch = useDebounce(searchQuery, 200);

const filteredMovies = use