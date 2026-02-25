export default function LearnPage() {
  return (
    <div className="space-y-4 mt-8">
      <h1 className="text-3xl font-bold">How AquaLoop Works</h1>
      <p className="text-slate-300">AquaLoop combines water demand prediction, cooling optimization, and workload scheduling to minimize freshwater use in data centers.</p>
      <ul className="list-disc list-inside text-slate-200 space-y-2">
        <li>Regression model forecasts water demand based on climate, load, and cooling type.</li>
        <li>Optimization engine recommends circular water strategies and cooling upgrades.</li>
        <li>Anomaly detection flags inefficient loops before they breach thresholds.</li>
      </ul>
    </div>
  );
}
