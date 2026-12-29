'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api';
import { saveTokens } from '@/lib/auth';
import AuthShell, { AuthField, AuthFailure, GoogleButton } from '@/components/auth/AuthShell';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [failure, setFailure] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFailure('');
    const next: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Enter the email you signed up with.';
    if (!password) next.password = 'Enter your password.';
    setErrors(next);
    if (next.email || next.password) return;
    setLoading(true);
    try {
      const { data: body } = await authApi.login(email.trim(), password);
      saveTokens(body.data.accessToken, body.data.refreshToken);
      router.push('/dashboard');
    } catch (err: any) {
      const status = err.response?.status;
      setFailure(status === 401 || status === 400
        ? "That email and password don't match. Try again."
        : err.response?.data?.message || "You weren't logged in. Check your connection and try again.");
      setLoading(false);
    }
  }

  return (
    <AuthShell title="Log in" intro="Welcome back. Pick up where you left off.">
      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <AuthFailure message={failure} />
        <AuthField id="le" label="Email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} error={errors.email} />
        <AuthField id="lp" label="Password" type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} error={errors.password} />
        <button className="b p" type="submit" disabled={loading}>{loading ? 'Logging in' : 'Log in'}</button>
      </form>
      <GoogleButton />
      <p>New to Aeorch? <Link href="/signup" style={{ fontWeight: 600 }}>Sign up free</Link></p>
    </AuthShell>
  );
}
