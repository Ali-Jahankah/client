import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ResolutionProgress from './ResolutionProgress';

describe('ResolutionProgress', () => {
  it('shows the percentage of resolved or closed incidents', () => {
    render(<ResolutionProgress total={4} resolved={1} closed={1} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '50');
    expect(screen.getByText('2 of 4 incidents resolved or closed')).toBeInTheDocument();
  });

  it('shows zero progress when there are no incidents', () => {
    render(<ResolutionProgress total={0} resolved={0} closed={0} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });
});
