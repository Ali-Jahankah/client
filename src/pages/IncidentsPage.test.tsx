import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import IncidentsPage from './IncidentsPage';
import { api } from '../api';

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: { role: 'staff', name: 'Support Agent' } })
}));

vi.mock('../api', () => ({ api: { get: vi.fn() } }));

describe('IncidentsPage pagination', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(api.get).mockImplementation(async () => ({
      data: {
        incidents: [],
        pagination: { total: 15, page: 1, pages: 2 }
      }
    } as never));
  });

  it('requests the next page when the user selects Next', async () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter><IncidentsPage /></MemoryRouter>
      </QueryClientProvider>
    );

    await screen.findByText('Page 1 of 2');
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    await screen.findByText('Page 2 of 2');

    await waitFor(() => expect(api.get).toHaveBeenLastCalledWith('/incidents', expect.objectContaining({
      params: expect.objectContaining({ page: 2, limit: 10 })
    })));
    queryClient.clear();
  });

  it('explains empty results and offers to clear active filters', async () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter><IncidentsPage /></MemoryRouter>
      </QueryClientProvider>
    );

    await screen.findByText('No incidents found');
    fireEvent.change(screen.getByRole('textbox', { name: 'Search incidents' }), { target: { value: 'wifi' } });
    fireEvent.click(await screen.findByRole('button', { name: 'Clear filters' }));
    expect((screen.getByRole('textbox', { name: 'Search incidents' }) as HTMLInputElement).value).toBe('');
    queryClient.clear();
  });
});
