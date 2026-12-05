import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', department: '' });
  const [error, setError] = useState('');

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    if (form.password.length < 8) { setError('Password must be at least 8 characters'); return; }
    try { await register(form); navigate('/dashboard'); }
    catch (error: unknown) { setError((error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Unable to create account'); }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="mb-5 text-2xl font-bold text-brand-900">Create account</h1>
        {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {[
          ['name', 'Full name', 'text'],
          ['email', 'University email', 'email'],
          ['password', 'Password', 'password'],
          ['department', 'Department', 'text']
        ].map(([key, label, type]) => (
          <label key={key} className="mb-4 block text-sm font-medium">{label}
            <input required={key !== 'department'} type={type} value={form[key as keyof typeof form]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
          </label>
        ))}
        <button className="w-full rounded-lg bg-brand-600 px-4 py-2.5 font-semibold text-white">Create account</button>
        <p className="mt-4 text-center text-sm">Already registered? <Link className="font-semibold text-brand-700" to="/login">Sign in</Link></p>
      </form>
    </div>
  );
}
