import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { api, type Incident, type User } from '../api';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import { buildIncidentUpdate } from './incidentUpdatePayload';
import IncidentHistoryPanel, { type HistoryEntry } from '../components/IncidentHistoryPanel';

export default function IncidentDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [historyPage, setHistoryPage] = useState(1);
  const queryClient = useQueryClient();
  const incidentQuery = useQuery({
    queryKey: ['incident', id],
    queryFn: async () => (await api.get<Incident>(`/incidents/${id}`)).data
  });
  const historyQuery = useQuery({
    queryKey: ['history', id, historyPage],
    queryFn: async () => (await api.get(`/incidents/${id}/history`, {
      params: { page: historyPage, limit: 5 }
    })).data as { history: HistoryEntry[]; pagination: { page: number; pages: number } }
  });
  const supportQuery = useQuery({
    queryKey: ['support'],
    enabled: user?.role !== 'student',
    queryFn: async () => (await api.get<User[]>('/auth/support')).data
  });
  const [status, setStatus] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [notes, setNotes] = useState('');
  const [message, setMessage] = useState('');

  const mutation = useMutation({
    mutationFn: () => api.patch(`/incidents/${id}`, buildIncidentUpdate(status, assignedTo, notes)),
    onSuccess: () => {
      setMessage('Changes saved');
      queryClient.invalidateQueries({ queryKey: ['incident', id] });
      queryClient.invalidateQueries({ queryKey: ['history', id] });
      queryClient.invalidateQueries({ queryKey: ['incidents'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
    onError: (error: unknown) => {
      setMessage((error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Unable to save changes');
    }
  });

  if (incidentQuery.isLoading) return <p>Loading incident...</p>;
  if (incidentQuery.error) return <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">Incident could not be loaded.</p>;
  const incident = incidentQuery.data!;

  return (
    <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[1fr_18rem]">
      <article className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-bold">{incident.title}</h1>
          <StatusBadge status={incident.status} />
        </div>
        <p className="mb-5 whitespace-pre-wrap text-slate-700">{incident.description}</p>
        <dl className="grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-4 text-sm">
          <div><dt className="text-slate-500">Category</dt><dd className="font-medium">{incident.category}</dd></div>
          <div><dt className="text-slate-500">Priority</dt><dd className="font-medium">{incident.priority}</dd></div>
          <div><dt className="text-slate-500">Reported by</dt><dd className="font-medium">{incident.reportedBy.name}</dd></div>
          <div><dt className="text-slate-500">Assigned to</dt><dd className="font-medium">{incident.assignedTo?.name || 'Unassigned'}</dd></div>
        </dl>
        {incident.resolutionNotes && <div className="mt-5"><h2 className="font-semibold">Resolution notes</h2><p className="mt-1 text-sm text-slate-700">{incident.resolutionNotes}</p></div>}
      </article>
      <aside className="space-y-5">
        {user?.role !== 'student' && (
          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="mb-3 font-semibold">Manage incident</h2>
            {message && (
              <p
                role={message === 'Changes saved' ? 'status' : 'alert'}
                className={`mb-3 text-sm ${message === 'Changes saved' ? 'text-brand-700' : 'text-red-700'}`}
              >
                {message}
              </p>
            )}
            <label className="mb-3 block text-sm">Status
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                <option value="">Keep current</option>{['Open', 'In Progress', 'Resolved', 'Closed'].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="mb-3 block text-sm">Assigned staff
              <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                <option value="">Keep current ({incident.assignedTo?.name || 'Unassigned'})</option>
                <option value="__unassigned__">Unassign</option>
                {supportQuery.data?.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}
              </select>
            </label>
            <label className="mb-3 block text-sm">Resolution notes
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-1 min-h-20 w-full rounded-lg border border-slate-300 px-3 py-2" />
            </label>
            <button disabled={mutation.isPending} onClick={() => mutation.mutate()} className="w-full rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white">Save changes</button>
          </section>
        )}
        <IncidentHistoryPanel
          isLoading={historyQuery.isLoading}
          isError={historyQuery.isError}
          entries={historyQuery.data?.history}
          page={historyQuery.data?.pagination.page}
          pages={historyQuery.data?.pagination.pages}
          onPageChange={setHistoryPage}
        />
      </aside>
    </div>
  );
}
