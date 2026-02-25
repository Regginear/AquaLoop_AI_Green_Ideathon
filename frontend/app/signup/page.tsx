'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signup, login } from '../../lib/auth';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signup(form);
      await login(form.email, form.password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Signup failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 glass p-8 rounded-3xl border border-white/10">
      <h1 className="text-2xl font-bold mb-6">Create your account</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm text-slate-300">Full name</label>
          <input name="name" value={form.name} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" required />
        </div>
        <div>
          <label className="text-sm text-slate-300">Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" required />
        </div>
        <div>
          <label className="text-sm text-slate-300">Password</label>
          <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10" required />
        </div>
        <div>
          <label className="text-sm text-slate-300">Role</label>
          <select name="role" value={form.role} onChange={handleChange} className="w-full mt-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10">
            <option value="user">User</option>
            <option value="engineer">Engineer</option>
            <option value="admin">Administrator</option>
          </select>
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button type="submit" className="btn-primary w-full rounded-xl py-3">Create account</button>
      </form>
    </div>
  );
}
