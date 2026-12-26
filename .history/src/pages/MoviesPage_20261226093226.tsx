import { Info } from "lucide-react";
import { useMovieStore } from "../store/useMovieStore";
import { useMovieFilters } from "../hooks/useMovieFilter";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { SearchFilterBar } from "../components/SearchFilterBar";
import { MovieCard } from "../components/MovieCard";
import { StateFeedback } from "../components/StateFeedback";


export function MoviePage() {
    useDocumentTitle('My Movies');

    const movies = useMovieStore((state) => state.movies);
    const isLoading = useMovieStore((state) => state.isLoading);
    const error = useMovieStore((state) => state.error);
    const fetchMovies = useMovieStore((state) => state.fetchMovies);

    const {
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
    } = useMovieFilters(movies);

    const filteredAndSortedMovies = movies
        .filter((movie) => {
            const matchesSearch = movie.title
                .toLowerCase()
                .includes(searchQuery.toLowerCase());
            const matchesGenre = selectedGenre === 'all' || movie.genre === selectedGenre;
            const matchesStatus = selectedStatus === 'all' || movie.status === selectedStatus;

            return matchesSearch && matchesGenre && matchesStatus;
        })
        .sort((a, b) => {
            if (sortBy === 'title') {
                return a.title.localeCompare(b.title);
            }
            if (sortBy === 'year') {
                return b.year - a.year;
            }
            if (sortBy === 'rating') {
                return (b.rating ?? 0) - (a.rating ?? 0);
            }
            return 0;
        });

    return (
        <div className="flex flex-col gap-8">
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="font-serif text-3xl text-ink">My Movies</h1>
                    <p className="text-muted">
                        {movies.length} {movies.length === 1 ? 'film' : 'films'} in your archive
                    </p>
                </div>
            </header>

            <SearchFilterBar
                searchQuery={searchQuery}
                onSearchChange={onSearchChange}
                selectedGenre={selectedGenre}
                onGenreChange={onGenreChange}
                selectedStatus={selectedStatus}
                onStatusChange={onStatusChange}
                sortBy={sortBy}
                onSortChange={onSortChange}
                onReset={onReset}
                hasActiveFilters={hasActiveFilters}
            />

            {isLoading && movies.length === 0 ? (
                <StateFeedback
                    variant="loading"
                    message="Unveiling your
}
