import { create } from 'zustand';


export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'cinequeue-theme';

function getInitialTheme(): Theme {
    if (typeof window === 'undefined') return 'light'; // Default to light theme
    const savedTheme = window.localStorage.getItem(STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark')
        return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: Theme): void {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(STORAGE_KEY, theme);
}

interface ThemeState{
    theme: Theme;
    initTheme: () => void;
    toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
    theme: 'light', // Default theme
    initTheme: () => {
        const initialTheme = getInitialTheme();
        applyTheme(initialTheme);
        set({ theme: initialTheme });
    },
    toggleTheme: () => {
        set((state) => {
            const newTheme: Theme = state.theme === 'light' ? 'dark' : 'light';
            applyTheme(newTheme);
            return { theme: newTheme };
        });
    },
}));