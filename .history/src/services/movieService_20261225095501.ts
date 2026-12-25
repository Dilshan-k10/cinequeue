import type { Movie, MovieFormData } from '../types/movie';

const MOVIES_DATA_URL = `${import.meta.env.BASE_URL}data/movies.json`;

const SIMULATED_DELAY = 350; //delay

const PALETTE_SWATCHES = [
  '#7A1F1D',
  '#1F4E5F',
  '#2F5C75',
  '#5C1E2B',
  '#4E4B32',
  '#3B4A62',
];

function delay(ms: number): Promise<void> { 
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function generateId(): string { 
    return `mov-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

}

export function pickFallbackPalette(title: string): string {
  const index = title.trim().length % PALETTE_SWATCHES.length;
  return PALETTE_SWATCHES[index];
}

// using JSON - get all movies
export async function fetchMovies(): Promise<Movie[]> {
    await delay(SIMULATED_DELAY);

    const response = await fetch(MOVIES_DATA_URL, {
        headers: {
            'Content-Type': 'application/json',
        },
    });
    if (!response.ok) {
        throw new Error(`Failed to load movie catalog (HTTP ${response.status}). Please try again.`);
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
        throw new Error('Invalid movie catalog format received. Expected an array of movies.');
    }

    return data as Movie[];

}

// create new movie
export async function createMovie(formData: MovieFormData): Promise<Movie> { 
    await delay(SIMULATED_DELAY);

    if (!formData.title.trim()) {
        throw new Error('Movie title is required.');
    }
    return {
        ...formData,
        id: generateId(),
        title: formData.title.trim(),
        director: formData.director.trim(),
        genre: formData.genre.trim(),
        posterUrl: formData.posterUrl.trim(),
        synopsis: formData.synopsis.trim(),
        personalNote: formData.personalNote?.trim() ?? '',
        posterPalette: pickFallbackPalette(formData.title) || formData.posterPalette,
    };
}


// update existing movie
export async function updateMovie(id: string, formData: MovieFormData): Promise<Movie> { 
    await delay(SIMULATED_DELAY);

    if (!id) {
        throw new Error('Movie ID is required for update.');
    }

    if (!formData.title.trim()) {
        throw new Error('Movie title is required.');
    }
    return {
        ...formData,
        id,
        title: formData.title.trim(),
        director: formData.director.trim(),
        genre: formData.genre.trim(),
        posterUrl: formData.posterUrl.trim(),
        synopsis: formData.synopsis.trim(),
        personalNote: formData.personalNote?.trim() ?? '',
        posterPalette: pickFallbackPalette(formData.title) || formData.posterPalette,
    };
}

// delete movie
export async function deleteMovie(id: string): Promise<void> { 
    await delay(SIMULATED_DELAY);
    if (!id) {
        throw new Error('Movie ID is required for deletion.');
    }
    // In a real app, this would make a DELETE request to your backend