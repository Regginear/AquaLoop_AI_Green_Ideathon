'use client';
import { useEffect, useState } from 'react';
import { apiFetch } from '../../lib/api';

export default function AdminPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [sims, setSims] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/admin/users').then(setUsers).catch(() => setError('Admin access required'));
    apiFetch('/admin/simulations').then(setSims).catch(() => {});
  }, []);

  return (
    <div className="space-y-6 mt-8">
      <div>
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <p className="text-slate-400">Manage users and monitor simulations.</p>
      </div>
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <div className="glass p-6 rounded-3xl border border-white/10">
        <h2 className="text-xl font-semibold mb-3">Users</h2>
        <div className="space-y-2 max-h-60 overflow-auto">
          {users.map((u) => (
            <div key={u.id} className="flex justify-between text-sm bg-white/5 p-2 rounded-xl">
              <span>{u.name} · {u.email}</span>
              <span className="text-cyan-200">{u.role}</span>
            </div>
          ))}
          {!users.length && <p className="text-slate-300 text-sm">No users loaded.</p>}
        </div>
      </div>
      <div className="glass p-6 rounded-3xl border border-white/10">
        <h2 className="text-xl font-semibold mb-3">Recent simulations</h2>
        <div className="space-y-2 max-h-60 overflow-auto text-sm">
          {sims.map((s) => (
            <div key={s.id} className="bg-white/5 p-2 rounded-xl flex justify-between">
              <span>Scenario {s.scenario_id}</span>
              <span>{new Date(s.created_at).toLocaleString()}</span>
            </div>
          ))}
          {!sims.length && <p className="text-slate-300 text-sm">No simulations captured yet.</p>}
        </div>
      </div>
    </div>
  );
}
