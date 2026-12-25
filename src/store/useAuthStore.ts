import { create } from 'zustand'
import type { AuthSession, LoginCredentials, AuthToken, User } from '../types/auth'
import { isTokenValid, login } from '../services/authService'
import { useToastStore } from './useToastStore'

const AUTH_STORAGE_KEY = 'cinequeue-auth';

function readStoredSession(): AuthSession | null { 
    try {
        const stored = window.sessionStorage.getItem(AUTH_STORAGE_KEY);
        if (!stored) return null;
        const parsed = JSON.parse(stored) as AuthSession;
        if (!isTokenValid(parsed.token)) {
            window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
            return null;
        }
        return parsed;
    } catch {
        window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
        return null;
    }
}

interface AuthState{
    user: User | null;
    token: AuthToken | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    hydrateAuth: () => void;
    checkSession: () => boolean;
    login: (credentials: LoginCredentials) => Promise<boolean>;
    logout: () => void;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,

    hydrateAuth: () => {
        const session = readStoredSession();
        if (session) {
            set({
                user: session.user,
                token: session.token,
                isAuthenticated: true,
                error: null,
            });
        }
    },

    checkSession: () => {
        const { token, isAuthenticated } = get();
        if (!isAuthenticated || !token || !isTokenValid(token)) {
            if (isAuthenticated) {
                window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                });
                useToastStore.getState().addToast('Session expired. Please log in again.', 'info');
            }
            return false;
        }
        return true;
    },

    login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
            const session = await login(credentials);
            window.sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
            set({
                user: session.user,
                token: session.token,
                isAuthenticated: true,
                isLoading: false,
                error: null,
            });

            useToastStore.getState().addToast(`Welcome back, ${session.user.name}.`, 'success');
            return true;
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Unable to sign in. Please try again.';
            set({ isLoading: false, error: message });
            return false;
            
        }
    },

    logout: () => {
        window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
        set({
            user: null,
            token: null,
            isAuthenticated: false,
            error: null,
        });

        useToastStore.getState().addToast('You have been signed out.', 'info');
    },

    clearError: () => {
        set({ error: null });
    }



}));