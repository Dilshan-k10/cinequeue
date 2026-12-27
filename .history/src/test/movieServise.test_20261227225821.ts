import { afterEach, describe, expect, it, vi } from 'vitest';
import { createMovieRequest, fetchMoviesFromJson } from '../services/movieService';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('movieService', () => {
  it('fetches and returns movie records from movies.json', async () => {
    const mockMovies = [
      {
        id: 'mov-test-1',
        title: 'In the Mood for Love',
        director: 'Wong Kar-wai',
        year: 2000,
        genre: 'Romance',
        runtimeMinutes: 98,
        rating: 8.9,
        status: 'watched' as const,
        posterUrl: '',
        posterPalette: '#7A1F1D',
        synopsis: 'Two neighbors form a quiet bond in 1962 Hong Kong.',
      },
    ];

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => mockMovies,
    } as Response);

    const result = await fetchMoviesFromJson();
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('In the Mood for Love');
  });

  it('throws a clear error when fetch returns a non-OK status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 404,
    } as Response);

    await expect(fetchMoviesFromJson()).rejects.toThrow('HTTP 404');
  });

  it('rejects creating a movie with an empty title', async () => {
    await expect(
      createMovieRequest({
        title: '   ',
        director: 'Test Director',
        year: 2026,
        genre: 'Drama',
        runtimeMinutes: 100,
        rating: 8,
        status: 'want_to_watch',
        posterUrl: '',
        posterPalette: '',
        synopsis: 'A sufficiently long test synopsis.',
      })
    ).rejects.toThrow('Movie title is required.');
  });
});