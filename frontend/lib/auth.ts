'use client';
import { useEffect, useState } from 'react';
import { apiFetch } from './api';

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('aqualoop-token');
    if (!token) {
      setLoading(false);
      return;
    }
    apiFetch('/auth/me').then(setUser).catch(() => localStorage.removeItem('aqualoop-token')).finally(() => setLoading(false));
  }, []);

  return { user, setUser, loading };
}

export async function login(email: string, password: string) {
  const data = await apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
  if (typeof window !== 'undefined') {
    localStorage.setItem('aqualoop-token', data.access_token);
  }
  return data;
}

export async function signup(payload: any) {
  return apiFetch('/auth/signup', { method: 'POST', body: JSON.stringify(payload) });
}

export function logout() {
  if (typeof window !== 'undefined') localStorage.removeItem('aqualoop-token');
}
