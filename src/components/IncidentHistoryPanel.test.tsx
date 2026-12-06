import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import IncidentHistoryPanel from './IncidentHistoryPanel';

describe('IncidentHistoryPanel', () => {
  it('shows loading feedback', () => {
    render(<IncidentHistoryPanel isLoading isError={false} />);
    expect(screen.getByText('Loading history...')).toBeInTheDocument();
  });

  it('shows an error when history could not be retrieved', () => {
    render(<IncidentHistoryPanel isLoading={false} isError />);
    expect(screen.getByRole('alert')).toHaveTextContent('Unable to load incident history.');
  });

  it('explains when no history has been recorded', () => {
    render(<IncidentHistoryPanel isLoading={false} isError={false} entries={[]} />);
    expect(screen.getByText('No updates have been recorded yet.')).toBeInTheDocument();
  });
});
