import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Layout from './Layout';

const { logout } = vi.hoisted(() => ({ logout: vi.fn() }));

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    user: { name: 'Taylor Student', role: 'student' },
    logout
  })
}));

describe('Layout', () => {
  beforeEach(() => vi.clearAllMocks());

  it('provides a sign-out control in the main navigation', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<p>Dashboard page</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }));
    expect(logout).toHaveBeenCalledOnce();
  });
});
