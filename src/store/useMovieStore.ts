import { create } from 'zustand';
import type { Movie, MovieFormData, WatchStatus } from '../types/movie';
import { fetchMoviesRequest, createMovieRequest, updateMovieRequest, deleteMovieRequest } from '../services/movieService';
import { useToastStore } from './useToastStore';

interface MovieState{
    movies: Movie[];
    isLoading: boolean;
    isSubmitting: boolean;
    hasLoaded: boolean;
    error: string | null;
    fetchMovies: () => Promise<void>;
    createMovie: (formData: MovieFormData) => Promise<Movie | null>;
    updateMovie: (id: string, formData: MovieFormData) => Promise<Movie | null>;
    updateMovieStatus: (id: string, status: WatchStatus) => Promise<void>;
    deleteMovie: (id: string) => Promise<boolean>;
    clearError: () => void;
}

export const useMovieStore = create<MovieState>((set, get) => ({
    movies: [],
    isLoading: false,
    isSubmitting: false,
    hasLoaded: false,
    error: null,

    fetchMovies: async () => { 
        set({ isLoading: true, error: null });
        try {
            const movies = await fetchMoviesRequest();
            set({ movies, isLoading: false, hasLoaded: true, error: null });

        } catch (err) {
            const message = err instanceof Error ? err.message : 'Unable to load movies.';
            set({ isLoading: false, error: message });
        }
    },

    createMovie: async (formData) => { 
        set({ isSubmitting: true, error: null });
        try {
            const created = await createMovieRequest(formData);
            set((state) => ({
                movies: [created, ...state.movies],
                isSubmitting: false,
            }));
            useToastStore.getState().addToast(`Added "${created.title}".`, 'success');
            return created;
            
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Unable to add movie.';
            set({ isSubmitting: false, error: message });
            useToastStore.getState().addToast(message, 'error');
            return null;
        }
    },

    updateMovie: async (id, formData) => {
    set({ isSubmitting: true, error: null });
    try {
      const updated = await updateMovieRequest(id, formData);
      set((state) => ({
        movies: state.movies.map((m) => (m.id === id ? updated : m)),
        isSubmitting: false,
      }));
      useToastStore.getState().addToast(`Updated "${updated.title}".`, 'success');
      return updated;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to update movie.';
      set({ isSubmitting: false, error: message });
      useToastStore.getState().addToast(message, 'error');
      return null;
    }
    },
    
    updateMovieStatus: async (id, nextStatus) => {
    const previousMovies = get().movies;
    const target = previousMovies.find((m) => m.id === id);
    if (!target || target.status === nextStatus) return;

    // Optimistic immediate UI update
    const updatedCandidate: Movie = { ...target, status: nextStatus };
    set({
      movies: previousMovies.map((m) => (m.id === id ? updatedCandidate : m)),
    });

    try {
      await updateMovieRequest(id, {
  title: updatedCandidate.title,
  director: updatedCandidate.director,
  year: updatedCandidate.year,
  genre: updatedCandidate.genre,
  runtimeMinutes: updatedCandidate.runtimeMinutes,
  rating: updatedCandidate.rating,
  status: updatedCandidate.status,
  posterUrl: updatedCandidate.posterUrl,
  posterPalette: updatedCandidate.posterPalette,
  synopsis: updatedCandidate.synopsis,
  personalNote: updatedCandidate.personalNote,
});
      useToastStore.getState().addToast(`Status updated for "${target.title}".`, 'success');
    } catch (err) {
      // Roll back on failure
      set({ movies: previousMovies });
      const message =
        err instanceof Error ? err.message : 'Status update failed — reverted.';
      useToastStore.getState().addToast(message, 'error');
    }
    },
    
    deleteMovie: async (id) => {
    set({ isSubmitting: true, error: null });
    try {
      const target = get().movies.find((m) => m.id === id);
      await deleteMovieRequest(id);
      set((state) => ({
        movies: state.movies.filter((m) => m.id !== id),
        isSubmitting: false,
      }));
      useToastStore
        .getState()
        .addToast(`Removed "${target?.title ?? 'film'}".`, 'info');
      return true;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to delete movie.';
      set({ isSubmitting: false, error: message });
      useToastStore.getState().addToast(message, 'error');
      return false;
    }
    },
    
    clearError: () => set({ error: null }),
}));

