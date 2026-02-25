'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import WaterScene from '../components/WaterScene';

const features = [
  { title: 'AI Cooling Optimization', desc: 'Adaptive models tune cooling loops for minimal freshwater draw.' },
  { title: 'Water Demand Prediction', desc: 'Forecast cooling water needs from climate, load, and design.' },
  { title: 'Circular Water Systems', desc: 'Close the loop with recycled and rainwater-first strategies.' },
  { title: 'Climate Impact Modeling', desc: 'Quantify freshwater, energy, and carbon impacts by scenario.' },
];

export default function HomePage() {
  return (
    <div className="py-10 space-y-16">
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-cyan-200 font-semibold">AI Water Intelligence for Sustainable Data Centers</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-4xl md:text-5xl font-bold leading-tight">
            Cut freshwater use by 60% with climate-smart cooling optimization.
          </motion.h1>
          <p className="text-slate-300 max-w-2xl">AI infrastructure consumes massive freshwater for cooling. AquaLoop simulates your data center, recommends circular water systems, and orchestrates AI workloads to keep cooling efficient and resilient.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/scenario-builder" className="btn-primary rounded-full px-5 py-3">Start Simulation</Link>
            <Link href="/signup" className="btn-secondary rounded-full px-5 py-3">Request Demo</Link>
            <Link href="/learn" className="text-cyan-200 underline underline-offset-4">Learn More</Link>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-3xl p-6">
          <p className="text-sm text-slate-300 mb-3">AI-driven cooling flow</p>
          <WaterScene />
          <p className="text-xs text-slate-400 mt-3">Live render of cooling lattice — optimized for circular water use.</p>
        </motion.div>
      </section>

      <section className="grid md:grid-cols-4 gap-4">
        {features.map((f, i) => (
          <motion.div key={f.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass rounded-2xl p-5 border border-white/10">
            <p className="text-cyan-200 font-semibold">{f.title}</p>
            <p className="text-slate-300 text-sm mt-2">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      <section className="glass rounded-3xl p-8 grid md:grid-cols-3 gap-6 border border-white/10">
        <div className="md:col-span-1">
          <p className="text-cyan-200 font-semibold">Impact</p>
          <h3 className="text-2xl font-bold mt-2">Water, energy, carbon in one loop.</h3>
          <p className="text-slate-300 text-sm mt-2">Track freshwater saved, cooling energy reduction, and carbon implications after each simulation run.</p>
        </div>
        <div className="md:col-span-2 grid sm:grid-cols-3 gap-4">
          {[
            { label: 'Freshwater saved', value: 'Target 60%+' },
            { label: 'Energy reduction', value: 'Up to 18%' },
            { label: 'Carbon impact', value: 'Scope 2 optimized' },
          ].map((i) => (
            <div key={i.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase text-slate-400">{i.label}</p>
              <p className="text-xl font-semibold text-cyan-100 mt-1">{i.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-10">
        <div className="space-y-3">
          <p className="text-cyan-200 font-semibold">Technology</p>
          <h3 className="text-3xl font-bold">Sustainability engine built for hyperscale.</h3>
          <p className="text-slate-300">Predictive regression for water demand, optimization for cooling strategy, and anomaly detection to flag inefficient systems — all orchestrated for circular water reuse.</p>
        </div>
        <div className="glass rounded-3xl p-6 border border-white/10">
          <ul className="space-y-3 text-sm text-slate-200 list-disc list-inside">
            <li>Water usage prediction by climate zone and server load.</li>
            <li>Cooling optimization recommendations per technology.</li>
            <li>AI workload scheduling to off-peak cooling windows.</li>
            <li>Alerts for freshwater dependency and inefficiencies.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
