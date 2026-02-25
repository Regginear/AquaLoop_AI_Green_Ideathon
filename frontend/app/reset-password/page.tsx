'use client';
import { useState } from 'react';
import { apiFetch } from '../../lib/api';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await apiFetch('/auth/reset', { method: 'POST', body: JSON.stringify({ email }) });
    setMessage(res.message || 'If this email exists, we will send reset instructions.');
  };

  return (
    <div className="max-w-md mx-auto mt-16 glass p-8 rounded-3xl border border-white/10">
      <h1 className="text-2xl font-bold mb-6">Reset password</h1>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="text-sm text-slate-300">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" required />
        </div>
        <button type="submit" className="btn-primary w-full rounded-xl py-3">Send reset link</button>
      </form>
      {message && <p className="text-slate-200 mt-4 text-sm">{message}</p>}
    </div>
  );
}
