import { Outlet } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { ToastContainer } from "../components/ToastContainer";

export function MainLayout() { 
    return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-accent-ink focus:rounded-[3px]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main
        id="main-content"
        className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-8 sm:py-12"
      >
        <Outlet />
      </main>

      <footer className="border-t border-line mt-auto">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted font-mono">
          <span>CINEQUEUE · ARCHIVAL WATCHLIST</span>
          <span>CLIENT-SIDE DEMO · CHANGES RESET ON PAGE REFRESH</span>
        </div>
      </footer>

      <ToastContainer />
    </div>
  );
}