'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch } from '../../lib/api';

const coolingOptions = ['evaporative cooling', 'closed-loop cooling', 'immersion cooling'];
const waterOptions = ['freshwater', 'recycled water', 'rainwater harvesting'];

export default function ScenarioBuilderPage() {
  const [form, setForm] = useState({
    name: '',
    location: '',
    climate_zone: '',
    server_load: 1,
    cooling_type: coolingOptions[0],
    water_source: waterOptions[0],
    size_mw: 1,
    peak_hours: '20:00-08:00',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.type === 'number' ? Number(e.target.value) : e.target.value });
  };

  const submit = async (runAnalysis = false) => {
    setSaving(true);
    setError('');
    try {
      const scenario = await apiFetch('/scenarios/', { method: 'POST', body: JSON.stringify(form) });
      if (runAnalysis) {
        await apiFetch(`/analysis/${scenario.id}`, { method: 'POST' });
        router.push(`/analysis?scenario=${scenario.id}`);
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Unable to save scenario');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Scenario Builder</h1>
        <p className="text-slate-400">Input data center parameters, then run AI optimization.</p>
      </div>
      <div className="glass rounded-3xl p-8 border border-white/10">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-slate-300">Project name</label>
            <input name="name" value={form.name} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" required />
          </div>
          <div>
            <label className="text-sm text-slate-300">Data center location</label>
            <input name="location" value={form.location} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" required />
          </div>
          <div>
            <label className="text-sm text-slate-300">Climate zone</label>
            <input name="climate_zone" value={form.climate_zone} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" placeholder="temperate / arid / humid" required />
          </div>
          <div>
            <label className="text-sm text-slate-300">Server load (MW IT)</label>
            <input type="number" name="server_load" value={form.server_load} onChange={handleChange} min={0.1} step={0.1} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" />
          </div>
          <div>
            <label className="text-sm text-slate-300">Cooling system type</label>
            <select name="cooling_type" value={form.cooling_type} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10">
              {coolingOptions.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-300">Water source</label>
            <select name="water_source" value={form.water_source} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10">
              {waterOptions.map((w) => <option key={w}>{w}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-300">Data center size (MW total)</label>
            <input type="number" name="size_mw" value={form.size_mw} onChange={handleChange} min={0.1} step={0.1} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" />
          </div>
          <div>
            <label className="text-sm text-slate-300">Peak workload hours</label>
            <input name="peak_hours" value={form.peak_hours} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" />
          </div>
        </div>
        {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        <div className="flex flex-wrap gap-3 mt-6">
          <button disabled={saving} onClick={() => submit(false)} className="btn-secondary rounded-xl px-4 py-3">
            {saving ? 'Saving...' : 'Save Scenario'}
          </button>
          <button disabled={saving} onClick={() => submit(true)} className="btn-primary rounded-xl px-4 py-3">
            {saving ? 'Optimizing...' : 'Run AI Optimization'}
          </button>
        </div>
      </div>
    </div>
  );
}
