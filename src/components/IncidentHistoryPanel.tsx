import type { User } from '../api';

export interface HistoryEntry {
  _id: string;
  action: string;
  createdAt: string;
  actor: Pick<User, 'name' | 'role'>;
}

interface Props {
  isLoading: boolean;
  isError: boolean;
  entries?: HistoryEntry[];
  page?: number;
  pages?: number;
  onPageChange?: (page: number) => void;
}

export default function IncidentHistoryPanel({ isLoading, isError, entries = [], page, pages, onPageChange }: Props) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="mb-3 font-semibold">Incident history</h2>
      {isLoading && <p className="text-sm text-slate-500">Loading history...</p>}
      {isError && <p role="alert" className="text-sm text-red-700">Unable to load incident history.</p>}
      {!isLoading && !isError && entries.length === 0 && (
        <p className="text-sm text-slate-500">No updates have been recorded yet.</p>
      )}
      {!isLoading && !isError && entries.length > 0 && (
        <div className="space-y-3">
          {entries.map((entry) => (
            <div key={entry._id} className="border-l-2 border-brand-100 pl-3">
              <p className="text-sm font-medium">{entry.action}</p>
              <p className="text-xs text-slate-500">{entry.actor?.name} - {new Date(entry.createdAt).toLocaleString('en-GB')}</p>
            </div>
          ))}
        </div>
      )}
      {!isLoading && !isError && pages !== undefined && pages > 1 && page !== undefined && onPageChange && (
        <nav aria-label="History pages" className="mt-4 flex items-center justify-between">
          <button disabled={page <= 1} onClick={() => onPageChange(page - 1)} className="rounded border px-2 py-1 text-xs disabled:opacity-50">Previous</button>
          <span className="text-xs text-slate-500">Page {page} of {pages}</span>
          <button disabled={page >= pages} onClick={() => onPageChange(page + 1)} className="rounded border px-2 py-1 text-xs disabled:opacity-50">Next</button>
        </nav>
      )}
    </section>
  );
}
