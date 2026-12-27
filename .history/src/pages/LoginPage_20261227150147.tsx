import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Film } from 'lucide-react';
import { DEMO_CREDENTIALS } from '../services/authService';
import { useAuthStore } from '../store/useAuthStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FormField } from '../components/FormField';

interface LocationState {
  from?: {
    pathname: string;
  };
}

export function LoginPage() {
  useDocumentTitle('Sign In');

  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath =
    (location.state as LocationState | null)?.from?.pathname ?? '/movies';

  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  const authError = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailError =
    touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? 'Enter a valid email address.'
      : undefined;

  const passwordError =
    touched.password && password.length < 6
      ? 'Password must be at least 6 characters.'
      : undefined;

  const isFormValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && password.length >= 6;

  function fillDemoCredentials(): void {
    clearError();
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setTouched({ email: false, password: false });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setTouched({ email: true, password: true });
    if (!isFormValid) return;

    const success = await login({ email, password });
    if (success) {
      navigate(redirectPath, { replace: true });
    }
  }

  return (
    <div className="py-6 sm:py-12 flex items-center justify-center">
      <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-12 border border-line bg-surface rounded-[3px] overflow-hidden">
        <div className="md:col-span-5 bg-surface-subtle p-8 sm:p-10 flex flex-col justify-between gap-10 border-b md:border-b-0 md:border-r border-line">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Cinequeue watchlist
          </p>

          <div className="flex flex-col items-center text-center gap-4 py-4">
            <div className="h-16 w-16 border border-line bg-paper rounded-[3px] flex items-center justify-center">
              <Film className="h-7 w-7 text-accent" aria-hidden="true" />
            </div>
            <p className="font-serif italic text-2xl text-ink leading-snug">
              “A quiet index for films worth remembering.”
            </p>
          </div>

          <p className="font-mono text-[10px] text-muted leading-relaxed">
            Simulated token auth stored in sessionStorage with a 1-hour expiry.
            Do not enter real credentials.
          </p>
        </div>

        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          <h1 className="font-serif text-4xl text-ink mb-1">Sign In</h1>
          <p className="text-sm text-muted mb-6">
            Welcome back to your queue.
          </p>

          {authError && (
            <div
              role="alert"
              className="mb-5 border border-danger/50 bg-danger/10 text-danger text-xs rounded-[3px] px-3.5 py-2.5"
            >
              {authError}
            </div>
          )}

          <form
            onSubmit={(e) => void handleSubmit(e)}
            noValidate
            className="flex flex-col gap-4"
          >
            <FormField
              id="login-email"
              label="Email Address"
              required
              error={emailError}
            >
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  clearError();
                  setEmail(e.target.value);
                }}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? 'login-email-error' : undefined}
                placeholder="viewer@cinequeue.app"
                className={`w-full border bg-paper text-ink text-sm rounded-[3px] px-3 py-2.5 focus:border-accent focus:outline-none ${
                  emailError ? 'border-danger' : 'border-line'
                }`}
              />
            </FormField>

            <FormField
              id="login-password"
              label="Password"
              required
              error={passwordError}
            >
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    clearError();
                    setPassword(e.target.value);
                  }}
                  onBlur={() =>
                    setTouched((prev) => ({ ...prev, password: true }))
                  }
                  aria-invalid={Boolean(passwordError)}
                  aria-describedby={
                    passwordError ? 'login-password-error' : undefined
                  }
                  placeholder="Enter demo password"
                  className={`w-full border bg-paper text-ink text-sm rounded-[3px] px-3 py-2.5 pr-11 focus:border-accent focus:outline-none ${
                    passwordError ? 'border-danger' : 'border-line'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink cursor-pointer p-1"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </FormField>

            <button
              type="submit"
              disabled={!isFormValid || isLoading}
              className="mt-2 w-full py-2.5 bg-accent hover:bg-accent-hover text-accent-ink text-sm font-medium rounded-[3px] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 border border-line bg-surface-subtle rounded-[3px] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p className="font-mono text-[11px] text-muted">
              Demo: <span className="text-ink">{DEMO_CREDENTIALS.email}</span> /{' '}
              <span className="text-ink">{DEMO_CREDENTIALS.password}</span>
            </p>
            <button
              type="button"
              onClick={fillDemoCredentials}
              className="font-mono text-[11px] uppercase tracking-wider text-accent hover:text-accent-hover cursor-pointer w-fit"
            >
              Auto-fill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}