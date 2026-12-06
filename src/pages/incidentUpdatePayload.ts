export function buildIncidentUpdate(
  status: string,
  assignedTo: string,
  resolutionNotes: string
) {
  return {
    ...(status ? { status } : {}),
    ...(assignedTo
      ? { assignedTo: assignedTo === '__unassigned__' ? null : assignedTo }
      : {}),
    ...(resolutionNotes.trim() ? { resolutionNotes: resolutionNotes.trim() } : {})
  };
}
