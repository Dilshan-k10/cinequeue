import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  GENRE_OPTIONS,
  WATCH_STATUS_LABELS,
  type MovieFormData,
  type WatchStatus,
} from '../types/movie';
import { useMovieStore } from '../store/useMovieStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FormField } from '../components/FormField';
import { StateFeedback } from '../components/StateFeedback';
import type { Movie } from '../types/movie';

interface FormValues {
  title: string;
  director: string;
  year: string;
  runtimeMinutes: string;
  genre: string;
  rating: string;
  status: WatchStatus;
  posterUrl: string;
  posterPalette: string;
  synopsis: string;
  personalNote: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_VALUES: FormValues = {
  title: '',
  director: '',
  year: '2026',
  runtimeMinutes: '120',
  genre: 'Drama',
  rating: '8.0',
  status: 'want_to_watch',
  posterUrl: '',
  posterPalette: '',
  synopsis: '',
  personalNote: '',
};

const STATUS_OPTIONS: WatchStatus[] = ['want_to_watch', 'watching', 'watched'];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.title.trim().length < 2) {
    errors.title = 'Title must be at least 2 characters.';
  }

  if (values.director.trim().length < 2) {
    errors.director = 'Director name must be at least 2 characters.';
  }

  const parsedYear = Number(values.year);
  if (
    !values.year.trim() ||
    !Number.isInteger(parsedYear) ||
    parsedYear < 1888 ||
    parsedYear > 2027
  ) {
    errors.year = 'Enter a valid year between 1888 and 2027.';
  }

  const parsedRuntime = Number(values.runtimeMinutes);
  if (
    !values.runtimeMinutes.trim() ||
    !Number.isInteger(parsedRuntime) ||
    parsedRuntime < 1 ||
    parsedRuntime > 600
  ) {
    errors.runtimeMinutes = 'Runtime must be between 1 and 600 minutes.';
  }

  if (!values.genre) {
    errors.genre = 'Please choose a genre.';
  }

  const parsedRating = Number(values.rating);
  if (
    !values.rating.trim() ||
    Number.isNaN(parsedRating) ||
    parsedRating < 1 ||
    parsedRating > 10
  ) {
    errors.rating = 'Rating must be between 1.0 and 10.0.';
  }

  if (values.posterUrl.trim()) {
    try {
      const url = new URL(values.posterUrl.trim());
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        errors.posterUrl = 'Poster URL must start with http:// or https://.';
      }
    } catch {
      errors.posterUrl = 'Enter a valid URL or leave this field blank.';
    }
  }

  if (values.synopsis.trim().length < 15) {
    errors.synopsis = 'Synopsis must be at least 15 characters.';
  }

  return errors;
}

const controlClass =
    'w-full border border-line bg-surface text-ink text-sm rounded-[3px] px-3 py-2.5 focus:border-accent focus:outline-none transition-colors';
  

function toFormValues(movie?: Movie): FormValues {
  if (!movie) return EMPTY_VALUES;
  return {
    title: movie.title,
    director: movie.director,
    year: String(movie.year),
    runtimeMinutes: String(movie.runtimeMinutes),
    genre: movie.genre,
    rating: String(movie.rating),
    status: movie.status,
    posterUrl: movie.posterUrl,
    posterPalette: movie.posterPalette,
    synopsis: movie.synopsis,
    personalNote: movie.personalNote ?? '',
  };
}
export function MovieFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const movies = useMovieStore((state) => state.movies);
  const isLoading = useMovieStore((state) => state.isLoading);
  const isSubmitting = useMovieStore((state) => state.isSubmitting);
  // Note: if your store action is named `createMovie`, change `addMovie` below to match
  const addMovie = useMovieStore((state) => state.createMovie);
  const updateMovie = useMovieStore((state) => state.updateMovie);

  const existingMovie = useMemo(
    () => (id ? movies.find((item) => item.id === id) : undefined),
    [id, movies]
  );

  useDocumentTitle(isEditMode ? 'Edit Film' : 'Add Film');

  const [values, setValues] = useState<FormValues>(() =>
  toFormValues(isEditMode ? existingMovie : undefined)
);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});

  // Pre-populate form when editing an existing movie
  useEffect(() => {
    if (isEditMode && existingMovie) {
      setValues({
        title: existingMovie.title,
        director: existingMovie.director,
        year: String(existingMovie.year),
        runtimeMinutes: String(existingMovie.runtimeMinutes),
        genre: existingMovie.genre,
        rating: String(existingMovie.rating),
        status: existingMovie.status,
        posterUrl: existingMovie.posterUrl,
        posterPalette: existingMovie.posterPalette,
        synopsis: existingMovie.synopsis,
        personalNote: existingMovie.personalNote ?? '',
      });
    } else if (!isEditMode) {
      setValues(EMPTY_VALUES);
    }
  }, [isEditMode, existingMovie]);

  const errors = useMemo(() => validate(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]): void {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function markTouched(key: keyof FormValues): void {
    setTouched((prev) => ({ ...prev, [key]: true }));
  }

  function fieldError(key: keyof FormValues): string | undefined {
    return touched[key] ? errors[key] : undefined;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    setTouched({
      title: true,
      director: true,
      year: true,
      runtimeMinutes: true,
      genre: true,
      rating: true,
      posterUrl: true,
      synopsis: true,
    });

    if (!isValid) return;

    const payload: MovieFormData = {
      title: values.title.trim(),
      director: values.director.trim(),
      year: Number(values.year),
      runtimeMinutes: Number(values.runtimeMinutes),
      genre: values.genre,
      rating: Number(Number(values.rating).toFixed(1)),
      status: values.status,
      posterUrl: values.posterUrl.trim(),
      posterPalette: values.posterPalette,
      synopsis: values.synopsis.trim(),
      personalNote: values.personalNote.trim(),
    };

    if (isEditMode && id) {
      const updated = await updateMovie(id, payload);
      if (updated) navigate(`/movies/${updated.id}`);
    } else {
      const created = await addMovie(payload);
      if (created) navigate(`/movies/${created.id}`);
    }
  }

  if (isEditMode && isLoading && !existingMovie) {
    return <StateFeedback variant="loading" message="Loading film details..." />;
  }

  if (isEditMode && !existingMovie) {
    return (
      <StateFeedback
        variant="empty"
        title="Film not found"
        message="Cannot edit this film because it does not exist in your catalog."
        actionLabel="Back to Movies"
        onAction={() => navigate('/movies')}
      />
    );
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      <Link
        to={isEditMode && id ? `/movies/${id}` : '/movies'}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ink transition-colors w-fit"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        {isEditMode ? 'Back to Film' : 'Back to Movies'}
      </Link>

      <div>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink mb-2">
          {isEditMode ? 'Edit Film Details' : 'Add Film to Watchlist'}
        </h1>
        <p className="text-sm text-muted">
          {isEditMode
            ? 'Update catalog metadata, rating, or your viewing notes.'
            : 'Enter film details to queue and archive a new title in your watchlist.'}
        </p>
      </div>

      <form
        onSubmit={(e) => void handleSubmit(e)}
        noValidate
        className="border border-line bg-surface rounded-[3px] p-6 sm:p-8 flex flex-col gap-5"
      >
        <FormField
          id="film-title"
          label="Title"
          required
          error={fieldError('title')}
        >
          <input
            id="film-title"
            type="text"
            value={values.title}
            onChange={(e) => updateField('title', e.target.value)}
            onBlur={() => markTouched('title')}
            aria-invalid={Boolean(fieldError('title'))}
            aria-describedby={fieldError('title') ? 'film-title-error' : undefined}
            placeholder="e.g. Anatomy of a Fall"
            className={`${controlClass} ${fieldError('title') ? 'border-danger' : ''}`}
          />
        </FormField>

        <FormField
          id="film-director"
          label="Director"
          required
          error={fieldError('director')}
        >
          <input
            id="film-director"
            type="text"
            value={values.director}
            onChange={(e) => updateField('director', e.target.value)}
            onBlur={() => markTouched('director')}
            aria-invalid={Boolean(fieldError('director'))}
            aria-describedby={
              fieldError('director') ? 'film-director-error' : undefined
            }
            placeholder="e.g. Justine Triet"
            className={`${controlClass} ${fieldError('director') ? 'border-danger' : ''}`}
          />
        </FormField>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            id="film-year"
            label="Release Year"
            required
            error={fieldError('year')}
          >
            <input
              id="film-year"
              type="number"
              inputMode="numeric"
              min={1888}
              max={2027}
              value={values.year}
              onChange={(e) => updateField('year', e.target.value)}
              onBlur={() => markTouched('year')}
              aria-invalid={Boolean(fieldError('year'))}
              aria-describedby={fieldError('year') ? 'film-year-error' : undefined}
              className={`${controlClass} font-mono tabular-nums ${
                fieldError('year') ? 'border-danger' : ''
              }`}
            />
          </FormField>

          <FormField
            id="film-runtime"
            label="Runtime (Min)"
            required
            error={fieldError('runtimeMinutes')}
          >
            <input
              id="film-runtime"
              type="number"
              inputMode="numeric"
              min={1}
              max={600}
              value={values.runtimeMinutes}
              onChange={(e) => updateField('runtimeMinutes', e.target.value)}
              onBlur={() => markTouched('runtimeMinutes')}
              aria-invalid={Boolean(fieldError('runtimeMinutes'))}
              aria-describedby={
                fieldError('runtimeMinutes') ? 'film-runtime-error' : undefined
              }
              className={`${controlClass} font-mono tabular-nums ${
                fieldError('runtimeMinutes') ? 'border-danger' : ''
              }`}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            id="film-genre"
            label="Genre"
            required
            error={fieldError('genre')}
          >
            <select
              id="film-genre"
              value={values.genre}
              onChange={(e) => updateField('genre', e.target.value)}
              onBlur={() => markTouched('genre')}
              aria-invalid={Boolean(fieldError('genre'))}
              className={`${controlClass} cursor-pointer`}
            >
              {GENRE_OPTIONS.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="film-rating"
            label="Rating (1–10)"
            required
            error={fieldError('rating')}
          >
            <input
              id="film-rating"
              type="number"
              step="0.1"
              min={1}
              max={10}
              value={values.rating}
              onChange={(e) => updateField('rating', e.target.value)}
              onBlur={() => markTouched('rating')}
              aria-invalid={Boolean(fieldError('rating'))}
              aria-describedby={
                fieldError('rating') ? 'film-rating-error' : undefined
              }
              className={`${controlClass} font-mono tabular-nums ${
                fieldError('rating') ? 'border-danger' : ''
              }`}
            />
          </FormField>
        </div>

        <fieldset className="flex flex-col gap-1.5">
          <legend className="font-mono text-[11px] uppercase tracking-wider text-ink mb-1">
            Watch Status
          </legend>
          <div className="grid grid-cols-3 border border-line rounded-[3px] overflow-hidden">
            {STATUS_OPTIONS.map((status, idx) => {
              const isSelected = values.status === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => updateField('status', status)}
                  aria-pressed={isSelected}
                  className={`py-2.5 text-xs font-medium cursor-pointer transition-colors ${
                    idx > 0 ? 'border-l border-line' : ''
                  } ${
                    isSelected
                      ? 'bg-accent text-accent-ink'
                      : 'bg-surface text-muted hover:text-ink'
                  }`}
                >
                  {WATCH_STATUS_LABELS[status]}
                </button>
              );
            })}
          </div>
        </fieldset>

        <FormField
          id="film-poster"
          label="Poster URL"
          hint="Optional. Leave blank to use an archival typographic poster."
          error={fieldError('posterUrl')}
        >
          <input
            id="film-poster"
            type="url"
            value={values.posterUrl}
            onChange={(e) => updateField('posterUrl', e.target.value)}
            onBlur={() => markTouched('posterUrl')}
            aria-invalid={Boolean(fieldError('posterUrl'))}
            aria-describedby={
              fieldError('posterUrl') ? 'film-poster-error' : 'film-poster-hint'
            }
            placeholder="https://example.com/poster.jpg"
            className={`${controlClass} ${fieldError('posterUrl') ? 'border-danger' : ''}`}
          />
        </FormField>

        <FormField
          id="film-synopsis"
          label="Synopsis"
          required
          error={fieldError('synopsis')}
        >
          <textarea
            id="film-synopsis"
            rows={4}
            value={values.synopsis}
            onChange={(e) => updateField('synopsis', e.target.value)}
            onBlur={() => markTouched('synopsis')}
            aria-invalid={Boolean(fieldError('synopsis'))}
            aria-describedby={
              fieldError('synopsis') ? 'film-synopsis-error' : undefined
            }
            placeholder="A short summary of the film..."
            className={`${controlClass} resize-y ${
              fieldError('synopsis') ? 'border-danger' : ''
            }`}
          />
        </FormField>

        <FormField
          id="film-note"
          label="Personal Notes"
          hint="Optional thoughts, cinematography notes, or rewatch reminders."
        >
          <textarea
            id="film-note"
            rows={3}
            value={values.personalNote}
            onChange={(e) => updateField('personalNote', e.target.value)}
            placeholder="What stayed with you after watching?"
            className={`${controlClass} resize-y`}
          />
        </FormField>

        <div className="pt-2 flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-line">
          <Link
            to={isEditMode && id ? `/movies/${id}` : '/movies'}
            className="px-5 py-2.5 border border-line text-center text-ink text-sm rounded-[3px] hover:border-ink transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={!isValid || isSubmitting}
            className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-accent-ink text-sm font-medium rounded-[3px] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting
              ? 'Saving...'
              : isEditMode
                ? 'Update Film'
                : 'Save Film'}
          </button>
        </div>
      </form>
    </div>
  );
}