export type WatchStatus = 'want_to_watch' | 'watching' | 'watched';

export type MovieSortOption = 'title_asc' | 'year_desc' | 'year_asc' | 'rating_desc';

export interface Movie {
  id: string;
  title: string;
  director: string;
  year: number;
  genre: string;
  runtimeMinutes: number;
  rating: number;
  status: WatchStatus;
  posterUrl: string;
  posterPalette: string;
  synopsis: string;
  personalNote?: string;
}

export type MovieFormData = Omit<Movie, 'id'>;

export const WATCH_STATUS_LABELS: Record<WatchStatus, string> = {
  want_to_watch: 'Want to Watch',
  watching: 'Watching',
  watched: 'Watched',
};

export const GENRE_OPTIONS = [
  'Drama',
  'Romance',
  'Sci-Fi',
  'Thriller',
  'Animation',
  'Crime',
  'Documentary',
    'Mystery',
    'Action'
  
] as const;