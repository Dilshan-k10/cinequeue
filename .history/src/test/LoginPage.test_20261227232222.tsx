import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { LoginPage } from '../pages/LoginPage';

describe('LoginPage', () => {
  it('disables Sign In for invalid inputs and enables it after auto-fill', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole('button', { name: 'Sign In' });
    expect(submitButton).toBeDisabled();

    const emailInput = screen.getByLabelText(/email address/i);
    await user.type(emailInput, 'not-an-email');
    await user.tab();

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();
    expect(submitButton).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Auto-fill' }));
    expect(submitButton).toBeEnabled();
  });
});