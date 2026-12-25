import { create } from 'zustand';
import type { Movie, MovieFormData, WatchStatus } from '../types/movie';
import {fetchMovies, createMovie, updateMovie, dele} from '../services/movieService';