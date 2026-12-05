import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { api, type Incident } from '../api';
import { useAuth } from '../context/AuthContext';
import IncidentCard from '../components/IncidentCard';

export default function IncidentsPage() {
  const { user } = useAuth();
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const hasFilters = Boolean(status || category || priority || search);
  const { data, isLoading, error } = useQuery({
    queryKey: ['incidents', status, category, priority, search, page],
    queryFn: async () => (await api.get('/incidents', { params: { status, category, priority, search, page, limit: 10 } })).data as {
      incidents: Incident[]; pagination: { total: number; page: number; pages: number };
    }
  });

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div><h1 className="text-2xl font-bold">Incidents</h1><p className="text-sm text-slate-500">{data?.pagination.total ?? 0} matching records</p></div>
        {user?.role === 'student' && <Link to="/incidents/new" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white">New incident</Link>}
      </div>
      <div className="mb-5 grid grid-cols-2 gap-2 md:grid-cols-4">
        <input aria-label="Search incidents" placeholder="Search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="rounded-lg border border-slate-300 px-3 py-2" />
        <select aria-label="Filter by status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="rounded-lg border border-slate-300 px-3 py-2">
          <option value="">All statuses</option>{['Open', 'In Progress', 'Resolved', 'Closed'].map((item) => <option key={item}>{item}</option>)}
        </select>
        <select aria-label="Filter by category" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} className="rounded-lg border border-slate-300 px-3 py-2">
          <option value="">All categories</option>{['Accounts', 'Network', 'Hardware', 'Software', 'Learning Systems'].map((item) => <option key={item}>{item}</option>)}
        </select>
        <select aria-label="Filter by priority" value={priority} onChange={(e) => { setPriority(e.target.value); setPage(1); }} className="rounded-lg border border-slate-300 px-3 py-2">
          <option value="">All priorities</option>{['Low', 'Medium', 'High', 'Critical'].map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      {isLoading && <p>Loading incidents...</p>}
      {error && <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">Unable to load incidents.</p>}
      {data?.incidents.length === 0 && (
        <section className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <h2 className="font-semibold text-slate-800">No incidents found</h2>
          <p className="mt-1 text-sm text-slate-500">Try changing your search or filters.</p>
          {hasFilters && (
            <button onClick={() => { setSearch(''); setStatus(''); setCategory(''); setPriority(''); setPage(1); }} className="mt-3 text-sm font-semibold text-brand-700">
              Clear filters
            </button>
          )}
        </section>
      )}
      <div className="grid gap-3 lg:grid-cols-2">
        {data?.incidents.map((incident) => <IncidentCard key={incident._id} incident={incident} />)}
      </div>
      {data && (
        <nav aria-label="Incident pages" className="mt-5 flex items-center justify-between">
          <button disabled={page <= 1} onClick={() => setPage((current) => current - 1)} className="rounded-lg border px-3 py-2 text-sm disabled:opacity-50">Previous</button>
          <span className="text-sm text-slate-600">Page {page} of {Math.max(1, data.pagination.pages)}</span>
          <button disabled={page >= data.pagination.pages} onClick={() => setPage((current) => current + 1)} className="rounded-lg border px-3 py-2 text-sm disabled:opacity-50">Next</button>
        </nav>
      )}
    </div>
  );
}
