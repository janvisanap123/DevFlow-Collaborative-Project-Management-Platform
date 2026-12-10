import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';

afterEach(cleanup);

function renderAt(path) {
  return render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>
  );
}

describe('settings page', () => {
  it('is reachable from the existing home navigation', () => {
    renderAt('/');

    fireEvent.click(screen.getByRole('link', { name: 'Profile & settings' }));

    expect(
      screen.getByRole('heading', { name: 'Profile & account settings' })
    ).toBeTruthy();
  });

  it('explains unavailable profile and account services without fake data or actions', () => {
    renderAt('/settings');

    expect(screen.getByRole('heading', { name: 'Profile' })).toBeTruthy();
    expect(
      screen.getByRole('heading', { name: 'Account settings' })
    ).toBeTruthy();
    expect(screen.getAllByRole('status')).toHaveLength(2);
    expect(screen.getByText(/no user information is displayed/i)).toBeTruthy();
    expect(
      screen.getByText(/password changes, account deactivation, and deletion/i)
    ).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.queryByRole('textbox')).toBeNull();
  });
});
