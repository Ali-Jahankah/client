import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import IncidentDetailPage from './IncidentDetailPage';
import { api } from '../api';

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: { id: 'admin-id', name: 'Morgan Admin', role: 'admin' } })
}));

vi.mock('../api', () => ({ api: { get: vi.fn(), patch: vi.fn() } }));

describe('IncidentDetailPage assignment', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(api.get).mockImplementation(async (url) => {
      if (url === '/incidents/test-incident') {
        return {
          data: {
            _id: 'test-incident',
            title: 'Unable to access lab software',
            description: 'The application in the computer lab will not open after login.',
            category: 'Software',
            priority: 'High',
            status: 'Open',
            reportedBy: { id: 'student-id', name: 'Alex Student', role: 'student' },
            resolutionNotes: '',
            contactPreference: 'Email',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        } as never;
      }
      if (url === '/auth/support') {
        return {
          data: [{
            id: 'technician-object-id',
            name: 'Sam Technician',
            email: 'staff@campus.ac.uk',
            role: 'staff',
            department: 'IT Service Desk'
          }]
        } as never;
      }
      return { data: { history: [], pagination: { page: 1, pages: 0 } } } as never;
    });
    vi.mocked(api.patch).mockResolvedValue({ data: {} } as never);
  });

  afterEach(() => vi.restoreAllMocks());

  it('sends the support user id when assigning an incident without a React key warning', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/incidents/test-incident']}>
          <Routes>
            <Route path="/incidents/:id" element={<IncidentDetailPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    );

    const technicianOption = await screen.findByRole('option', { name: 'Sam Technician' });
    expect(technicianOption).toHaveAttribute('value', 'technician-object-id');
    fireEvent.change(screen.getByRole('combobox', { name: 'Assigned staff' }), {
      target: { value: 'technician-object-id' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Save changes' }));

    await waitFor(() => {
      expect(api.patch).toHaveBeenCalledWith('/incidents/test-incident', {
        assignedTo: 'technician-object-id'
      });
    });
    expect(consoleError.mock.calls.flat().join(' ')).not.toContain('Each child in a list should have a unique "key" prop');
    queryClient.clear();
  });
});
