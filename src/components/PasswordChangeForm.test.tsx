import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import PasswordChangeForm from './PasswordChangeForm';
import { api } from '../api';

vi.mock('../api', () => ({ api: { patch: vi.fn() } }));

describe('PasswordChangeForm', () => {
  beforeEach(() => vi.clearAllMocks());

  it('does not send a new password if confirmation does not match', async () => {
    render(<PasswordChangeForm />);
    fireEvent.change(screen.getByLabelText('Current password'), { target: { value: 'Password123!' } });
    fireEvent.change(screen.getByLabelText('New password'), { target: { value: 'NewPassword456!' } });
    fireEvent.change(screen.getByLabelText('Confirm new password'), { target: { value: 'DifferentPassword!' } });
    fireEvent.click(screen.getByRole('button', { name: 'Update password' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('New passwords do not match.');
    expect(api.patch).not.toHaveBeenCalled();
  });

  it('sends matching password changes to the API', async () => {
    vi.mocked(api.patch).mockResolvedValueOnce({ data: { message: 'Password updated' } } as never);
    render(<PasswordChangeForm />);
    fireEvent.change(screen.getByLabelText('Current password'), { target: { value: 'Password123!' } });
    fireEvent.change(screen.getByLabelText('New password'), { target: { value: 'NewPassword456!' } });
    fireEvent.change(screen.getByLabelText('Confirm new password'), { target: { value: 'NewPassword456!' } });
    fireEvent.click(screen.getByRole('button', { name: 'Update password' }));

    expect(await screen.findByRole('status')).toHaveTextContent('Password updated');
    expect(api.patch).toHaveBeenCalledWith('/auth/password', {
      currentPassword: 'Password123!',
      newPassword: 'NewPassword456!'
    });
  });
});
