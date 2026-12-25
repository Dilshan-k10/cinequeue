import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { MoviePoster } from './MoviePoster';
import { StatusBadge } from './StatusBadge';
import { RatingBadge } from './RatingBadge';

interface MovieCardProps{
    movie: Movie;
}

