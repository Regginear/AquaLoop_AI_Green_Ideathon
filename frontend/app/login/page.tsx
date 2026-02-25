'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '../../lib/auth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 glass p-8 rounded-3xl border border-white/10">
      <h1 className="text-2xl font-bold mb-6">Log in to AquaLoop</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm text-slate-300">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" required />
        </div>
        <div>
          <label className="text-sm text-slate-300">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" required />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button type="submit" className="btn-primary w-full rounded-xl py-3">Sign In</button>
      </form>
      <p className="text-sm text-slate-400 mt-4">Need an account? <a href="/signup" className="text-cyan-200">Sign up</a></p>
      <p className="text-sm text-slate-400 mt-2"><a href="/reset-password" className="text-cyan-200">Forgot password?</a></p>
    </div>
  );
}
