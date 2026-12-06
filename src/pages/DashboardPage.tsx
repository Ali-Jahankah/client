import { useQuery } from '@tanstack/react-query';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import ResolutionProgress from '../components/ResolutionProgress';

export default function DashboardPage() {
  const { user } = useAuth();
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => (await api.get('/dashboard')).data as {
      total: number; open: number; inProgress: number; resolved: number; closed: number;
      priorities: { name: string; value: number }[];
      categories: { name: string; value: number }[];
    }
  });

  if (isLoading) return <p className="text-slate-500">Loading dashboard...</p>;
  if (error) return <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">Unable to load dashboard.</p>;
  const cards = [
    ['Total', data?.total], ['Open', data?.open], ['In progress', data?.inProgress], ['Resolved', data?.resolved], ['Closed', data?.closed]
  ];

  return (
    <div>
      <h1 className="mb-1 text-2xl font-bold text-slate-900">Welcome, {user?.name}</h1>
      <p className="mb-6 text-sm text-slate-500">Incident service overview</p>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {cards.map(([label, value]) => (
          <div key={String(label)} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-bold text-brand-900">{value}</p>
          </div>
        ))}
      </div>
      <ResolutionProgress total={data?.total || 0} resolved={data?.resolved || 0} closed={data?.closed || 0} />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Summary title="Priority" items={data?.priorities || []} />
        <Summary title="Category" items={data?.categories || []} />
      </div>
    </div>
  );
}

function Summary({ title, items }: { title: string; items: { name: string; value: number }[] }) {
  const max = Math.max(1, ...items.map((item) => item.value));
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="mb-4 font-semibold">{title} breakdown</h2>
      {items.map((item) => (
        <div key={item.name} className="mb-3">
          <div className="mb-1 flex justify-between text-sm"><span>{item.name}</span><span>{item.value}</span></div>
          <div className="h-2 overflow-hidden rounded bg-slate-100"><div className="h-full rounded bg-brand-600" style={{ width: `${item.value / max * 100}%` }} /></div>
        </div>
      ))}
    </section>
  );
}
