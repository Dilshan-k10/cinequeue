import { create } from 'zustand';
import type { Movie, MovieFormData, WatchStatus } from '../types/movie';
import {fetchMovies, crea} from '../services/movieService';