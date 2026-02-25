'use client';
import { useEffect, useState } from 'react';

const defaultsKey = 'aqualoop-defaults';

export default function SettingsPage() {
  const [form, setForm] = useState({ preferred_cooling: 'closed-loop cooling', notify_email: true, notify_alerts: true, organization: '' });
  const [saved, setSaved] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = localStorage.getItem(defaultsKey);
    if (saved) setForm(JSON.parse(saved));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const save = () => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(defaultsKey, JSON.stringify(form));
    setSaved('Preferences saved locally');
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-slate-400">Configure analysis defaults and notifications.</p>
      </div>
      <div className="glass p-6 rounded-3xl space-y-4 border border-white/10">
        <div>
          <label className="text-sm text-slate-300">Preferred analysis cooling</label>
          <select name="preferred_cooling" value={form.preferred_cooling} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10">
            <option>evaporative cooling</option>
            <option>closed-loop cooling</option>
            <option>immersion cooling</option>
          </select>
        </div>
        <div>
          <label className="text-sm text-slate-300">Organization / project space</label>
          <input name="organization" value={form.organization} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" placeholder="Gov agency, cloud region, etc." />
        </div>
        <div className="flex items-center gap-3">
          <input id="notify_email" type="checkbox" name="notify_email" checked={form.notify_email} onChange={handleChange} className="h-4 w-4" />
          <label htmlFor="notify_email" className="text-sm text-slate-300">Email me when simulations finish</label>
        </div>
        <div className="flex items-center gap-3">
          <input id="notify_alerts" type="checkbox" name="notify_alerts" checked={form.notify_alerts} onChange={handleChange} className="h-4 w-4" />
          <label htmlFor="notify_alerts" className="text-sm text-slate-300">Send alerts for inefficiencies</label>
        </div>
        <button onClick={save} className="btn-primary rounded-xl px-4 py-2">Save preferences</button>
        {saved && <p className="text-sm text-slate-200">{saved}</p>}
      </div>
    </div>
  );
}
