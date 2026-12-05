import { useState } from 'react';
import type { FormEvent } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, refresh } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [department, setDepartment] = useState(user?.department || '');
  const [message, setMessage] = useState('');

  async function submit(event: FormEvent) {
    event.preventDefault();
    try {
      await api.patch('/auth/profile', { name, department });
      await refresh();
      setMessage('Profile updated');
    } catch {
      setMessage('Unable to update profile');
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-5 text-2xl font-bold">Profile</h1>
      <form onSubmit={submit} className="rounded-xl border border-slate-200 bg-white p-5">
        {message && <p role="status" className="mb-4 text-sm text-brand-700">{message}</p>}
        <label className="mb-4 block text-sm font-medium">Name
          <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
        <label className="mb-4 block text-sm font-medium">Department
          <input value={department} onChange={(e) => setDepartment(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
        <p className="mb-4 text-sm text-slate-500">{user?.email} · <span className="capitalize">{user?.role}</span></p>
        <button className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white">Save profile</button>
      </form>
    </div>
  );
}
