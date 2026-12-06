import { describe, expect, it } from 'vitest';
import { buildIncidentUpdate } from './incidentUpdatePayload';

describe('buildIncidentUpdate', () => {
  it('does not clear an assignment when another field changes', () => {
    expect(buildIncidentUpdate('In Progress', '', '')).toEqual({ status: 'In Progress' });
  });

  it('only removes an assignee when the user explicitly chooses unassign', () => {
    expect(buildIncidentUpdate('', '__unassigned__', '')).toEqual({ assignedTo: null });
  });
});
