'use client';
import { useEffect, useState } from 'react';
import { apiFetch } from '../../lib/api';

export default function ReportsPage() {
  const [scenarios, setScenarios] = useState<any[]>([]);
  const [scenarioId, setScenarioId] = useState('');
  const [generating, setGenerating] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    apiFetch('/scenarios/').then(setScenarios).catch(() => setScenarios([]));
  }, []);

  const generate = async (type: string) => {
    if (!scenarioId) return setMessage('Select a scenario first');
    setGenerating(true);
    setMessage('');
    try {
      const r = await apiFetch(`/reports/${scenarioId}`, { method: 'POST', body: JSON.stringify({ type }) });
      const blob: any = await apiFetch(`/reports/download/${r.report_id}`);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${type}-report.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
      setMessage('Report downloaded');
    } catch (err: any) {
      setMessage(err.message || 'Report failed');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6 mt-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports</h1>
          <p className="text-slate-400">Download sustainability and water efficiency PDFs after analysis.</p>
        </div>
      </div>
      <div className="glass p-6 rounded-3xl border border-white/10">
        <label className="text-sm text-slate-300">Scenario</label>
        <select value={scenarioId} onChange={(e) => setScenarioId(e.target.value)} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10">
          <option value="">Select scenario</option>
          {scenarios.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <div className="flex gap-3 mt-4">
          <button disabled={generating} onClick={() => generate('sustainability')} className="btn-primary rounded-xl px-4 py-2">Sustainability report</button>
          <button disabled={generating} onClick={() => generate('water-efficiency')} className="btn-secondary rounded-xl px-4 py-2">Water efficiency</button>
        </div>
        {message && <p className="text-slate-200 mt-3 text-sm">{message}</p>}
      </div>
    </div>
  );
}
