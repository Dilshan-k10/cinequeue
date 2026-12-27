import { lazy, Suspense, useEffect } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { ProtectedRoute } from "./routes/ProtectedRoutes";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { StateFeedback } from "./components/StateFeedback";
import { HomePage } from "./pages/HomePage";
import { useThemeStore } from "./store/useThemeStore";
import { useAuthStore } from "./store/useAuthStore";
import { useMovieStore } from "./store/useMovieStore";


const MoviesPage = lazy(() =>
  import('./pages/MoviesPage').then((m) => ({ default: m.MoviePage }))
);

const MovieDetailPage = lazy(() =>
  import('./pages/MovieDetailPage').then((m) => ({ default: m.MovieDetailPage }))
);

const MovieFormPage = lazy(() =>
  import('./pages/MovieFormPage').then((m) => ({ default: m.MovieFormPage }))
);

const LoginPage = lazy(() =>
  import('./pages/LoginPage').then((m) => ({ default: m.LoginPage }))
);

const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.PageNotFound }))
);

function RouteFallback() {
  return (
    <StateFeedback variant="loading" message="Loading Page..."/>
  );
}


function App() {

  const initTheme = useThemeStore((state) => state.initTheme);
  const hydrateAuth = useAuthStore((state) => state.hydrateAuth);
  const fetchMovies = useMovieStore((state) => state.fetchMovies);
  const hsaLoaded = useMovieStore((state) => state.hasLoaded);

  useEffect(() => {
    initTheme();
    hydrateAuth();
    if (!hsaLoaded) {
      void fetchMovies();
    }
  }, [initTheme, hydrateAuth, fetchMovies, hsaLoaded]);

  return (
    <>
      <ErrorBoundary>
        <HashRouter>
          <Suspense fallback={<RouteFallback />}>
            
            <Routes>
              <Route element={<MainLayout />}>
                <Route path='/' element={<HomePage />} />
                <Route path='/movies' element={<MoviesPage />} />
                <Route path='/movies/:id' element={<MovieDetailPage />} />
                <Route path='/login' element={<LoginPage />} />

                <Route path='/watchlist/add' element={<ProtectedRoute><MovieFormPage key='add'/></ProtectedRoute>} />
                <Route path='/watchlist/edit/:id' element={<ProtectedRoute><MovieFormPage key='edit'/></ProtectedRoute>} />
              
                <Route path='*' element={<NotFoundPage />} />

              </Route>
            </Routes>

          </Suspense>
        </HashRouter>

      </ErrorBoundary>
      
    </>
  )
}

export default App
