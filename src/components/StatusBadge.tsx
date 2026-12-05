export default function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Open: 'bg-blue-100 text-blue-800',
    'In Progress': 'bg-amber-100 text-amber-800',
    Resolved: 'bg-emerald-100 text-emerald-800',
    Closed: 'bg-slate-200 text-slate-700'
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status] || 'bg-slate-100'}`}>{status}</span>;
}
