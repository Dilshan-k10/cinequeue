import type { AuthSession, LoginCredentials, AuthToken } from '../types/auth';

const DELAY = import.meta.env.SIMULATED_DELAY || 500; // Simulated network delay

export const DEMO_CREDENTIALS = {
    email: 'viewer@cinequeue.app',
    password: 'demo1234',
} as const;

const TOKEN_TTL = 60 * 60 * 1000; // 1 hour TTL

function delay(ms: number): Promise<void> { 
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function generateToken(): AuthToken {
    const randomValue = Math.random().toString(36).slice(2, 12);
    return {
        value: `cq_${Date.now().toString(36)}_${randomValue}`,
        expiresAt: Date.now() + TOKEN_TTL,
    };
}

export function isTokenValid(token: AuthToken): boolean {
    if (!token || !token.value) return false;
    return Date.now() < token.expiresAt;
}


export async function login(credentials: LoginCredentials): Promise<AuthSession> {
    await delay(DELAY);

    const email = credentials.email.trim().toLowerCase();
    const password = credentials.password;

    if (email !== DEMO_CREDENTIALS.email || password !== DEMO_CREDENTIALS.password) {
        throw new Error('Invalid email or password. Please try again.');
    }

    return {
        user: {
      id: 'usr-demo-01',
      name: 'Alex Mercer',
      email: DEMO_CREDENTIALS.email,
      initials: 'AM',
    },
    token: createSimulatedToken(),
  };
}

