import { useMemo, useState } from "react";
import type { Movie, MovieSortOption, WatchStatus } from "../types/movie";
import { useDebounce } from "./useDebounce";

const PAGE_SIZE = 8;

export function useMovieFilters(movies: Movie[]) {
    const [searchQuery, setSearchQuery] = useState('');
    
}