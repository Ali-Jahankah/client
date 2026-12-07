import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import CreateIncidentPage from './CreateIncidentPage';
import { api } from '../api';

vi.mock('../api', () => ({ api: { post: vi.fn() } }));

describe('CreateIncidentPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(api.post).mockResolvedValue({ data: { _id: 'created-incident' } } as never);
  });

  it('submits a valid incident and opens its detail page', async () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/incidents/new']}>
          <Routes>
            <Route path="/incidents/new" element={<CreateIncidentPage />} />
            <Route path="/incidents/:id" element={<p>Incident detail page</p>} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    );

    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Projector will not turn on' } });
    fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'The projector in room A12 will not turn on.' } });
    fireEvent.change(screen.getByLabelText('Category'), { target: { value: 'Hardware' } });
    fireEvent.change(screen.getByLabelText('Priority'), { target: { value: 'High' } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit incident' }));

    await screen.findByText('Incident detail page');
    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/incidents', {
        title: 'Projector will not turn on',
        description: 'The projector in room A12 will not turn on.',
        category: 'Hardware',
        priority: 'High',
        contactPreference: 'Email'
      });
    });
    queryClient.clear();
  });

  it('blocks incomplete details before sending the request', async () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter><CreateIncidentPage /></MemoryRouter>
      </QueryClientProvider>
    );

    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Bad' } });
    fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Short' } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit incident' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Add a meaningful title');
    expect(api.post).not.toHaveBeenCalled();
  });
});
