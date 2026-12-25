export type WatchStatus = 'want_to_watch' | 'watching' | 'watched';

export type MovieSortOption = 'title_asc' | 'year_desc' | 'year_asc' | 'rating_desc';

export interface Movie {
  id: string;
  title: string;
  year: number;
  rating: number;
  status: WatchStatus;
}