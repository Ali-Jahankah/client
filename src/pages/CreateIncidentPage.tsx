import { useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function CreateIncidentPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    title: '', description: '', category: 'Accounts', priority: 'Medium', contactPreference: 'Email'
  });
  const [error, setError] = useState('');
  const mutation = useMutation({
    mutationFn: () => api.post('/incidents', form),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['incidents'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      navigate(`/incidents/${response.data._id}`);
    },
    onError: (error: unknown) => {
      setError((error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Unable to submit incident');
    }
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    if (form.title.trim().length < 5 || form.description.trim().length < 10) {
      setError('Add a meaningful title and a description of at least 10 characters.');
      return;
    }
    mutation.mutate();
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-5 text-2xl font-bold">Report an incident</h1>
      <form onSubmit={submit} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <label className="mb-4 block text-sm font-medium">Title
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" maxLength={120} />
        </label>
        <label className="mb-4 block text-sm font-medium">Description
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-1 min-h-32 w-full rounded-lg border border-slate-300 px-3 py-2" maxLength={3000} />
        </label>
        <div className="grid gap-4 md:grid-cols-3">
          <label className="text-sm font-medium">Category
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
              {['Accounts', 'Network', 'Hardware', 'Software', 'Learning Systems'].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium">Priority
            <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
              {['Low', 'Medium', 'High', 'Critical'].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium">Contact preference
            <select value={form.contactPreference} onChange={(e) => setForm({ ...form, contactPreference: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
              <option>Email</option><option>Phone</option>
            </select>
          </label>
        </div>
        <button disabled={mutation.isPending} className="mt-5 rounded-lg bg-brand-600 px-5 py-2.5 font-semibold text-white disabled:opacity-60">
          {mutation.isPending ? 'Submitting...' : 'Submit incident'}
        </button>
      </form>
    </div>
  );
}
