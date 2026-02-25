'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '../../lib/api';

export default function DashboardPage() {
  const [scenarios, setScenarios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/scenarios/')
      .then(setScenarios)
      .catch(() => setError('Add a scenario to get started.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 mt-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Your Projects</h1>
          <p className="text-slate-400">Create a data center scenario, run AI simulation, then view insights.</p>
        </div>
        <Link href="/scenario-builder" className="btn-primary rounded-full px-4 py-2">New Scenario</Link>
      </div>

      {loading && <p className="text-slate-300">Loading...</p>}
      {error && <p className="text-slate-300">{error}</p>}

      <div className="grid md:grid-cols-3 gap-4">
        {scenarios.map((s) => (
          <div key={s.id} className="glass p-5 rounded-2xl border border-white/10">
            <p className="text-sm text-slate-400">{s.location} · {s.climate_zone}</p>
            <p className="text-xl font-semibold">{s.name}</p>
            <p className="text-slate-300 text-sm">Cooling: {s.cooling_type}</p>
            <div className="mt-3 flex gap-2">
              <Link className="btn-secondary px-3 py-1 rounded-lg text-xs" href={`/analysis?scenario=${s.id}`}>Run Analysis</Link>
              <Link className="btn-secondary px-3 py-1 rounded-lg text-xs" href={`/simulation-lab?scenario=${s.id}`}>Simulate</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
