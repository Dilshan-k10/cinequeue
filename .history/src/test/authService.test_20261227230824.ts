import { describe, expect, it } from 'vitest';
import {
  DEMO_CREDENTIALS,
  isTokenValid,
  loginRequest,
} from '../services/authService';

describe('authService', () => {
  it('validates active tokens and rejects expired tokens', () => {
    expect(isTokenValid({ value: 'cq_sim_ok', expiresAt: Date.now() + 60_000 })).toBe(
      true
    );
    expect(
      isTokenValid({ value: 'cq_sim_old', expiresAt: Date.now() - 1_000 })
    ).toBe(false);
  });

  it('returns a session with token on valid demo credentials', async () => {
    const session = await loginRequest(DEMO_CREDENTIALS);
    expect(session.user.email).toBe(DEMO_CREDENTIALS.email);
    expect(isTokenValid(session.token)).toBe(true);
  });
});