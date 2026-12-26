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
    

}
