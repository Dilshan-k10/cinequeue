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


    



}