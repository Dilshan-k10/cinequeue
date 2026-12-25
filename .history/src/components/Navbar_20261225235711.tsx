import { useState } from "react";
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Menu, Moon, Sun, X } from 'lucide-react';
import { useThemeStore } from "../store/useThemeStore";
import { useAuthStore } from "../store/useAuthStore";

export function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const theme = useThemeStore((state) => state.theme);
    const toggleTheme = useThemeStore((state) => state.toggleTheme);
    const user = useAuthStore((state) => state.user);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();

    function handleLogout(): void{
        logout();
        setMenuOpen(false);
        navigate('/');
    }

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `text-sm transition-colors py-1 border-b-2 ${
      isActive
        ? 'border-accent text-ink font-medium'
        : 'border-transparent text-muted hover:text-ink'
        }`;
    
    return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/"
            className="font-serif text-2xl tracking-tight text-ink hover:text-accent transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            CINEQUEUE
          </Link>
          <span className="hidden sm:inline font-mono text-[10px] tracking-widest uppercase text-muted border-l border-line pl-3">
            VOL. 01
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/movies" className={navLinkClass}>
            Movies
          </NavLink>
          <NavLink to="/watchlist/add" className={navLinkClass}>
            Add Movie
          </NavLink>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
            }
            aria-pressed={theme === 'dark'}
            className="h-9 w-9 inline-flex items-center justify-center rounded-[3px] border border-line bg-surface text-ink hover:border-accent cursor-pointer transition-colors"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {isAuthenticated && user ? (
            <div className="hidden md:flex items-center gap-2">
              <span className="inline-flex items-center gap-2 border border-line bg-surface px-2.5 py-1.5 rounded-[3px] text-xs text-ink">
                <span className="font-mono text-[10px] bg-surface-subtle px-1.5 py-0.5 rounded-[2px]">
                  {/* {user.initials} */}
                </span>
                <span>{user.name}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Sign out"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line text-xs text-muted hover:text-ink hover:border-ink rounded-[3px] cursor-pointer transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden md:inline-flex items-center px-3.5 py-1.5 border border-line bg-surface hover:border-accent text-sm text-ink rounded-[3px] transition-colors"
            >
              Sign In
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-[3px] border border-line bg-surface text-ink cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-line bg-surface px-4 py-4 flex flex-col gap-3"
        >
          <NavLink
            to="/"
            end
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/movies"
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            Movies
          </NavLink>
          <NavLink
            to="/watchlist/add"
            className={navLinkClass}
            onClick={() => setMenuOpen(false)}
          >
            Add Movie
          </NavLink>

          <div className="pt-3 border-t border-line flex items-center justify-between">
            {isAuthenticated && user ? (
              <>
                <span className="text-xs text-muted font-mono">
                  Signed in as {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-xs font-medium text-accent cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="w-full text-center py-2 bg-accent text-accent-ink text-sm font-medium rounded-[3px]"
              >
                Sign In
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}