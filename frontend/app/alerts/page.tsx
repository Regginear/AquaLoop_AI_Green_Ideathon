'use client';
import { useEffect, useState } from 'react';
import { apiFetch } from '../../lib/api';

export default function AlertsPage() {
  const [scenarios, setScenarios] = useState<any[]>([]);
  const [scenarioId, setScenarioId] = useState('');
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    apiFetch('/scenarios/').then(setScenarios).catch(() => setScenarios([]));
  }, []);

  useEffect(() => {
    if (!scenarioId) return;
    apiFetch(`/alerts/${scenarioId}`).then(setAlerts).catch(() => setAlerts([]));
  }, [scenarioId]);

  return (
    <div className="space-y-6 mt-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Alerts Center</h1>
          <p className="text-slate-400">AI flags when water use or cooling efficiency drifts.</p>
        </div>
      </div>
      <div className="glass p-6 rounded-3xl border border-white/10">
        <label className="text-sm text-slate-300">Scenario</label>
        <select value={scenarioId} onChange={(e) => setScenarioId(e.target.value)} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10">
          <option value="">Select scenario</option>
          {scenarios.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>
      <div className="space-y-3">
        {(!alerts || alerts.length === 0) && <p className="text-slate-300">No alerts yet. Run analysis to populate.</p>}
        {alerts.map((a) => (
          <div key={a.id} className="glass p-4 rounded-2xl border border-white/10">
            <p className="text-xs uppercase text-slate-400">{a.level}</p>
            <p className="text-lg font-semibold">{a.message}</p>
            <p className="text-xs text-slate-500">{new Date(a.created_at).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
