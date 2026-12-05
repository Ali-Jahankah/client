import { Link } from 'react-router-dom';
import type { Incident } from '../api';
import StatusBadge from './StatusBadge';

export default function IncidentCard({ incident }: { incident: Incident }) {
  return (
    <Link to={`/incidents/${incident._id}`} className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-100 hover:shadow-md">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold text-slate-900">{incident.title}</h2>
        <StatusBadge status={incident.status} />
      </div>
      <p className="mb-3 line-clamp-2 text-sm text-slate-600">{incident.description}</p>
      <div className="flex flex-wrap gap-3 text-xs text-slate-500">
        <span>{incident.category}</span><span>{incident.priority} priority</span>
        {incident.assignedTo && <span>Assigned to {incident.assignedTo.name}</span>}
      </div>
    </Link>
  );
}
