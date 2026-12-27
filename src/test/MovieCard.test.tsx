import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { MovieCard } from '../components/MovieCard';
import type { Movie } from '../types/movie';

const sampleMovie: Movie = {
  id: 'mov-001',
  title: 'In the Mood for Love',
  director: 'Wong Kar-wai',
  year: 2000,
  genre: 'Romance',
  runtimeMinutes: 98,
  rating: 8.9,
  status: 'watched',
  posterUrl: '',
  posterPalette: '#7A1F1D',
  synopsis: 'Two neighbors form a quiet bond in 1962 Hong Kong.',
};

describe('MovieCard', () => {
  it('renders title, director, year, rating, status, and detail link', () => {
    render(
      <MemoryRouter>
        <MovieCard movie={sampleMovie} />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'In the Mood for Love' })).toBeInTheDocument();
    expect(screen.getByText(/Wong Kar-wai · 2000/)).toBeInTheDocument();
    expect(screen.getByText('8.9')).toBeInTheDocument();
    expect(screen.getByText('Watched')).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/movies/mov-001');
  });
});