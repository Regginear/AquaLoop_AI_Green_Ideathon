'use client';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { apiFetch } from '../../lib/api';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function AnalysisPage() {
  const params = useSearchParams();
  const scenarioId = params.get('scenario');
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [running, setRunning] = useState(false);

  const latest = results[0];

  const runAnalysis = async () => {
    if (!scenarioId) return;
    setRunning(true);
    setError('');
    try {
      await apiFetch(`/analysis/${scenarioId}`, { method: 'POST' });
      const data = await apiFetch(`/analysis/${scenarioId}`);
      setResults(data);
    } catch (err: any) {
      setError(err.message || 'Unable to run analysis');
    } finally {
      setRunning(false);
    }
  };

  useEffect(() => {
    if (!scenarioId) return;
    apiFetch(`/analysis/${scenarioId}`).then(setResults).catch(() => setResults([]));
  }, [scenarioId]);

  const chartData = useMemo(() => {
    if (!results.length) return null;
    const labels = results.slice().reverse().map((r: any) => new Date(r.created_at).toLocaleTimeString());
    return {
      labels,
      datasets: [
        {
          label: 'Water consumption (m3)',
          data: results.slice().reverse().map((r: any) => r.water_consumption),
          borderColor: '#1acaff',
        },
      ],
    };
  }, [results]);

  if (!scenarioId) {
    return <p className="mt-10 text-slate-300">Select a scenario from the dashboard to run analysis.</p>;
  }

  return (
    <div className="space-y-6 mt-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">AI Analysis</h1>
          <p className="text-slate-400">Run models to predict water use, efficiency, and savings.</p>
        </div>
        <button onClick={runAnalysis} disabled={running} className="btn-primary rounded-xl px-4 py-2">{running ? 'Running...' : 'Run Analysis'}</button>
      </div>
      {error && <p className="text-red-400 text-sm">{error}</p>}

      {!latest && <p className="text-slate-300">Run the analysis to see results.</p>}

      {latest && (
        <div className="grid md:grid-cols-3 gap-4">
          <div className="glass p-5 rounded-2xl">
            <p className="text-xs text-slate-400">Water consumption</p>
            <p className="text-2xl font-bold">{latest.water_consumption} m3</p>
          </div>
          <div className="glass p-5 rounded-2xl">
            <p className="text-xs text-slate-400">Freshwater reduction</p>
            <p className="text-2xl font-bold">{latest.freshwater_reduction}%</p>
          </div>
          <div className="glass p-5 rounded-2xl">
            <p className="text-xs text-slate-400">Cooling efficiency</p>
            <p className="text-2xl font-bold">{latest.cooling_efficiency}%</p>
          </div>
        </div>
      )}

      {latest && (
        <div className="grid md:grid-cols-3 gap-4">
          <div className="glass p-4 rounded-2xl">
            <p className="text-xs text-slate-400">Savings forecast (quarter)</p>
            <p className="text-xl font-semibold">{latest.savings_forecast?.quarter} m3 saved</p>
          </div>
          <div className="glass p-4 rounded-2xl">
            <p className="text-xs text-slate-400">Savings forecast (year)</p>
            <p className="text-xl font-semibold">{latest.savings_forecast?.year} m3 saved</p>
          </div>
          <div className="glass p-4 rounded-2xl">
            <p className="text-xs text-slate-400">Recommendation</p>
            <p className="text-sm text-slate-200">{latest.recommendations}</p>
          </div>
        </div>
      )}

      {chartData && (
        <div className="glass p-6 rounded-3xl">
          <Line data={chartData} options={{ responsive: true, plugins: { legend: { labels: { color: '#d6f0ff' } } }, scales: { x: { ticks: { color: '#b6cde3' } }, y: { ticks: { color: '#b6cde3' } } } }} />
        </div>
      )}

      {latest && (
        <div className="glass p-6 rounded-3xl space-y-3">
          <p className="text-lg font-semibold text-cyan-100">Optimization recommendations</p>
          <p className="text-slate-200">{latest.recommendations}</p>
        </div>
      )}
    </div>
  );
}
