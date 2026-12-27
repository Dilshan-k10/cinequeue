import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ProtectedRoute } from '../routes/ProtectedRoutes';
import { useAuthStore } from '../store/useAuthStore';

describe('ProtectedRoute', () => {
  it('redirects unauthenticated users to /login', () => {
    useAuthStore.setState({
      user: null,
      token: null,
      isAuthenticated: false,
    });

    render(
      <MemoryRouter initialEntries={['/watchlist/add']}>
        <Routes>
          <Route path="/login" element={<div>Login Screen</div>} />
          <Route
            path="/watchlist/add"
            element={
              <ProtectedRoute>
                <div>Protected Form</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Login Screen')).toBeInTheDocument();
    expect(screen.queryByText('Protected Form')).not.toBeInTheDocument();
  });
});