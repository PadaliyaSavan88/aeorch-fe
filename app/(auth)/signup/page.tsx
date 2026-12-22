'use client';

import { useState, FormEvent, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { authApi } from '@/lib/api';
import { saveTokens } from '@/lib/auth';
import AuthShell, { AuthField, AuthFailure, GoogleButton } from '@/components/auth/AuthShell';

type Field = 'name' | 'email' | 'password';

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const refCode = searchParams.get('ref') || '';
  // Set by the home page hero form, so the visitor lands on a scan of the site they typed.
  const scanUrl = searchParams.get('url') || '';

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [failure, setFailure] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFailure('');
    const next: Partial<Record<Field, string>> = {};
    if (!form.name.trim()) next.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter an email address, like you@youragency.com.';
    if (form.password.length < 8) next.password = 'Use at least 8 characters.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      const { data: body } = await authApi.register(form.name.trim(), form.email.trim(), form.password, refCode || undefined);
      saveTokens(body.data.accessToken, body.data.refreshToken);
      router.push(scanUrl ? `/scan?url=${encodeURIComponent(scanUrl)}` : '/dashboard');
    } catch (err: any) {
      setFailure(err.response?.data?.message || "Your account wasn't created. Check your connection and try again.");
      setLoading(false);
    }
  }

  return (
    <AuthShell title="Create your account" intro="No card required. You get 20 free page credits every month.">
      {refCode && (
        <div role="status" style={{ padding: 20, background: 'var(--hs)' }}>
          Referral code applied. You get 20 bonus page credits when you sign up.
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <AuthFailure message={failure} />
        <AuthField id="sn" label="Full name" type="text" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
        <AuthField id="se" label="Work email" type="email" autoComplete="email" placeholder="you@youragency.com" value={form.email} onChange={set('email')} error={errors.email} />
        <AuthField id="sp" label="Password" type="password" autoComplete="new-password" hint="At least 8 characters" value={form.password} onChange={set('password')} error={errors.password} />
        <button className="b p" type="submit" disabled={loading}>{loading ? 'Creating account' : 'Create account'}</button>
      </form>
      <GoogleButton />
      {/* The design also links the terms; they stay unlinked until they are published. */}
      <p className="mu sm">By creating an account you agree to our <Link href="/privacy">privacy policy</Link>.</p>
      <p>Already have an account? <Link href="/login" style={{ fontWeight: 600 }}>Log in</Link></p>
    </AuthShell>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupForm />
    </Suspense>
  );
}
