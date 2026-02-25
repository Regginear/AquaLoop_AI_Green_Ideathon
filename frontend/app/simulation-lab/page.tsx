'use client';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { apiFetch } from '../../lib/api';

const waterOptions = ['freshwater', 'recycled water', 'rainwater harvesting'];

export default function SimulationLabPage() {
  const params = useSearchParams();
  const scenarioId = params.get('scenario');
  const [form, setForm] = useState({ delta_workload: 0, delta_temp: 0, water_source: waterOptions[1] });
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');
  const [running, setRunning] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.type === 'number' ? Number(e.target.value) : e.target.value });
  };

  const simulate = async () => {
    if (!scenarioId) return setError('Select a scenario first');
    setRunning(true);
    setError('');
    try {
      const data = await apiFetch(`/simulation/${scenarioId}`, {
        method: 'POST',
        body: JSON.stringify({ parameters: form }),
      });
      setResult(data.predictions);
    } catch (err: any) {
      setError(err.message || 'Simulation failed');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-6 mt-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Simulation Lab</h1>
          <p className="text-slate-400">Test what-if scenarios: workload, climate shifts, and recycled water.</p>
        </div>
        <button onClick={simulate} disabled={running} className="btn-primary rounded-xl px-4 py-2">{running ? 'Simulating...' : 'Run Simulation'}</button>
      </div>
      {!scenarioId && <p className="text-slate-300">Pick a scenario from dashboard before simulating.</p>}
      <div className="glass p-6 rounded-3xl grid md:grid-cols-3 gap-4 border border-white/10">
        <div>
          <label className="text-sm text-slate-300">Workload increase (%)</label>
          <input type="number" name="delta_workload" value={form.delta_workload} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" />
        </div>
        <div>
          <label className="text-sm text-slate-300">Ambient temp rise (°C)</label>
          <input type="number" name="delta_temp" value={form.delta_temp} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" />
        </div>
        <div>
          <label className="text-sm text-slate-300">Introduce water source</label>
          <select name="water_source" value={form.water_source} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10">
            {waterOptions.map((w) => <option key={w}>{w}</option>)}
          </select>
        </div>
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      {result && (
        <div className="grid md:grid-cols-3 gap-4">
          <div className="glass p-4 rounded-2xl"><p className="text-xs text-slate-400">Water consumption</p><p className="text-xl font-semibold">{result.water_consumption} m3</p></div>
          <div className="glass p-4 rounded-2xl"><p className="text-xs text-slate-400">Freshwater reduction</p><p className="text-xl font-semibold">{result.freshwater_reduction}%</p></div>
          <div className="glass p-4 rounded-2xl"><p className="text-xs text-slate-400">Cooling efficiency</p><p className="text-xl font-semibold">{result.cooling_efficiency}%</p></div>
        </div>
      )}
    </div>
  );
}
