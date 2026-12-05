import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ProfilePage from './ProfilePage';
import { api } from '../api';

const { refresh } = vi.hoisted(() => ({ refresh: vi.fn() }));

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    user: { name: 'Taylor Student', email: 'taylor@campus.ac.uk', role: 'student', department: 'Science' },
    refresh
  })
}));

vi.mock('../api', () => ({ api: { patch: vi.fn() } }));

describe('ProfilePage', () => {
  beforeEach(() => vi.clearAllMocks());

  it('does not send an invalid name and explains the issue', async () => {
    render(<ProfilePage />);
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: ' ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save profile' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Name must contain at least 2 characters.');
    expect(api.patch).not.toHaveBeenCalled();
  });
});
