import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PriorityBadge from './PriorityBadge';

describe('PriorityBadge', () => {
  it('labels high priority incidents for quick scanning', () => {
    render(<PriorityBadge priority="High" />);
    expect(screen.getByText('High priority')).toBeInTheDocument();
  });

  it('keeps critical priority clearly labelled', () => {
    render(<PriorityBadge priority="Critical" />);
    expect(screen.getByText('Critical priority')).toBeInTheDocument();
  });
});
