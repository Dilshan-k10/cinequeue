import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function PageNotFound() {
    useDocumentTitle("404 Not Found");

    return (
    <section className="py-16 sm:py-24 flex flex-col items-center justify-center text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-4">
        Error 404 — Missing Reel
      </p>

      <p
        className="font-serif text-[7rem] sm:text-[9rem] leading-none text-ink tracking-tight select-none"
        aria-hidden="true"
      >
        404
      </p>

      <div
        className="w-40 border-t border-b border-dashed border-line py-1 mb-6"
        aria-hidden="true"
      />

      <h1 className="font-serif text-3xl sm:text-4xl text-ink mb-3">
        This frame could not be found.
      </h1>

      <p className="text-sm text-muted max-w-md mb-8">
        The route you requested does not exist in CineQueue or may have been
        moved.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="px-5 py-2.5 bg-accent hover:bg-accent-hover text-accent-ink text-sm font-medium rounded-[3px] transition-colors"
        >
          Back to Home
        </Link>
        <Link
          to="/movies"
          className="px-5 py-2.5 border border-line bg-surface hover:border-ink text-ink text-sm font-medium rounded-[3px] transition-colors"
        >
          Browse Movies
        </Link>
      </div>
    </section>
  );


    
}