import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-brand-100 text-brand-700' : 'text-slate-600 hover:bg-slate-100'}`;

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <aside className="border-b border-slate-200 bg-white px-4 py-3 md:w-64 md:border-b-0 md:border-r md:px-5 md:py-6">
        <button onClick={() => navigate('/dashboard')} className="mb-4 text-left text-lg font-bold text-brand-900">
          Campus IT Desk
        </button>
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
          <NavLink to="/incidents" className={linkClass}>Incidents</NavLink>
          {user?.role === 'student' && <NavLink to="/incidents/new" className={linkClass}>Report incident</NavLink>}
          <NavLink to="/profile" className={linkClass}>Profile</NavLink>
          <button onClick={logout} className="rounded-lg px-3 py-2 text-left text-sm font-medium text-red-700 hover:bg-red-50 md:mt-2">
            Sign out
          </button>
        </nav>
        <div className="mt-4 hidden border-t pt-4 md:block">
          <p className="text-sm font-semibold">{user?.name}</p>
          <p className="mb-3 text-xs capitalize text-slate-500">{user?.role}</p>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
